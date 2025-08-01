import useConversationState from "@/src/appcontext/conversation";
import useMockCallState from "../context";
import CallAction    from "../subcomponents/CallAction";
import Note          from "../subcomponents/Note";
import VisaOne       from "../subcomponents/VisaOne";
import A_CallOpening from "../subcomponents/process/A_CallOpening";
import { AIRespondResult, Message } from "@/src/app/ai/type";
import AI_Do        from "@/src/app/ai";
import { Callflow } from "@/src/app/api/bheai/mockcall/route";
import useTTSState  from "@/src/appcontext/ttsspeaker";
import { useEffect, useState } from "react";
import ConverstationBox from "../subcomponents/ConverstationBox";
import { Button, Checkbox } from "@nextui-org/react";
import useUserPrefState     from "@/src/appcontext/userpreferences";

export default function CarReservation({onOpen} :any) {
    const { speak }   = useTTSState();
    const { inivitationCode } = useUserPrefState();
    
    const callflow     = useMockCallState.use.callflow();
    const AICallDriver = useMockCallState.use.AICallDriver();
    const setCallSummary  = useMockCallState.use.setCallSummary();
    const setCsname       = useMockCallState.use.setCsname();
    const setCallflow     = useMockCallState.use.setCallflow();
    const setAICallDriver = useMockCallState.use.setAICallDriver();
    const closeTimer      = useMockCallState.use.closeTimer();

    const conversationHistory = useConversationState.use.conversationHistory();
    const addConvoHistory = useConversationState.use.addConvoHistory();
    const setTextToSend = useConversationState.use.setTextToSend();
    const setTTSTalking = useConversationState.use.setTTSTalking();
    const setTimerBeforeNewAIRequest = useConversationState.use.setTimerBeforeNewAIRequest();

    const alwaysShowSuggestion    = useConversationState.use.alwaysShowSuggestion();
    const setAlwaysShowSuggestion = useConversationState.use.setAlwaysShowSuggestion();
    const [suggestion, setSuggestion]  = useState('');
    const [showSuggestion, setShowSuggestion]   = useState(false);
    
    async function DO(newestConvo :Message[], CurrentCallflow :Callflow, newMessage ?:Message) {
        let message;
        if(newMessage) 
            message = [ ...newestConvo, newMessage ]
        else
            message = newestConvo;

        const response :AIRespondResult = 
        await AI_Do(
            'chat_completion',
            'default',
            message,
            'api/bheai/mockcall',
            { 
                accountType:    'car_reservation',
                callflow:       CurrentCallflow,
                invitationname: inivitationCode.name,
                invitationkey:  inivitationCode.key
            },
        );
        if(response.error) {
            alert('Error occurred. Please try again. ' + response.result);
            return 'err';
        }

        let wait = 10;
        try {
            const i = JSON.parse(response.data.trim()) as any;
            wait    = i.waitbefore;
        } catch(err) {
        }
        setTimerBeforeNewAIRequest(wait);
        return response.result;
    }

    //Prevent very long conversation
    useEffect(() => {
        if(conversationHistory.length > 10) {
            alert('The Call is abruptly ended due to too long conversation.');
            setCallflow('Call Summary');
        }
    }, [conversationHistory]);

    async function sendMessage(newestConvo :Message[], CurrentCallflow :Callflow) {
        const response = await DO(newestConvo, CurrentCallflow);
        if(response == 'err') return;

        const newMessage  :Message    = { role: 'assistant', content:  response };
        const convoAllNew :Message[]  = [ ...newestConvo, newMessage ];
        if(CurrentCallflow != 'Suggestion'    && 
           CurrentCallflow != 'Opening Spiel' && 
           CurrentCallflow != 'Closing Spiel' &&
           CurrentCallflow != 'Call Summary')
            addConvoHistory(newMessage);
        setTextToSend('');
        setShowSuggestion( alwaysShowSuggestion );

        switch(CurrentCallflow) {
            case 'Opening Spiel':
                setCsname(response);
                setCallflow('Call Driver');
                setTimeout(async () => await sendMessage(newestConvo, 'Call Driver'), 0);
                break;  

            case 'Call Driver':
                setAICallDriver(response);
                speak( response, () => setTTSTalking(true), () => {
                    setTTSTalking(false);
                    setCallflow('Empathy Statement');
                    sendMessage(convoAllNew, 'Suggestion');
                });
                break;

            case 'Suggestion':
                setSuggestion(response);
                break;

        //Inside an emphaty statement (after stating a statement after hearing the customer concern)
            case 'Empathy Statement':   
                setCallflow('Call Resolution');
                speak( response, () => setTTSTalking(true), () => {
                    setTTSTalking(false);
                    sendMessage(convoAllNew, 'Suggestion');
                });
                break;

        //This is called, after stating and acknowledging an empathy statement
            case 'Call Resolution':
                speak( response, () => setTTSTalking(true), () => {
                    setTTSTalking(false);
                    sendMessage(convoAllNew, 'Suggestion');
                });
                break;
            
            case 'Closing Spiel':
                addConvoHistory({ role: 'assistant', content: 'Thank You' });
                speak( 'Thank You', () => setTTSTalking(true), () => {
                    setTTSTalking(false);
                    setCallflow('Call Summary');
                    sendMessage(convoAllNew, 'Call Summary');
                });
                break;

            case 'Call Summary':
                closeTimer();
                setCallSummary(response);
                speak( response, () => setTTSTalking(true), () => setTTSTalking(false) );
                break;
        }
    }

    return (
        <div>
            <VisaOne companyname="Random Rental">
                { callflow == 'none' && <A_CallOpening /> }
                { callflow != 'none' && <CallAction onOpen={onOpen} sendMessage={sendMessage} /> } 
            </VisaOne>

            { callflow == 'Opening Spiel'  && <Note tittle="State your opening Spiel" message="Thank you for calling Random Rental My name is Mando, how  may I assist you today?" /> }
            { callflow == 'Closing Spiel'  && <Note tittle="State your closing Spiel" message="Thank you for calling Random Rental. Have a great day ahead!" /> }

            { suggestion.length > 1  && showSuggestion  && callflow != 'Call Summary'  && callflow != 'Closing Spiel' && 
                <Note tittle="SUGESTED SPIEL " message={suggestion}>
                    <Checkbox isSelected={alwaysShowSuggestion} onValueChange={(e) => setAlwaysShowSuggestion(e)} className="ml-2 mb-2">Always Show</Checkbox>
                </Note>
            }

            { suggestion.length > 1  && !showSuggestion && callflow != 'Call Summary'  && callflow != 'Closing Spiel' && 
                <div className="h-8 mt-3 ml-5">
                    <Checkbox isSelected={alwaysShowSuggestion}  onValueChange={(e) => setAlwaysShowSuggestion(e)} className="mr-5">Always Show</Checkbox>
                    <Button onClick={() => setShowSuggestion(true)}  color="secondary">Show Suggestion</Button>
                </div>
            }

            <ConverstationBox />
        </div>
    )
}

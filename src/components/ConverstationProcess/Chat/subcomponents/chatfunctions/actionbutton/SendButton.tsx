import { Message }           from "@/src/app/ai/type";
import useConversationState  from "@/src/appcontext/conversation";
import useTTSState           from "@/src/appcontext/ttsspeaker";
import { Badge, Button }     from "@nextui-org/react";
import { Send }              from "lucide-react";
import { useRef, useEffect, useState } from "react";

interface Props {
    customCbOnResponse: (e :Message[]) => Promise<boolean | string>;
    customCbOnEnded   : (e :Message[]) => Promise<boolean | string>;
    customCbOnSummary : (e :Message[]) => Promise<boolean | string>;
}

export default function SendButton(props :Props) {
    //use to disable button send on last reply of the AI
    const [onlastrepy, setlastrepy] = useState(false);  
    //prevent double clicking send when something is being process
    const [onprocessing, setonprocessing] = useState(false);

    const { speakDelayed }     = useTTSState();
    const isTTSTalking         = useConversationState.use.isTTSTalking();
    const timerBeforeNewAIRequest = useConversationState.use.timerBeforeNewAIRequest();
    const setShowTextInputInModal = useConversationState.use.setShowTextInputInModal();
    const setAiChatSuggestion   = useConversationState.use.setAiChatSuggestion();
    const setHadSpeak           = useConversationState.use.setHadSpeak();
    const setConvoHasEnded      = useConversationState.use.setConvoHasEnded();

    //conversationHistory===================
    const conversationHistory    = useConversationState.use.conversationHistory();
    const conversationHistoryRef = useRef(conversationHistory);
    useEffect(() => { 
        conversationHistoryRef.current = conversationHistory
    }, [conversationHistory]);

    //textToSend=====================
    const setTextToSend   = useConversationState.use.setTextToSend();
    const textToSend      = useConversationState.use.textToSend();
    const textToSendRef   = useRef(textToSend);
    useEffect(() => { textToSendRef.current = textToSend }, [textToSend]);
    
    //=================================================
    async function handleReplyToUser(copy :Message[]) {
        const success = await props.customCbOnResponse(copy);
        if(success) {
            setAiChatSuggestion('');
            setTextToSend('');
            setHadSpeak(false);
            setShowTextInputInModal(false);
        }
    }

    async function handleSend() {
        const copy = conversationHistoryRef.current;
        setonprocessing(true);
        
        if(copy[copy.length - 1].role != 'user')
            return;

        if(copy[copy.length - 1].content == '' || copy[copy.length - 1].content.length <= 1)
            return; 

        if(conversationHistoryRef.current.length < 5) 
            await handleReplyToUser( copy )

      //get the initial ended response
        else {
            setlastrepy( true );

            const success = await props.customCbOnEnded(copy) as string;
            if(success) {
                setAiChatSuggestion('');
                setTextToSend('');
                setHadSpeak(false);
                setShowTextInputInModal(false); 
                speakDelayed(success, 200,
                    () => {
                    },
                    () => {
                        const last =  async () => {
                            setConvoHasEnded(true);
                            setlastrepy( false );
                            await props.customCbOnSummary( conversationHistoryRef.current );
                        }
                        last()
                    }
                );
            }
        }

        setonprocessing(false);
    }

    return (
        <Button className="w-full" color="secondary" onClick={handleSend} isDisabled={isTTSTalking || timerBeforeNewAIRequest > 0 || onlastrepy || onprocessing}>
            <Send /> 
            { timerBeforeNewAIRequest > 0 ?
                <Badge content={timerBeforeNewAIRequest} color="danger">
                    <p> Send </p>
                </Badge>
                :
                <p> Send </p>
            } 
        </Button>
    )
}

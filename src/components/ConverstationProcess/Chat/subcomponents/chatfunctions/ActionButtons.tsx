import SpeechRecognition      from "@/lib/SpeechRecognition";
import useConversationState   from "@/src/appcontext/conversation";
import { Badge, Button, CardFooter }               from "@nextui-org/react";
import { Mic, PenLineIcon, HelpingHand, Check }    from "lucide-react";
import { useEffect, useRef }  from "react";
import SendButton             from "./actionbutton/SendButton";
import { Message }            from "@/src/app/ai/type";

export interface PropsActionButtons {
    onOpen      :any;
    /**How the AI create its suggested response. Can be Student, Interviewee or Buyer */
    persona     :string;

    customCbOnResponse: (e :Message[]) => Promise<boolean | string>;
    customCbOnEnded   : (e :Message[]) => Promise<boolean | string>;
    customCbOnSummary : (e :Message[]) => Promise<boolean | string>;
    getBotSuggestion  : (e :Message[]) => Promise<boolean | string>;
}

export default function ActionButtons(props :PropsActionButtons) {
    const timerBeforeNewAIRequest = useConversationState.use.timerBeforeNewAIRequest();
    const convoHasEnded        = useConversationState.use.convoHasEnded();
    const isTTSTalking         = useConversationState.use.isTTSTalking();
    const addConvoHistory      = useConversationState.use.addConvoHistory();
    const modifyLastAddedConvo = useConversationState.use.modifyLastAddedConvo();
    const setShowTextInputInModal = useConversationState.use.setShowTextInputInModal();
    const setIsRecording    = useConversationState.use.setIsRecording();
    const clear             = useConversationState.use.clear();
    const restartConvoEvent = useConversationState.use.restartConvoEvent();

    //conversationHistory===================
    const conversationHistory    = useConversationState.use.conversationHistory();
    const conversationHistoryRef = useRef(conversationHistory);
    useEffect(() => { conversationHistoryRef.current = conversationHistory }, [conversationHistory]);

    //aiChatSuggestion=====================
    const setAiChatSuggestion = useConversationState.use.setAiChatSuggestion();
    const aiChatSuggestion    = useConversationState.use.aiChatSuggestion();
    const aiChatSuggestionRef = useRef(aiChatSuggestion);
    useEffect(() => { aiChatSuggestionRef.current = aiChatSuggestion }, [aiChatSuggestion]);

    //hadSpeak=====================
    const setHadSpeak = useConversationState.use.setHadSpeak();
    const hadSpeak    = useConversationState.use.hadSpeak();
    const hadSpeakRef = useRef(hadSpeak);
    useEffect(() => { hadSpeakRef.current = hadSpeak }, [hadSpeak]);

    //textToSend=====================
    const setTextToSend     = useConversationState.use.setTextToSend();
    const textToSend        = useConversationState.use.textToSend();
    const textToSendRef     = useRef(textToSend);
    const currentTranscript = useRef('');
    useEffect(() => { textToSendRef.current = textToSend }, [textToSend]);
    
    function scrollDownConversationHistory() {
        const d = document.getElementById('conversationContainer');
        d?.scrollTo(0, d.scrollHeight);
    }

    //===============================================================
    async function showSuggestionModal() {
        props.onOpen();
        setShowTextInputInModal(false);

        if(aiChatSuggestionRef.current.length <= 1) {
        //remove the last element if is by a user
            const copy = conversationHistoryRef.current;
            if(copy[copy.length - 1].role == 'user') 
                copy.pop();
    
            await props.getBotSuggestion( copy );
        }
    }

    //this should be called when the user press "Speak" button
    function startTalking() {
        setIsRecording(true);

    //clear out suggestion to make way for new suggestion
        setAiChatSuggestion('');
        aiChatSuggestionRef.current = '';
        currentTranscript.current   = '';
        textToSendRef.current       = textToSend;

    //the user is talking, recognize its speech
        SpeechRecognition(
            () => {
                setIsRecording(true);  
            },
            () => {
                setIsRecording(false);
                setTextToSend( textToSendRef.current + " " + currentTranscript.current + " ");
            },
            (transcript :string) => {
                currentTranscript.current = transcript;
                if(!hadSpeakRef.current) {
                    addConvoHistory({
                        role:     'user',
                        content:  transcript
                    })
                    setHadSpeak( true );
                    hadSpeakRef.current = true;
                    scrollDownConversationHistory();
                }
                else {
                    modifyLastAddedConvo( textToSendRef.current + " " + currentTranscript.current );
                    scrollDownConversationHistory();
                }
            },
            (info :string) => {
                console.log( info );
            }
        )
    }

    function RestartConvosation() {
        clear();
        restartConvoEvent();
    }

    return (
        <div>
            <CardFooter>
                { convoHasEnded ?
                    <Button className="w-full" color="success" onClick={RestartConvosation}>
                        <Check /> Restart  
                    </Button>
                    :
                    <>
                        <Button className="w-full" color="success" onClick={startTalking} isDisabled={isTTSTalking}>
                            <Mic /> Speak  
                        </Button>
                        <div className="w-1/12"></div>
                        <SendButton
                            customCbOnResponse={props.customCbOnResponse}
                            customCbOnSummary={props.customCbOnSummary}
                            customCbOnEnded={props.customCbOnEnded}
                        />
                    </>
                }
            </CardFooter>

            <CardFooter>
                <Button className="w-full" color="primary" 
                    isDisabled={isTTSTalking || convoHasEnded}
                    onClick={() => {
                        setShowTextInputInModal(true);
                        props.onOpen();
                    }}>
                    <PenLineIcon /> Edit
                </Button>
                <div className="w-1/12"></div>

                <Button className="w-full" color="primary"
                    onClick={showSuggestionModal}
                    isDisabled={isTTSTalking || convoHasEnded || (timerBeforeNewAIRequest > 0 && aiChatSuggestion.length <= 1)}>
                    <HelpingHand />
                        Help
                </Button>
            </CardFooter>
        </div>
    );
}

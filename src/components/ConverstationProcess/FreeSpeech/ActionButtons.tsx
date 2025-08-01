import SpeechRecognition     from "@/lib/SpeechRecognition";
import useConversationState  from "@/src/appcontext/conversation";
import { Badge, Button, Card, CardFooter } from "@nextui-org/react";
import { Mic, PenLineIcon, HelpingHand, Check, Podcast }    from "lucide-react";
import { useEffect, useRef } from "react";
import SendButton            from "./actionbutton/SendButton";
import { WhatProcess } from "@/src/app/api/bheai/freespeech/route";

export interface PropsActionButtons {
    onOpen      :any;
    wordcount   :number;
    setwordcount:(wordcount :number) => void;
    getResponseFromAI: (action: WhatProcess, question :string, answer :string) => Promise<string>
}

export default function ActionButtons(props :PropsActionButtons) {
    const timerBeforeNewAIRequest = useConversationState.use.timerBeforeNewAIRequest();
    const activeListeningQuestion = useConversationState.use.activeListeningQuestion();
    const convoHasEnded  = useConversationState.use.convoHasEnded();
    const isRecording    = useConversationState.use.isRecording();

    const setIsRecording    = useConversationState.use.setIsRecording();
    const clear             = useConversationState.use.clear();
    const setShowTextInputInModal = useConversationState.use.setShowTextInputInModal();
    const onEnded = useConversationState.use.onEnded();

    //aiChatSuggestion=====================
    const setAiChatSuggestion = useConversationState.use.setAiChatSuggestion();
    const aiChatSuggestion    = useConversationState.use.aiChatSuggestion();
    const aiChatSuggestionRef = useRef(aiChatSuggestion);
    useEffect(() => { aiChatSuggestionRef.current = aiChatSuggestion }, [aiChatSuggestion]);

    //textToSend=====================
    const setTextToSend   = useConversationState.use.setTextToSend();
    const textToSend      = useConversationState.use.textToSend();
    const textToSendRef   = useRef(textToSend);
    useEffect(() => { textToSendRef.current = textToSend }, [textToSend]);
    
    //===============================================================
    async function showSuggestionModal() {
        props.onOpen();
        setShowTextInputInModal(false);

        if(aiChatSuggestionRef.current.length <= 1) {
            const rtext = await props.getResponseFromAI( 'suggestion', activeListeningQuestion, '' );
            if(rtext != 'error') 
                setAiChatSuggestion( rtext );
        }
    }

    const temptext    = useRef('');
    const tempalltext = useRef('');
    function startTalking() {
        setIsRecording(true);
        SpeechRecognition(
            () => {
                setIsRecording(true);
                temptext.current    = '';
                tempalltext.current =  textToSendRef.current + '';
            },
            () => {
                setIsRecording(false);
                setTextToSend( tempalltext.current + temptext.current + " " );
            },
            (transcript :string) => {
                temptext.current = transcript;
                setTextToSend( tempalltext.current + transcript );
            },
            (info :string) => {
                console.log( info );
            }
        );
    }

    function RestartConvosation() {
        clear();
        onEnded();
        props.setwordcount(0);
        window.tts.shutUp();
    }

    return (
        <Card className="mt-2 w-11/12 mx-auto">
            <CardFooter>
                { convoHasEnded ?
                    <Button className="w-full" color="success" onClick={RestartConvosation}>
                        <Check /> Restart  
                    </Button>
                    :
                    <>
                        { !isRecording ?
                            <>
                                <Button className="w-full" color="success" onClick={startTalking}>
                                    <Mic /> Speak  
                                </Button>
                                <div className="w-1/12"></div>

                                <SendButton
                                    wordcount={props.wordcount}
                                    setwordcount={props.setwordcount}
                                    getResponseFromAI={props.getResponseFromAI}
                                />
                            </>
                            :
                            <Button className="w-full" color="danger">
                                <Podcast /> AI is Listening
                            </Button>
                        }
                    </>
                }
            </CardFooter>

            <CardFooter>
                <Button className="w-full" color="primary" 
                    isDisabled={ convoHasEnded || isRecording }
                    onClick={() => {
                        setShowTextInputInModal(true);
                        props.onOpen();
                    }}>
                    <PenLineIcon /> Edit
                </Button>
                <div className="w-1/12"></div>

                <Button className="w-full" color="primary"
                    onClick={showSuggestionModal}
                    isDisabled={ convoHasEnded || isRecording || (timerBeforeNewAIRequest > 0 && aiChatSuggestion.length <= 1)}>
                    <HelpingHand /> 
                    { timerBeforeNewAIRequest > 0 && aiChatSuggestion.length <= 1 ?
                        <Badge content={timerBeforeNewAIRequest} color="danger">
                            <p> Help </p>
                        </Badge>
                        :
                        <p> Help </p>
                    } 
                </Button>
            </CardFooter>
        </Card>
    );
}

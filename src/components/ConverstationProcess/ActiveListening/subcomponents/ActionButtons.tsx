import SpeechRecognition       from "@/lib/SpeechRecognition";
import useConversationState    from "@/src/appcontext/conversation";
import useTTSState             from "@/src/appcontext/ttsspeaker";
import { Card, CardBody, CardFooter, Button } from "@nextui-org/react";
import { Check, Mic, PenLineIcon, Send, StopCircle } from "lucide-react";
import { useEffect, useRef } from "react";

export default function ActionButtons({onOpen, UserAnswerRate} :any) {
    const { speak } = useTTSState();
    
    const activeListeningStory    = useConversationState.use.activeListeningStory();
    const activeListeningQuestion = useConversationState.use.activeListeningQuestion();
    const isRecording             = useConversationState.use.isRecording();
    const setIsRecording          = useConversationState.use.setIsRecording();

    const activeListeningAnswer    = useConversationState.use.activeListeningAnswer();
    const setActiveListeningAnswer = useConversationState.use.setActiveListeningAnswer();

    const setTextToSend   = useConversationState.use.setTextToSend();
    const textToSend      = useConversationState.use.textToSend();
    const textToSendRef   = useRef(textToSend);
    
    const setActiveListeningQuestion = useConversationState.use.setActiveListeningQuestion();
    const setActiveListeningStory    = useConversationState.use.setActiveListeningStory();
    
    useEffect(() => { 
        textToSendRef.current = textToSend
    }, [textToSend]);

    const temptext    = useRef('');
    const tempalltext = useRef('');
    function startTalking() {
        setIsRecording(true);
        SpeechRecognition(
            () => {
                setIsRecording(true);
                temptext.current = '';
                tempalltext.current = textToSendRef.current;
            },
            () => {
                setIsRecording(false);
                setTextToSend( tempalltext.current + temptext.current + " " );
            },
            (transcript :string) => {
                temptext.current = transcript;
                setTextToSend( tempalltext.current + transcript + " " );
            },
            (info :string) => {
                console.log( info );
            }
        )
    }

    async function handleSend() {
        if(textToSendRef.current.length < 2) return;
        const response = await UserAnswerRate(activeListeningStory, activeListeningQuestion, textToSendRef.current);
        if(response != 'error') {
            setActiveListeningAnswer( response );
            speak( response );
        }
        else 
            setActiveListeningAnswer( 'There is an Error. It could be internet or Free trial has ended. Please try again.' );
    }

    function Restart() {
        setActiveListeningAnswer('');
        setActiveListeningQuestion('');
        setActiveListeningStory('');
    }

    if(activeListeningQuestion.length > 1 && activeListeningAnswer.length < 1) 
    return (
        <Card className="w-11/12 mx-auto mt-2">
            <CardBody>
                <b style={{color: '#0070f3'}}>Your response: </b>
                { textToSend }
            </CardBody>

            { !isRecording ? 
                <CardFooter style={{ marginBottom: '-10px'}}>
                    <Button className="w-8/12 mx-auto" color="success" onClick={startTalking}>
                        <Mic /> Speak  
                    </Button>
                    <div className="w-1/12"></div>
                    <Button className="w-8/12 mx-auto" color="primary" onClick={() => onOpen() }>
                        <PenLineIcon /> Edit  
                    </Button>
                </CardFooter>
            :
                <CardFooter style={{ marginBottom: '-10px'}}>
                    <Button className="w-full" color="danger">
                        <StopCircle /> Stop
                    </Button>
                </CardFooter>
            }

            <CardFooter>
                <Button className="w-8/12 mx-auto" color="primary" isDisabled={isRecording} onClick={handleSend}>
                    <Send /> Send  
                </Button>
            </CardFooter>
        </Card>
    )

    else if(activeListeningAnswer.length > 1) 
    return (
        <Card className="w-11/12 mx-auto mt-2 pb-3 mb-5">
            <CardBody>
                <b style={{color: '#0070f3'}}>Your response: </b>
                { textToSend }

                <br />
                <br />

                <b style={{color: '#0070f3'}}>AI summary: </b>
                { activeListeningAnswer }
            </CardBody>

            <CardFooter>
                <Button className="w-full" color="success" onClick={Restart}>
                    <Check /> Restart  
                </Button>
            </CardFooter>
        </Card>
    );

    return <></>;
}

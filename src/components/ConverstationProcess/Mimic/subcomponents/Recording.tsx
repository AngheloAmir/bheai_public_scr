import { playRecording, startRecording, stopPlayback, stopRecording } from "@/lib/Recording";
import useConversationState from "@/src/appcontext/conversation";
import { Card, CardHeader, CardFooter, Button } from "@nextui-org/react";
import { Mic, StopCircle, Bot } from "lucide-react";

export default function Recording() {
    const isRecording    = useConversationState.use.isRecording();
    const setIsRecording = useConversationState.use.setIsRecording();
    const isTTSTalking   = useConversationState.use.isTTSTalking();
    const setTTSTalking  = useConversationState.use.setTTSTalking();
    const setTextToSend   = useConversationState.use.setTextToSend();
    const setWordBorderAt = useConversationState.use.setWordBorderAt();

    const eventReadWordSlowlyStart = useConversationState.use.eventReadWordSlowlyStart();
    const eventReadWordSlowlyEnd   = useConversationState.use.eventReadWordSlowlyEnd();

    function StartRecordingUser() {
        if(!isRecording) {
            setTextToSend('');
            setWordBorderAt(-1);

            startRecording(
                () => setIsRecording(true),
                () => StopRecording()
            );   
        }
    }

    function StopRecording() {
        stopRecording();
        stopPlayback();
        setIsRecording(false);
        setTTSTalking(false);
        eventReadWordSlowlyEnd();

        setTimeout(() => {
            playRecording()
        }, 1200);
    }

    function SpeakWithAI() {
        if(!isRecording) {
            setTextToSend('');
            setWordBorderAt(-1);
            
            startRecording(
                () => {
                    setIsRecording(true);
                    setTimeout(() => {
                        eventReadWordSlowlyStart();
                    }, 300)
                },
                () => StopRecording()
            );   
        }
    }
    
    return (
        <Card className="w-11/12 mx-auto mt-3">
            <CardHeader className="flex-col items-start w-full">
                <h1 className="w-full text-center">Record and Listen to Yourself</h1>
            </CardHeader>

            { !isRecording ?
                <>
                    <CardFooter className="-mt-3">
                        <Button className="w-11/12 mx-auto mb-1 h-9" color="success" onClick={StartRecordingUser} isDisabled={isTTSTalking}>
                            <Mic /> Record
                        </Button>

                        <div className="w-1/12"></div>

                        <Button className="w-11/12 mx-auto mb-1 h-9" color="warning" onClick={SpeakWithAI} isDisabled={isTTSTalking}>
                            <Bot /> Record With AI
                        </Button>
                    </CardFooter>

                    <CardFooter>
                        <audio id="audioPlayback" controls className="w-10/12 h-12 mx-auto pb-2"></audio>
                    </CardFooter>
                </>
                :
                <CardFooter>
                    <Button className="w-full" color="danger" onClick={StopRecording}>
                        <StopCircle /> Stop Recording
                    </Button>
                </CardFooter>
            }
        </Card> 
    )
}

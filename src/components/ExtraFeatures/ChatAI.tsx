import SpeechRecognition from "@/lib/SpeechRecognition";
import AI_Do from "@/src/app/ai";
import { AIRespondResult } from "@/src/app/ai/type";
import { BODY_OTHERS } from "@/src/app/api/bheai/others/route";
import useConversationState from "@/src/appcontext/conversation";
import useTTSState from "@/src/appcontext/ttsspeaker";
import useUserPrefState from "@/src/appcontext/userpreferences";
import { Badge, Button, Card, CardBody, CardFooter, CardHeader, Chip, Input } from "@nextui-org/react";
import { Mic, Podcast, Send, Trash } from "lucide-react";
import { useRef, useState } from "react";

export default function ChatAI() {
    const [airesponse, setairesponse] = useState('How can I help you today?');
    const [aiquestion, setaiquestion] = useState('');
    const [sending, setSending] = useState(false);

    const isTTSTalking   = useConversationState.use.isTTSTalking();
    const setTTSTalking  = useConversationState.use.setTTSTalking();
    const timerBeforeNewAIRequest = useConversationState.use.timerBeforeNewAIRequest();
    const isRecording     = useConversationState.use.isRecording();
    const setIsRecording  = useConversationState.use.setIsRecording();
    const setTimerBeforeNewAIRequest= useConversationState.use.setTimerBeforeNewAIRequest();
    const { speak }            = useTTSState();
    const { inivitationCode }  = useUserPrefState();

    async function SendMessage() {
        setSending(true);

        const response :AIRespondResult = 
        await AI_Do(
            'chat_completion',
            'default',
            [
                {
                    role: 'user',
                    content: aiquestion
                }
            ],
            'api/bheai/others',
            {
                othersrequest:  'AskAI',
                invitationname: inivitationCode.name,
                invitationkey:  inivitationCode.key
            } as BODY_OTHERS,
        );

        let wait = 10;
        try {
            const i = JSON.parse(response.data.trim()) as any;
            wait    = i.waitbefore;
        } catch(err) {
        }
        setTimerBeforeNewAIRequest(wait);

        if(!response.error) {
            setairesponse( response.result )
            speak( response.result, () => setTTSTalking(true), () => setTTSTalking(false));
        }
            
        else 
            setairesponse( 'Error occured. The AI does not respond' );

        setSending(false);
    }

    const temptext    = useRef('');
    const tempalltext = useRef('');
    function startTalking() {
        SpeechRecognition(
            () => {
                setIsRecording(true);
                temptext.current    = '';
                tempalltext.current = aiquestion + ' ';
            },
            () => {
                setIsRecording(false);
                setaiquestion( tempalltext.current + temptext.current + " " );
            },
            (transcript :string) => {
                temptext.current = transcript;
                setaiquestion( tempalltext.current + transcript );
            },
            (info :string) => {
                console.log( info );
            }
        );
    }
    
    return(
        <div>
            <Card className="w-11/12 mx-auto mt-3">
                <CardBody className="flex-row flex-gap">
                    <img
                        className="object-contain"
                        width="40%"
                        src="/bheai.png"
                    />
                    <div className="display-block w-11/12 ml-5 ">
                        <Card>
                            <CardBody className="bg-blue-800 max-h-80 overflow-y-scroll">
                                <p> { airesponse } </p>
                            </CardBody>
                        </Card>
                    </div>
                    
                </CardBody>
            </Card>

            <Card className="w-11/12 mx-auto mt-3">
                <CardBody>
                    <Input className="w-11/12 mx-auto"
                        value={aiquestion}
                        onChange={(e) => setaiquestion(e.target.value)}
                        autoComplete="off"
                    />
                </CardBody>

                <CardFooter className="-mt-5">
                    { isRecording ?
                        <Button className="w-full" color="danger">
                            <Podcast /> AI is Listening
                        </Button>
                        :
                        <>
                            <Button className="w-11/12 mx-auto mt-5" color="success" isDisabled={sending || isTTSTalking} onClick={startTalking}>
                                <Mic /> Speak
                            </Button>
                            <div className="w-1/12"></div>

                            <Button className="w-11/12 mx-auto mt-5" color="danger" isDisabled={sending} onClick={() => setaiquestion('')}>
                                <Trash /> Clear
                            </Button>
                            <div className="w-1/12"></div>
                
                            <Button className="w-11/12 mx-auto mt-5" color="primary" isDisabled={sending || isTTSTalking || timerBeforeNewAIRequest > 0 } onClick={SendMessage}>
                                <Send />
                                { timerBeforeNewAIRequest > 0 ?
                                    <Badge content={timerBeforeNewAIRequest} color="danger">
                                        <p> Ask AI </p>
                                    </Badge>
                                    :
                                    <p> Ask AI </p>
                                } 
                            </Button>
                        </>
                    }
                </CardFooter>
            </Card>
        </div>
    )
} 

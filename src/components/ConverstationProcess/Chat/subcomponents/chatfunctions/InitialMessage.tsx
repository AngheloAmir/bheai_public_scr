import useConversationState from "@/src/appcontext/conversation";
import SpeakerOption        from "@/src/components/_TTS/SpeakerOption";
import { Card, CardBody, Button, Chip, CardHeader, Badge } from "@nextui-org/react";
import { MonitorPlay }      from "lucide-react";
import { Mic, Send, HelpingHand, PenLineIcon } from "lucide-react";

interface Props {
    generateQuestion :() => void;
    onstarted :() => void;
}

export default function InitialMessage(props :Props) {
    const timerBeforeNewAIRequest    = useConversationState.use.timerBeforeNewAIRequest();
    
    return (
        <>
        <SpeakerOption />
        
        <Card className="w-11/12 mx-auto mt-5 animate-fadeIn">
             <CardHeader>
                <h1 className="w-full text-center text-yellow-500"> Note On Making A Response </h1>
            </CardHeader>
            <CardBody className="-mt-5">
                <p>
                    Please provide any <b className="text-blue-700"> random details, events, or scenarios</b>.
                    {" The content itself is not significant;"}
                    {" what matters is your ability to communicate effectively."}
                </p> 

                <Button className="w-11/12 mx-auto mt-5" color="primary" isDisabled={timerBeforeNewAIRequest > 0}
                    onClick={() => {
                        props.generateQuestion();
                        props.onstarted();
                    }}>
                    <MonitorPlay /> 
                    
                    { timerBeforeNewAIRequest > 0 ?
                        <Badge content={timerBeforeNewAIRequest} color="danger">
                            <p> Start </p>
                        </Badge>
                        :
                        <p> Start </p>
                    } 
                </Button>
            </CardBody>
        </Card> 

        <Card className="w-11/12 mx-auto mt-5 animate-fadeIn">
             <CardHeader>
                <h1 className="w-full text-center text-yellow-500"> Instruction </h1>
            </CardHeader>
            
            <CardBody className="-mt-5">
                <div>
                    Wait for the AI to finish talking about the generated question.

                    <br />
                    Press
                    <Chip color="success" className="inline mx-2">
                        <Mic className="inline" height={16}/> Speak 
                    </Chip>
                    to answer the AI question.

                    <br />
                    Once you are confident with your response,
                    press 
                    <Chip color="secondary" className="inline mx-2">
                        <Send className="inline" height={16}/> Send
                    </Chip>
                    to make the AI reply.

                    <br />
                    <br />
                    Press
                    <Chip color="primary" className="inline mx-2">
                        <HelpingHand className="inline" height={16}/> Help 
                    </Chip>
                    if you need help for proper response.

                    <br />
                    Press
                    <Chip color="primary" className="inline mx-2">
                        <PenLineIcon className="inline" height={16}/> Edit 
                    </Chip>
                    if you need edit your response before sending it to the AI.
                </div>
            </CardBody>
        </Card> 

        </>
    );
}

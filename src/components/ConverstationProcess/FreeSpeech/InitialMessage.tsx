import useConversationState from "@/src/appcontext/conversation";
import { Card, CardHeader, Button, CardBody, Chip, Badge } from "@nextui-org/react";
import { Mic, Send, HelpingHand, PenLineIcon, MonitorPlay } from "lucide-react";
import { MIMUMWORDS } from "./data";

export default function InitialMessage() {
    const { timerBeforeNewAIRequest, onstarted } = useConversationState();
    
    return (
        <div>
            <Card className="w-11/12 mx-auto mt-5 animate-fadeIn">
             <CardHeader>
                <h1 className="w-full text-center"> Instruction </h1>
            </CardHeader>
             
            <CardBody>
                <div>
                    Press
                    <Chip color="success" className="inline mx-2">
                        <Mic className="inline" height={16}/> Speak 
                    </Chip>
                    to answer the AI question.

                    <br />
                    Once you are confident with your response,
                    press 
                    <Chip color="secondary" className="inline mx-2">
                        <Send className="inline" height={16}/> Done
                    </Chip>
                    to grade your answer.
                    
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

                    <br />
                    <br />
                    <b style={{color: '#ff0000'}}>** Speak at lease {MIMUMWORDS} words </b>
                </div>
                
                <Button className="w-11/12 mx-auto mt-5 mb-5" color="primary"  isDisabled={timerBeforeNewAIRequest > 0} 
                    onClick={() => onstarted()}>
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
        </div>
    );
}

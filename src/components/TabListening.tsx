import { Card, CardBody, CardHeader, CardFooter, Image, Button, Progress } from "@nextui-org/react";
import useConversationState from "../appcontext/conversation";
import useProgressState, { DEFPROGRESS } from "../appcontext/dailyprogression";
import { useEffect, useState } from "react";

export default function TabListening() {
    const setConvoState        = useConversationState.use.setConvoState();
    const setIsOnConversation  = useConversationState.use.setIsOnConversation();
    const setConvoHistory      = useConversationState.use.setConvoHistory();
    const onEnded              = useConversationState.use.onEnded();
    const listening            = useProgressState.use.listening();

    const [maxTestTaken, setMaxTestTaken] = useState(DEFPROGRESS.listening.maxTestTaken);
    const [testTaken, setTestTaken]       = useState(0);
    useEffect (() => {
        try {
            setMaxTestTaken(listening.maxTestTaken)
            setTestTaken(listening.testTaken)
        }
        catch (e) {
        }
    }, [listening]);

    return (
        <div>
            <Card className="w-10/12 mx-auto mt-4">
                <CardHeader className="flex-col items-start w-full">
                    <h1 className="w-full text-center  text-yellow-500">Active Listening  </h1>
                    <p className="mt-2">The AI will generate a <b className="text-blue-700">random story</b>, and you must listen carefully to it.
                    Afterward, the AI will pose a question related to the story. Do your best to answer, and the AI will assess your answer.</p>
                </CardHeader>

                <CardFooter>
                    <Button className="w-full" color="primary" onClick={() => {
                        setConvoState("listening");
                        setIsOnConversation(true);
                        setConvoHistory([]);
                        onEnded();
                    }}>
                        Start
                    </Button>
                </CardFooter>

                <CardBody className="-mt-3">
                    <Progress
                        radius="full"
                        classNames={{
                            base:       "max-w-md",
                            track:      "drop-shadow-md border border-default",
                            indicator:  "bg-gradient-to-r from-red-500 to-green-500",
                            label:      "ml-1 text-foreground/50",
                            value:      "mr-1 text-foreground/50",
                        }}
                        label="Daily Listening Test Taken (any)"
                        maxValue={maxTestTaken}
                        value={testTaken}
                        showValueLabel={true}
                    />
                </CardBody>
                
                <CardBody>
                    <Image
                        alt="stage 1"
                        className="rounded-xl w-full md:w-8/12 md:pl-5 mx-auto object-contain"
                        src="/scene.jpg"
                    />
                </CardBody>    
            </Card> 

            <div className="h-[20px] w-full"> </div>
        </div>
    )
}

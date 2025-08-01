import { Card, CardBody, CardHeader, CardFooter, Image, Button, Progress } from "@nextui-org/react";
import useConversationState from "../appcontext/conversation";
import useProgressState, { DEFPROGRESS } from "../appcontext/dailyprogression";
import { useState, useEffect } from "react";

export default function TabListening() {
    const setConvoState        = useConversationState.use.setConvoState();
    const setIsOnConversation  = useConversationState.use.setIsOnConversation();
    const freespeech           = useProgressState.use.freespeech();

    const [maxTestTaken, setMaxTestTaken] = useState(DEFPROGRESS.freespeech.maxTestTaken);
    const [testTaken, setTestTaken]       = useState(0);
    useEffect (() => {
        try {
            setMaxTestTaken(freespeech.maxTestTaken)
            setTestTaken(freespeech.testTaken)
        }
        catch (e) {
        }
    }, [freespeech]);    

    return (
        <div>
            <Card className="w-10/12 mx-auto mt-4">
                <CardHeader className="flex-col items-start w-full">
                    <h1 className="w-full text-center text-yellow-500">Question and Answer </h1>
                    <p>
                        The AI will generate a <b className="text-blue-700">pageant-like question</b>.
                        Then it will listen to your response, assess your grammar, and provide corrections if necessary.
                    </p>
                </CardHeader>

                <CardFooter>
                    <Button className="w-full" color="primary" onClick={() => {
                        setConvoState("speech");
                        setIsOnConversation(true);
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
                        label="Daily Q&A Taken"
                        maxValue={maxTestTaken}
                        value={testTaken}
                        showValueLabel={true}
                    />
                </CardBody>

                <CardBody>
                    <Image
                        alt="stage 1"
                        className="rounded-xl w-full md:w-8/12 md:pl-5 mx-auto object-contain"
                        src="/speech.jpg"
                    />
                </CardBody>
            </Card> 
        </div>
    )
}

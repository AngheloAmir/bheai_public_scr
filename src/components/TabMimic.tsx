import { Card, CardBody, CardHeader, CardFooter, Image, Button, Progress } from "@nextui-org/react";
import useConversationState from "../appcontext/conversation";
import useProgressState, { DEFPROGRESS } from "../appcontext/dailyprogression";
import { useState, useEffect } from "react";

export default function TabMimic() {
    const setConvoState        = useConversationState.use.setConvoState();
    const setIsOnConversation  = useConversationState.use.setIsOnConversation();
    const mimic                = useProgressState.use.mimic();
    
    const [maxTestTaken, setMaxTestTaken] = useState(DEFPROGRESS.mimic.totalDuration);
    const [testTaken, setTestTaken]       = useState(0);
    useEffect (() => {
        try {
            setMaxTestTaken(mimic.totalDuration)
            setTestTaken(mimic.duration)
        }
        catch (e) {
        }
    }, [mimic]);
    
    return (
        <div>

            <Card className="w-10/12 mx-auto mt-4">
                <CardHeader className="flex-col items-start w-full">
                    <h1 className="w-full text-center text-yellow-500">Speech Shadowing</h1>
                    <p className="mt-2">
                    Enhance your English pronunciation and speaking abilities by engaging in  <b className="text-blue-700">Speech Shadowing</b> with the generated voice.
                    The app will produce a random sentence,
                    ranging from everyday words to paragraphs, tongue twisters, or challenging phrases.
                    </p>
                </CardHeader>

                <CardFooter>
                    <Button className="w-full" color="primary" onClick={() => {
                        setConvoState("recording");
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
                        label="Daily Practice Duration Progress"
                        maxValue={maxTestTaken}
                        value={testTaken}
                        showValueLabel={true}
                    />
                </CardBody>

                <CardBody>
                    <Image
                        alt="stage 1"
                        className="rounded-xl w-full md:w-8/12 md:pl-5 mx-auto object-contain"
                        src="/record.jpg"
                    />
                </CardBody>
            </Card> 

            <div className="h-[20px] w-full"> </div>
        </div>
    )
}
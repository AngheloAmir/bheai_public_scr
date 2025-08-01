import { Card, CardBody, CardHeader, CardFooter, Image, Button, Progress } from "@nextui-org/react";
import useConversationState from "../appcontext/conversation";
import useProgressState, { DEFPROGRESS }  from "../appcontext/dailyprogression";
import { useEffect, useState }            from "react";

export default function TabLearning() {
    const setConvoState        = useConversationState.use.setConvoState();
    const setIsOnConversation  = useConversationState.use.setIsOnConversation();
    const setConvoHistory      = useConversationState.use.setConvoHistory();
    const onEnded              = useConversationState.use.onEnded();
    const learning             = useProgressState.use.learning();

    const [progress, setProgress] = useState(DEFPROGRESS.learning.total);
    const [current, setCurrent]   = useState(0);
    useEffect(() => {
        try {
            let tprogress = 23;
            let tcurrent  = 0;
            tprogress = learning.partofspeechmax + learning.prepositionmax + learning.tensemax + learning.usabbrmax + learning.usgeomax + learning.subjectverbaggermax;
            tcurrent += learning.partofspeech >= learning.partofspeechmax ? learning.partofspeechmax : learning.partofspeech;
            tcurrent += learning.preposition >= learning.prepositionmax   ? learning.prepositionmax : learning.preposition;
            tcurrent += learning.tense >= learning.tensemax               ? learning.tensemax : learning.tense;
            tcurrent += learning.usabbr >= learning.usabbrmax             ? learning.usabbrmax : learning.usabbr;
            tcurrent += learning.usgeo >= learning.usgeomax               ? learning.usgeomax : learning.usgeo;
            tcurrent += learning.subjectverbagger >= learning.subjectverbaggermax ? learning.subjectverbaggermax : learning.subjectverbagger;
            setProgress(tprogress);
            setCurrent(tcurrent);
        }
        catch (error) {
        }
    }, [learning])

    return (
    <div>
        <Card className="w-10/12 mx-auto mt-4">
            <CardHeader className="flex-col items-start w-full">
                <h1 className="w-full text-center text-yellow-500">Learning Geography and Language </h1>
                <p className="mt-2">Learn US States, Geography, Basic Grammar and more with the help of our AI.  </p>
                
            </CardHeader>

            <CardFooter>
                <Button className="w-full" color="primary" onClick={() => {
                    setConvoState('learning');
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
                    label="Daily Test Progress"
                    maxValue={progress}
                    value={current }
                    showValueLabel={true}
                />
            </CardBody>
            
            <CardBody>
                <Image
                    alt="stage 1"
                    className="rounded-xl w-full md:w-8/12 md:pl-5 mx-auto object-contain"
                    src="/learn.jpg"
                />
            </CardBody>
        </Card> 

        <div className="h-[20px] w-full"> </div>
        </div>
    )
}

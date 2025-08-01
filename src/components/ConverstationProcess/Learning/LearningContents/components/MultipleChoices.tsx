import useConversationState, { isSame } from "@/src/appcontext/conversation";
import { Card, CardBody, Button, Badge, CardFooter } from "@nextui-org/react";
import TextDataRenderer from "../../Data/TextDataRenderer";
import { TextData }     from "../../Data/textdata";

interface Props {
    isStarted: boolean;
    intro?:     TextData;
    question: string;
    choices: {
        a: string;
        b: string;
        c: string;
        d: string;
    };
    answer: string;
    reason: string;
    isLoading: boolean;
    onSaveProgression: () => void;
    getResponseFromAI: () => void;
    setStarted: (started: boolean) => void;

    hasMadeAnswer: boolean;
    setHasMadeAnswer: (hasMadeAnswer: boolean) => void;
    isCorrect: boolean;
    setIsCorrect: (isCorrect: boolean) => void;
    choiceindex: number;
    setChoiceIndex: (choiceIndex: number) => void;

}

export default function MultipleChoices (props :Props) {
    const timerBeforeNewAIRequest    = useConversationState.use.timerBeforeNewAIRequest();

    function CheckAswer(answer: string) {
        props.setHasMadeAnswer(true);
        if( isSame(answer, props.answer) ) {
            props.setIsCorrect(true)
            props.onSaveProgression();
        }
        else 
            props.setIsCorrect(false);
    }

    if(!props.isStarted && props.intro)
        return (
            <div>
                <TextDataRenderer data={props.intro} />
                <Card className="w-11/12 mx-auto mt-5">
                    <CardFooter>
                        <Button className="w-full" color="primary" onClick={() => {
                            props.getResponseFromAI();
                            props.setStarted(true);
                        }}>
                            Start Test
                        </Button>
                    </CardFooter>
                </Card>
            </div>
        )

    return (
        <div>
            <Card className="w-11/12 mx-auto mt-5">
                <CardBody>
                    <h1 className="text-yellow-500">Question: </h1>
                    <p> {props.question} </p>
                </CardBody>
            </Card>

            <Card className="w-11/12 mx-auto mt-5">
                <CardBody>
                    <h1 className="text-yellow-500">Choices:</h1>
                    <Button className="w-full mt-3" color={props.choiceindex == 0 ? 'secondary' : 'default'} isDisabled={props.hasMadeAnswer || props.isLoading } onClick={() => {
                        props.setChoiceIndex(0);
                        CheckAswer(props.choices.a);
                    }}> { props.choices.a } </Button>

                    <Button className="w-full mt-3"  color={props.choiceindex == 1 ? 'secondary' : 'default'} isDisabled={props.hasMadeAnswer || props.isLoading } onClick={() => {
                        props.setChoiceIndex(1);
                        CheckAswer(props.choices.b);
                    }}> { props.choices.b }</Button>

                    <Button className="w-full mt-3"  color={props.choiceindex == 2 ? 'secondary' : 'default'} isDisabled={props.hasMadeAnswer || props.isLoading } onClick={() => {
                        props.setChoiceIndex(2);
                        CheckAswer(props.choices.c);
                    }}> { props.choices.c } </Button>

                    <Button className="w-full mt-3"  color={props.choiceindex == 3 ? 'secondary' : 'default'} isDisabled={props.hasMadeAnswer} onClick={() => {
                        props.setChoiceIndex(3);
                        CheckAswer(props.choices.d);
                    }}> { props.choices.d } </Button>
                </CardBody>
            </Card>

            <Card className="w-11/12 mx-auto mt-5">
                <CardBody>
                    { props.hasMadeAnswer && 
                        <div>
                            { props.isCorrect ? <h1 className="text-green-500">Correct</h1> : <h1 className="text-red-500">Wrong</h1> }
                            <p>{ props.reason }</p>

                            <Button className="w-full mt-3" color="primary" onClick={props.getResponseFromAI} isDisabled={ timerBeforeNewAIRequest > 0 }> 
                                { timerBeforeNewAIRequest > 0 ?
                                    <Badge content={timerBeforeNewAIRequest} color="danger">
                                        <p> New Question </p>
                                    </Badge>
                                    :
                                    <p> New Question </p>
                                } 
                            </Button>
                        </div>
                    }
                </CardBody>
            </Card>
        </div>
    ) 
}

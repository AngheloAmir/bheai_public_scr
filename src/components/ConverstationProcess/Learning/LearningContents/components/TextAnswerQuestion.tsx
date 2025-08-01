import AI_Do from "@/src/app/ai";
import { AIRespondResult }  from "@/src/app/ai/type";
import useConversationState from "@/src/appcontext/conversation";
import useUserPrefState     from "@/src/appcontext/userpreferences";
import { Card, CardFooter, Button, CardBody, Input, Badge } from "@nextui-org/react";
import { useState }     from "react";
import TextDataRenderer from "../../Data/TextDataRenderer";
import { TextData }     from "../../Data/textdata";

interface Props {
    intro?: TextData;
    linkPath: string;
    dataSubmitOnGetQuestion: any;
    dataSubmitOnCheckAnswer: any;
    onSaveProgression: () => void;
}

export default function TextAnswerQuestion(props :Props) {
    const { inivitationCode }        = useUserPrefState();
    const setTimerBeforeNewAIRequest = useConversationState.use.setTimerBeforeNewAIRequest();
    const timerBeforeNewAIRequest    = useConversationState.use.timerBeforeNewAIRequest();

    const [started, setStarted]    = useState(false);
    const [question, setQuestion]  = useState('');
    const [sentence, setSentence]  = useState('');
    const [tip, setTip]            = useState('');
    const [answer, setAnswer]      = useState('');
    const [hadAnswer, setHadAnswer] = useState(false);
    const [loading, setLoading]     = useState(false);

    const [isCorrect, setIsCorrect] = useState(false); 
    const [reason, setReason]       = useState('');
    const [correctAnswer, setCorrectAnswer] = useState('');

    async function getResponseFromAI(process: 'GetQuestion' | 'CheckAnswer') {
        setLoading(true);

        let toSend = {};
        if(process == 'GetQuestion') 
            toSend = {
                ...props.dataSubmitOnGetQuestion,
                question:       question,
                sentence:       sentence,
                answer:         answer,
                invitationname: inivitationCode.name,
                invitationkey:  inivitationCode.key
            }
        else
            toSend = {
                ...props.dataSubmitOnCheckAnswer,
                question:       question,
                sentence:       sentence,
                answer:         answer,
                invitationname: inivitationCode.name,
                invitationkey:  inivitationCode.key
            }
            

        const response :AIRespondResult = 
            await AI_Do(
                'chat_completion',
                'default',
                [],
                props.linkPath,
                toSend as any
            );

        let wait = 10;
        try {
            const i = JSON.parse(response.data.trim()) as any;
            wait    = i.waitbefore;
        } catch(err) {
        }
        setTimerBeforeNewAIRequest(wait);
        
        try {
            const d = JSON.parse(response.result.trim()) as any;
            if(process == 'GetQuestion') {
                setQuestion( d.question );
                setSentence( d.sentence );
                if(d.tips)
                    setTip( d.tip );
                setAnswer('');
                setHadAnswer(false);
            }
            else {
                setHadAnswer(true);
                setIsCorrect( d.isCorrect)
                setReason( d.reason );
                setCorrectAnswer( d.correctAnswer );

            //add progression, no matter if correct or not
                props.onSaveProgression();
            }
        }
        catch(err) {
            alert('Error occurred. Please try again. ' + response.result);
        }

        setLoading(false);
    }

    if(!started && props.intro)
    return (
        <div>
            <TextDataRenderer data={props.intro} />
            <Card className="w-11/12 mx-auto mt-5">
                <CardFooter>
                    <Button className="w-full" color="primary" onClick={() => {
                        getResponseFromAI('GetQuestion');
                        setStarted(true);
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
                    <h1 className="text-yellow-500">  Tips: </h1>
                    <p> { tip } </p>
                </CardBody>
            </Card>

            <Card className="w-11/12 mx-auto mt-5">
                <CardBody>
                    <h1 className="text-yellow-500">  Question: </h1>
                    <p>  { question } </p>

                    <h1 className="text-yellow-500 mt-3">  Sentence To Convert: </h1>
                    <p> { sentence } </p>
    
                    <h1 className="mt-5 mb-3"> Your Answer: </h1>
                    <Input 
                        value={answer}
                        onChange={(e) => setAnswer(e.target.value)}
                        autoComplete="off"
                        isDisabled={hadAnswer || loading}
                    />
                    
                    { hadAnswer ?
                        <div>
                            <Button className="w-full mt-5 mb-2" color="success" isDisabled={loading || timerBeforeNewAIRequest > 0} onClick={() => {getResponseFromAI('GetQuestion')}}>
                                { timerBeforeNewAIRequest > 0 ?
                                    <Badge content={timerBeforeNewAIRequest} color="danger">
                                        <p> New Question </p>
                                    </Badge>
                                    :
                                    <p> New Question </p>
                                } 
                            </Button>

                            { isCorrect ? <h1 className="text-green-500">Correct</h1> : <h1 className="text-red-500">Wrong</h1> }
                            <p>{ reason }</p>

                            <h1 className="text-yellow-500 mt-3">  Suggestion: </h1>
                            <p> { correctAnswer } </p>
                        </div>
                        :
                        <Button className="w-full mt-5" color="primary" isDisabled={loading} onClick={() => {
                            getResponseFromAI('CheckAnswer')
                        }}>
                            Submit
                        </Button>
                    }
                </CardBody>
            </Card>
        </div>
    )
}

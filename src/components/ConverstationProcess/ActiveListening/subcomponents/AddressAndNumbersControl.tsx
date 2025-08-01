import useConversationState from "@/src/appcontext/conversation";
import useTTSState from "@/src/appcontext/ttsspeaker";
import { Card, CardHeader, CardFooter, Button, CardBody, Input, Badge } from "@nextui-org/react";
import { Check, Repeat2, ScanEye, Volume1 } from "lucide-react";
import { useState }       from "react";

interface Props {
    title :string;
    requestTextBtn :string;
    inputttype :string;
    onRequestAnswer: () => Promise<string>;
}

export default function AddressAndNumbersControl(props :Props) {
    const isTTSTalking  = useConversationState.use.isTTSTalking();
    const setTTSTalking = useConversationState.use.setTTSTalking();
    const timerBeforeNewAIRequest  = useConversationState.use.timerBeforeNewAIRequest();

    const { speak }     = useTTSState();
    const [text, setText]           = useState('');
    const [requested, setRequested] = useState(false);          //is await in progress
    const [answer, setAnswer]       = useState('');             //question 
    const [ttsspeak, setttsspeak]   = useState('');             //the the word the will be spoken by TTS
    const [check, setCheck]         = useState(true);           //is answered correctly
    const [makeanAnswer, setMakeAnswer] = useState('Result');
    const [showAnswer, setShow]         = useState(false);
    
    async function handleNew() {
        if(requested) return;
        setRequested(true);
        setMakeAnswer('* Provide your answer');
        setCheck(true);
        setText('');
        setShow( false);

        const i = await props.onRequestAnswer();
        if( i != 'error' || i != undefined) {
            const d = JSON.parse( i );
            setAnswer(d.value);
            setttsspeak(d.read);

            speak    (d.read, () => {
                setTTSTalking( true );
            }, () => {
                setTTSTalking( false );
            });
        }
        setRequested(false);
    }

    function handleCheck() {
        if(text == answer) {
            setCheck(true);
            setMakeAnswer('Correct');
        }
        else {
            setCheck(false);
            setMakeAnswer('Please try again');
        }
    }

    function SpeakAgain() {
        speak(ttsspeak, () => {
            setTTSTalking( true );
        }, () => {
            setTTSTalking( false );
        });
    }

    return (
        <Card className="w-11/12 mx-auto mt-5 animate-fadeIn">
            <CardHeader className="flex-col items-start w-full">
                <h1 className="w-full text-center"> { props.title } </h1>
            </CardHeader>

            <CardBody>
                <Input type={props.inputttype} label="Response" onChange={(e) => setText(e.target.value)} value={text} />
                <h1 style={{color: check ? 'white' : 'red'}}> { makeanAnswer }</h1>
                { showAnswer && <h1> { answer } </h1> }
            </CardBody>

            <CardFooter>
                <Button className="w-full" color="success" onClick={handleNew} isDisabled={requested || isTTSTalking} >
                    <Repeat2 />
                    { timerBeforeNewAIRequest > 0 ?
                        <Badge content={timerBeforeNewAIRequest} color="danger">
                             <p> { props.requestTextBtn } </p> 
                        </Badge>
                        :
                        <p> { props.requestTextBtn } </p> 
                    } 
                </Button>

                <div className="w-1/12"></div>

                <Button className="w-full" color="primary" onClick={handleCheck}  isDisabled={requested || isTTSTalking}>
                    <Check /> Check
                </Button>
            </CardFooter>

            <CardFooter className="-mt-3">
                <Button className="w-full" color="danger" onClick={() => setShow(true)}  isDisabled={requested || isTTSTalking}>
                    <ScanEye /> Show
                </Button>

                <div className="w-1/12"></div>
                <Button className="w-full" color="warning" onClick={SpeakAgain} isDisabled={requested || isTTSTalking || answer == ''}>
                    <Volume1 /> Again
                </Button>

            </CardFooter>
        </Card> 
    )
}

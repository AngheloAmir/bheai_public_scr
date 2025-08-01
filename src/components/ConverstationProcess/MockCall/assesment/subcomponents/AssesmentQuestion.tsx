import SpeechRecognition from "@/lib/SpeechRecognition";
import useConversationState, { isSame } from "@/src/appcontext/conversation";
import useTTSState from "@/src/appcontext/ttsspeaker";
import { Card, CardHeader, CardBody, CardFooter, Button, Input } from "@nextui-org/react";
import { Mic, Podcast, Send }                from "lucide-react";
import { useState, useRef, useEffect } from "react";
import Canvas, { ShapeCanvas }         from "./Canvas";

interface Props {
    level: number                                       //current level / test question to use
    timerDuration: number;                              //duration per question
    questionList:   string[];                           //list of questions
    suggestionList: string[];                           //list of suggestions per question
    startNow:       boolean;                            //start the interview
    repeatQuestion: boolean;                            //repeat the question
    onMoveToNext:    (lastresponse: string) => void;    //called after the user make an answered
    onDoneInterview: (lastresponse: string) => void;    //called after the user make an answered in the final question
    onShowSuggestion?: () => void;                      //when click more suggestion

    dontShowQuestion?:   boolean;           //dont show the question
    dontShowSuggestion?: boolean;           //dont show the suggestion
    customSuggestion?:   string;            //custom suggestion, by default is "Suggestion: "
    ignoreTimer?        :boolean;           //ignore the timer
    doAutoSpeakNowAfterQuestion?: boolean;  //automatically listen to user response after the TTS Speaks

    //more advance features for specific assesment
    useHTMLCanvas?: boolean;               //will display a random shapes on a canvas?
    shapes?:        Array<ShapeCanvas>;    //shapes to be seen in the canvas
    answer?:        string;                //the correct answer. By default, user answer is not compared since it is opinion based
    useTextField?:  boolean;               //use textfield instead of speak button
}

export default function AssesmentQuestion( props :Props) {
    const [currentAnswer, setCurrentAnswer] = useState('');
    const [timeRemaining, setTimeRemaining] = useState( props.timerDuration );
    const [totaltime, setTotaltime]         = useState( 0 );
    const [loading, setLoading]             = useState(true);
    const [textanswer, setTextAnswer]       = useState('');
    const timervalue   = useRef(timeRemaining);
    const timerid      = useRef<any>();
    const timerTotalid = useRef<any>();
    const timerTotval  = useRef(totaltime);
    const levelref     = useRef(props.level);
  
    const speak          = useTTSState.use.speak();
    const speakDelayed   = useTTSState.use.speakDelayed();
    const isRecording    = useConversationState.use.isRecording();
    const setIsRecording = useConversationState.use.setIsRecording();
    const isTTSTalking   = useConversationState.use.isTTSTalking();
    const setTTSTalking  = useConversationState.use.setTTSTalking();

    //#######################################################################################################
    useEffect(() => {
        if(props.startNow) {
            timerTotval.current = 0;
            timerTotalid.current = setInterval(() => {
            timerTotval.current = timerTotval.current + 1;
                setTotaltime( timerTotval.current );
            }, 1000)

            TalkTheQuestion();
            setTimeout(() => {
                setLoading(false)
            }, 1000)
        }

        return () => {
            clearInterval(timerTotalid.current);
        }
    }, [props.startNow]);

    //#######################################################################################################
    useEffect(() => {
        levelref.current = props.level;
        if(props.level < props.questionList.length) {
            TalkTheQuestion();
        }

    }, [ props.level ]);
    
    //#######################################################################################################
    function TalkTheQuestion() {
        if(props.repeatQuestion) {
            speak( props.questionList[ props.level], 
            () => {
                setTTSTalking(true);
                clearInterval(timerid.current );
            }, () => {
                speakDelayed( props.questionList[ props.level], 1000, 
                    undefined,
                    () => {
                        setTimeout(() => {
                            setTTSTalking(false);
                            if(props.doAutoSpeakNowAfterQuestion)
                                startTalking();
                        }, 300)
                        
                })
            });
        }
        
    //do not reapeat
        else 
        speak( props.questionList[ props.level], 
        () => {
            setTTSTalking(true);
            clearInterval(timerid.current );
        }, () => {
            setTimeout(() => {
                setTTSTalking(false);
                if(props.doAutoSpeakNowAfterQuestion)
                    startTalking();
            }, 300)
        });
    }

    //#######################################################################################################
    function startTimer() {
        if(props.ignoreTimer)
            return;

        clearInterval(timerid.current );
        setTimeRemaining(props.timerDuration );
        timervalue.current = props.timerDuration;

        timerid.current = setInterval(() => {
            if(timervalue.current > 0) {
                timervalue.current = timervalue.current - 0.1;
                setTimeRemaining(timervalue.current);
            }
            else {
                clearInterval( timerid.current );
            }
        }, 100);
    }

    //#######################################################################################################
    const temptext = useRef('');
    function startTalking() {
        setIsRecording(true);
        
    //Initialize the Speech Recognition
        SpeechRecognition(
            () => {
                setIsRecording(true);
                startTimer();
                temptext.current = '';
            },
            () => {
                setIsRecording(false);

            //If it needs to tell if the answer is correct or wrong
            //this is for non opinion based questions
                if(props.answer) {
                    if( isSame(temptext.current, props.answer) ) {
                        speak(
                            'You got it right',
                            () => setTTSTalking(true),
                            () => {
                                setTimeout(() => {
                                    if( (levelref.current + 1) >= props.questionList.length) 
                                        props.onDoneInterview( temptext.current );
                                    else 
                                        props.onMoveToNext( temptext.current );
                                }, 500);
                            }
                        )
                    }
                    else {
                        speak(
                            'Your answer is wrong. The correct answer is ' + props.answer,
                            () => setTTSTalking(true),
                            () => {
                                setTimeout(() => {
                                    if( (levelref.current + 1) >= props.questionList.length) 
                                        props.onDoneInterview( temptext.current );
                                    else 
                                        props.onMoveToNext( temptext.current );
                                }, 500);
                            }
                        )
                    }//end of else
                }//if there is a correct answer

            //for opinon based questions, meaning text response
            //that correct answer cannot be used to compare the response
                else if( (levelref.current + 1) >= props.questionList.length) 
                    props.onDoneInterview( temptext.current );
                else 
                    props.onMoveToNext( temptext.current );
            },
            (transcript :string) => {
                temptext.current = transcript;
                setCurrentAnswer(transcript)
            },
            (info :string) => {
                console.log( info );
            }
        );
    }
    
    //#######################################################################################################
    function handleSend() {
        if(!props.answer) return;

        if( isSame(textanswer, props.answer) ) {
            setTextAnswer('');
            speak(
                'You got it right',
                () => setTTSTalking(true),
                () => {
                    setTimeout(() => {
                        if( (levelref.current + 1) >= props.questionList.length) 
                            props.onDoneInterview( temptext.current );
                        else 
                            props.onMoveToNext( temptext.current );
                    }, 500);
                }
            )
        }
        else {
            setTextAnswer('');
            speak(
                'Your answer is wrong. The correct answer is ' + props.answer,
                () => setTTSTalking(true),
                () => {
                    setTimeout(() => {
                        if( (levelref.current + 1) >= props.questionList.length) 
                            props.onDoneInterview( temptext.current );
                        else 
                            props.onMoveToNext( temptext.current );
                    }, 500);
                }
            )
        }
    }

    //#######################################################################################################
    function secondsToMinutes(seconds :number) {
        let minutes = Math.floor(seconds / 60);
        let remainingSeconds = seconds % 60;
        return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    }

    //#######################################################################################################
    return (
        <div>
            <Card className="w-11/12 mx-auto mt-5">
                <CardHeader className="opacity-50">
                    <b className="text-yellow-500 mr-2"> Time: </b>
                    <span> { secondsToMinutes(totaltime) } </span>

                    { !props.ignoreTimer && timeRemaining >= 0.1 ?
                        <>
                            <b className="text-red-500 mr-1 ml-5"> Remaining: </b>
                            <span> { timeRemaining.toFixed(1) } </span>
                        </>
                        :
                        <>
                        { !props.ignoreTimer &&
                            <b className="text-green-500 mr-1 ml-5"> Stop Speaking </b>
                        }
                        </> 
                    }
                </CardHeader>

                { !props.dontShowQuestion && 
                    <CardBody className="-mt-5">
                        <h1> { props.questionList[ props.level ]} </h1>
                    </CardBody>
                }

                { props.useHTMLCanvas && props.shapes &&
                    <Canvas  
                        shapes={props.shapes}
                    />
                }

                { props.useTextField ?
                    <CardBody>
                        <Input
                            placeholder="answer"
                            value={textanswer}
                            onChange={(e) => setTextAnswer(e.target.value)}
                        />
                        <Button className="w-full mt-3" color="success" onClick={handleSend}>
                            <Send /> Check My Answer
                        </Button>
                    </CardBody>
                    :
                    <CardFooter>
                        { !isRecording ?
                            <Button className="w-full" color="success"  isDisabled={isTTSTalking || loading} onClick={startTalking} >
                                <Mic /> Start Answering
                            </Button>
                            :
                            <Button className="w-full" color="danger">
                                <Podcast /> Speak Now!
                            </Button>
                        }
                    </CardFooter>
                }
                

                
            </Card>

            { !props.dontShowSuggestion &&
                <Card className="w-11/12 mx-auto mt-3">
                    <CardHeader>
                        <h1 className="text-yellow-500"> { props.customSuggestion ?? 'Suggested Response: ' }</h1>
                    </CardHeader>
                    <CardBody className="-mt-5">
                        <p> { props.suggestionList[ props.level ] } </p>
                        { props.onShowSuggestion && 
                            <Button className="w-full mt-3" color="primary" onClick={props.onShowSuggestion}>
                                Show Additional Suggestion
                            </Button> }
                    </CardBody>
                </Card>
            }
            
            { !props.useTextField &&
                <Card className="w-11/12 mx-auto mt-5">
                    <CardHeader>
                        <h1 className="text-yellow-500">Recognize Response: </h1>
                    </CardHeader>
                    <CardBody>
                        <p> { currentAnswer } </p>
                    </CardBody>
                </Card>
            }
        </div>
    )
}

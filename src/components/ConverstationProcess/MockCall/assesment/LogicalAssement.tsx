import { useEffect, useRef, useState } from "react";
import AssesmentQuestion from "./subcomponents/AssesmentQuestion";
import EndMessage        from "./subcomponents/EndMessage";
import { ASSESMENTWITHCANVAS } from "./offlinedata/functions";
import { createLogicalQuestion } from "./offlinedata/logical";
import IntroMessageForLogical from "./subcomponents/IntroMessageForLogical";

const TIMER = 5.0;
export default function LogicalAssement() {
    const [level, setLevel] = useState(0);
    const levelref          = useRef(level);
    const [interviewStarted, setInterviewStarted]               = useState(false);
    const [speakthefirst, setSpeakthefirst]                     = useState(false);
    const [userResponsePerQuestion, setUserResponsePerQuestion] = useState<string[]>([]);
    const [isDoneQuickInterview, setIsDoneQuickInterview]       = useState(false);
    const [assesmentdata, setAssesmentdata]                     = useState<ASSESMENTWITHCANVAS | null>(null);

    useEffect(() => {
        interviewStarted && setAssesmentdata(
            createLogicalQuestion()
        );
    }, [interviewStarted]);

    function startInterview() {
        setInterviewStarted(true);
        setTimeout(() => {
            setSpeakthefirst(true);
        }, 100);
    }
    
    if(!interviewStarted)
        return <IntroMessageForLogical
            onStart={startInterview}
            title="Logical Assesment"
            description="This is a quick Logical Assessment practice."
        /> 

    else if(isDoneQuickInterview && assesmentdata != null)
        return <EndMessage
            userResponsePerQuestion={userResponsePerQuestion}
            questionList={assesmentdata.question}
            title="Logical Assesment"
        />
    
    else if(assesmentdata != null) 
        return <AssesmentQuestion
            level={level}
            timerDuration={TIMER}
            startNow={speakthefirst}
            questionList=       { assesmentdata.question}
            suggestionList=     { assesmentdata.suggestion}
            repeatQuestion=     { assesmentdata.isRepeat[level]}
            dontShowQuestion=   { assesmentdata.isHideQuestion[level]}
            dontShowSuggestion= { assesmentdata.isHideSuggestion[level]}
            doAutoSpeakNowAfterQuestion={ assesmentdata.isAutoSpeak[level]} 
            answer={ assesmentdata.answer[level] }
            customSuggestion={'Instruction: '}
            ignoreTimer={true}
            onMoveToNext={(currentAnswer :string) => {
                setLevel(levelref.current + 1);
                levelref.current = levelref.current + 1;
                setUserResponsePerQuestion([
                    ...userResponsePerQuestion, `${currentAnswer}`
                ]);
            }}
            onDoneInterview={(currentAnswer :string) => {
                setUserResponsePerQuestion([
                    ...userResponsePerQuestion, `${currentAnswer}`
                ]);
                setIsDoneQuickInterview(true);
            }}

            useHTMLCanvas={assesmentdata.isUsingRandomCanvas[level].useCanvas}
            shapes={assesmentdata.isUsingRandomCanvas[level].shapes}
            useTextField={true}
        />

    return <div> ...loading </div>
}

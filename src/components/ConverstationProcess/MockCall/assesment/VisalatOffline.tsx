import { useEffect, useRef, useState } from "react";
import AssesmentQuestion from "./subcomponents/AssesmentQuestion";
import EndMessage        from "./subcomponents/EndMessage";
import { ASSESMENTDATA } from "./offlinedata/functions";
import { createVisalatQuestion } from "./offlinedata/visalat";
import IntroMessageAssesment from "./subcomponents/IntroMessageAssesment";

const TIMER = 30.0;
export default function VisalatOffline() {
    const [level, setLevel] = useState(0);
    const levelref          = useRef(level);
    const [interviewStarted, setInterviewStarted]               = useState(false);
    const [speakthefirst, setSpeakthefirst]                     = useState(false);
    const [userResponsePerQuestion, setUserResponsePerQuestion] = useState<string[]>([]);
    const [isDoneQuickInterview, setIsDoneQuickInterview]       = useState(false);
    const [assesmentdata, setAssesmentdata]                     = useState<ASSESMENTDATA | null>(null);

    useEffect(() => {
        interviewStarted && setAssesmentdata(
            createVisalatQuestion()
        );
    }, [interviewStarted]);

    function startInterview() {
        setInterviewStarted(true);
        setTimeout(() => {
            setSpeakthefirst(true);
        }, 100);
    }
    
    if(!interviewStarted)
        return <IntroMessageAssesment
            onStart={startInterview}
            title="Visalat Assesment"
            description="This is a quick Visalat Assessment practice."
        /> 

    else if(isDoneQuickInterview && assesmentdata != null)
        return <EndMessage
            userResponsePerQuestion={userResponsePerQuestion}
            questionList={assesmentdata.question}
            title="Visalat Assesment"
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
        />

    return <div> ...loading </div>
}

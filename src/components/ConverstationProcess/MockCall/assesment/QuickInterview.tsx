import { useRef, useState } from "react";
import IntroMessage      from "./subcomponents/IntroMessage";
import AssesmentQuestion from "./subcomponents/AssesmentQuestion";
import EndMessage        from "./subcomponents/EndMessage";

const QuestionLevels = [
    "Tell us something about yourself?",
    "Why you are interested in joining BPO?",
    "Tell me about your job experience?",
    "If you have a previous experience, tell me why you leave your previous job?",
    "Whats motivate yourself?",
    "Tell me about your future career?",
    "Tell me how you do you get here? Starting from your home to office.",
]

const Suggestions =[
    "Hi my name is <name> and I am <age> years old. Currently residing at <address>. Studied <education> from <university>. I worked at <work experience>",
    "I'm really interested in joining the BPO industry, particularly in a call center role, because I see it as an opportunity to develop strong communication skills and work in a dynamic environment. I've always been fascinated by the idea of assisting people and solving their problems, and I believe that working in a call center will allow me to do just that on a daily basis. I'm excited about the prospect of interacting with a wide range of customers, each with their own unique needs and concerns, and being able to provide them with efficient and effective solutions.",
    "Tell experience you have. Speak slowly but no dead air",
    "Tell why, how and when you left your previous job",
    "Tell what motivates you",
    "Tell something that your carrer is about being in BPO industry",
    "Tell what transportation you use and how you travel",
]

const TIMER = 30.0;

export default function QuickInterview() {
    const [level, setLevel] = useState(0);
    const levelref          = useRef(level);
    const [interviewStarted, setInterviewStarted]               = useState(false);
    const [speakthefirst, setSpeakthefirst]                     = useState(false);
    const [userResponsePerQuestion, setUserResponsePerQuestion] = useState<string[]>([]);
    const [isDoneQuickInterview, setIsDoneQuickInterview]       = useState(false);

    function startInterview() {
        setInterviewStarted(true);
        setTimeout(() => {
            setSpeakthefirst(true);
        }, 100);
    }
    
    if(!interviewStarted)
        return <IntroMessage
            onStart={startInterview}
            title="Quick Interview"
            description="This is a quick interview practice."
        /> 

    if(isDoneQuickInterview)
        return <EndMessage
            userResponsePerQuestion={userResponsePerQuestion}
            questionList={QuestionLevels}
            title="Quick Interview"
        />
        
    return <AssesmentQuestion
        level={level}
        timerDuration={TIMER}
        startNow={speakthefirst}
        repeatQuestion={false}
        questionList={QuestionLevels}
        suggestionList={Suggestions}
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
}

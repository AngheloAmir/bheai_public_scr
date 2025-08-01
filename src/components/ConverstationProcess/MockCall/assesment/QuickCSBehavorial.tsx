import { useRef, useState } from "react";
import IntroMessage      from "./subcomponents/IntroMessage";
import AssesmentQuestion from "./subcomponents/AssesmentQuestion";
import EndMessage        from "./subcomponents/EndMessage";
import { Button, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, useDisclosure } from "@nextui-org/react";

const QuestionLevels = [
    "Could you share a situation where you encountered a challenge while assisting a customer? How did you manage to resolve it?",
    "Tell me about an instance when you had to accomplish a task for which you hadn't received any formal training. How did you manage the situation?",
    "Have you successfully transformed an unhappy customer into a content one? If so, what actions did you take to achieve this turnaround?",
    "How do you handle tools and software as CS agent in your workplace?",
]
const Suggestions =[
    "There was a time when a customer called in frustrated because their order hadn't arrived on time. I empathized with their situation, apologized for the inconvenience, and assured them that I would look into the matter immediately. After checking the order status, I discovered that there was a delay due to unforeseen circumstances. I explained the situation to the customer transparently and offered solutions such as expedited shipping or a refund. By actively listening to their concerns, remaining calm, and offering viable solutions, I was able to de-escalate the situation and ensure the customer left feeling satisfied with the resolution.",
    "I recall a situation where I was tasked with resolving a technical issue that I hadn't been specifically trained for. Despite not having formal training on that particular issue, I approached it by first researching relevant resources and seeking guidance from more experienced colleagues. Through self-learning and consulting with others, I gained a better understanding of the problem and experimented with different solutions until I found one that worked. I remained persistent and proactive throughout the process, continuously seeking feedback and adjusting my approach as needed. Ultimately, my determination and resourcefulness allowed me to successfully resolve the issue, demonstrating my ability to adapt and problem-solve in unfamiliar situations.",
    "Yes, I have had the opportunity to turn a dissatisfied customer into a satisfied one. When faced with an unhappy customer, I first listened attentively to their concerns, acknowledging their frustrations and empathizing with their situation. Then, I apologized sincerely for any inconvenience caused and assured them that I would do my utmost to resolve the issue promptly. I actively engaged with the customer to understand their needs and preferences, offering appropriate solutions and alternatives. Throughout the interaction, I maintained a calm and professional demeanor, ensuring the customer felt heard and valued. By taking proactive steps to address their concerns and providing exceptional service, I was able to successfully turn the situation around, leaving the customer satisfied with the outcome.",
    "As a customer service agent, I handle tools and software in my workplace with proficiency and care to ensure smooth and effective operations. I familiarize myself with various platforms through training, staying updated on any changes to optimize their use. When assisting customers, I follow established procedures and guidelines, inputting information accurately and utilizing software features for efficient support. I prioritize data security and privacy, adhering strictly to company policies. If technical issues arise, I troubleshoot or escalate promptly to minimize downtime. Overall, I handle tools and software with professionalism, delivering exceptional support while upholding data security standards."
]
const TIMER = 60.0;

export default function QuickCSBehavorial() {
    const {isOpen, onOpen, onOpenChange} = useDisclosure();
    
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
            title="CS Behavioral Interview Question"
            description="This is a interview practice if you have experience."
        /> 

    if(isDoneQuickInterview)
        return <EndMessage
            userResponsePerQuestion={userResponsePerQuestion}
            questionList={QuestionLevels}
            title="Quick Interview"
        />
        
    return (
        <>
        <AssesmentQuestion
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
            onShowSuggestion={() => {
                onOpen();
            }}
        />

        <Modal isOpen={isOpen} onOpenChange={onOpenChange} placement="center">
            <ModalContent className="">
            {(onClose) => {
                return (
                    <>
                        <ModalHeader style={{color: '#0070f3'}}> AI Suggested Behavior Response</ModalHeader>
                        <ModalBody  className="h-32 overflow-y-scroll overflow-x-hidden">
                            <h2 className="text-yellow-500">Identifying Key Points</h2>
                            <p>Identify the key points or elements that need to be addressed in the response. In this case, it involves recalling a past experience of conflict with a customer and how it was resolved.</p>

                            <h2 className="text-yellow-500">Paraphrasing</h2>
                            <p> Rephrase the question or prompt in my own words to ensure clarity and coherence.</p>

                            <h2 className="text-yellow-500">Recalling Relevant Experience</h2>
                            <p> Draw upon relevant experiences from my training or personal experiences</p>

                            <h2 className="text-yellow-500">Crafting the Response</h2>
                            <p> Compose a response that addresses the key points while also demonstrating relevant skills, knowledge, and abilities. This response typically includes an introduction, a description of the situation, the actions taken to resolve the conflict, and the outcome.</p>
                        </ModalBody>
                        <ModalFooter>
                            <Button color="danger" variant="light" onPress={onClose}> Close </Button>
                        </ModalFooter>
                    </>
                );
            }}
        </ModalContent>
        </Modal>
        </>
    )
}

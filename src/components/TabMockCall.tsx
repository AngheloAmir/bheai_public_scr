import { Card, CardBody, CardHeader, CardFooter, Image, Button } from "@nextui-org/react";
import useConversationState from "../appcontext/conversation";

export default function TabMockCall() {
    const setConvoState        = useConversationState.use.setConvoState();
    const setIsOnConversation  = useConversationState.use.setIsOnConversation();

    return (
        <div>
            <Card className="w-10/12 mx-auto mt-4">
                <CardHeader className="flex-col items-start w-full">
                    <h1 className="w-full text-center text-yellow-500"> BheAI Assesment and Calls</h1>
                    <p className="mt-2">
                        Practice an assesment and simple mockcall with AI to prepare your skills.
                        Have a grasps how actual call center call works.
                    </p>
                </CardHeader>

                <CardFooter>
                    <Button className="w-full" color="primary" onClick={() => {
                        setConvoState("mockcall");
                        setIsOnConversation(true);
                    }}>
                        Start
                    </Button>
                </CardFooter>

                <CardBody>
                    <Image
                        alt="stage 1"
                        className="rounded-xl w-full md:w-8/12 md:pl-5 mx-auto object-contain"
                        src="/mockcall.jpg"
                    />
                </CardBody>
            </Card> 
        </div>
    )
}

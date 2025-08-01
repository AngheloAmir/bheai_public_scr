import useConversationState from "@/src/appcontext/conversation";
import { Button, useDisclosure, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, Textarea } from "@nextui-org/react";
import { useState }  from "react";
import InfoCard      from "./InfoCard";
import HeaderOption  from "./HeaderOption";
import ActionButtons from "./ActionButtons";

interface Props {
    children?: React.ReactNode;
    storyFunction:  () => Promise<string>;
    storyQuestion:  (story :string) => Promise<string>;
    UserAnswerRate: (story :string, question :string, answer :string) => Promise<string>;
    splitWordsWhenRead: boolean;
}

export default function StartStoryTelling(props :Props) {
    const {isOpen, onOpen, onOpenChange} = useDisclosure();
    const [ isGenerating, setGenerating ] = useState(false);
    const textToSend      = useConversationState.use.textToSend();
    const setTextToSend   = useConversationState.use.setTextToSend();

    function handleSend(onClose :any) {
        onClose();
    }

    return (
        <>
            <HeaderOption
                isGenerating={isGenerating}
            />

            <InfoCard
                storyFunction={props.storyFunction}
                storyQuestion={props.storyQuestion}
                isGenerating={isGenerating}
                setGenerating={setGenerating}
                splitWordsWhenRead={props.splitWordsWhenRead}
            >
                { props.children && props.children}
            </InfoCard>

            <ActionButtons
                onOpen={onOpen}
                UserAnswerRate={props.UserAnswerRate}
            />
            
            <Modal isOpen={isOpen} onOpenChange={onOpenChange} placement="center">
                <ModalContent>
                {(onClose) => {
                    return (
                    <>
                        <ModalHeader>Edit Your Response</ModalHeader>
                        <ModalBody>
                            <Textarea
                                placeholder="Response"
                                className="w-full"
                                onChange={(e) => setTextToSend(e.target.value)}
                                value={ textToSend }
                            />
                        </ModalBody>
                        <ModalFooter>
                            <Button color="primary" onPress={() => handleSend(onClose) }> Ok </Button>
                            <Button color="danger"  variant="light" onPress={() => { onClose()}}> Close </Button>
                        </ModalFooter>
                    </>
                    );
                }}
                </ModalContent>
            </Modal>
        </>
    );
}

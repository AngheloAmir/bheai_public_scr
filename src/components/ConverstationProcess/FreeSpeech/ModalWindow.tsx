import useConversationState from "@/src/appcontext/conversation";
import { Modal, ModalContent, ModalHeader, ModalBody, Textarea, ModalFooter, Button } from "@nextui-org/react";

interface Props {
    isOpen       :boolean;
    onOpenChange :() => void;
}

export default function ModalWindow(props :Props) {
    const showTextInputInModal    = useConversationState.use.showTextInputInModal();
    const setShowTextInputInModal = useConversationState.use.setShowTextInputInModal();
    const textToSend       = useConversationState.use.textToSend();
    const setTextToSend    = useConversationState.use.setTextToSend();
    const aiChatSuggestion = useConversationState.use.aiChatSuggestion();

    return (
        <Modal isOpen={props.isOpen} onOpenChange={props.onOpenChange} placement="center">
            <ModalContent>
            {(onClose) => {
                if(showTextInputInModal)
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
                            <Button color="primary" onPress={() => {
                                setTextToSend(textToSend + " ");
                                onClose(); 
                            }}> Ok </Button>
                            
                            <Button color="danger"  variant="light" onPress={() => {
                                onClose(); 
                                setShowTextInputInModal(false); 

                            }}> Close </Button>
                        </ModalFooter>
                    </>
                );

                return (
                    <>
                        <ModalHeader style={{color: '#0070f3'}}> AI Suggested Response</ModalHeader>
                        <ModalBody  className="h-32 overflow-y-scroll overflow-x-hidden">
                            <p> 
                                { aiChatSuggestion.length > 0 ? aiChatSuggestion : '...loading suggestion' }
                            </p>
                        </ModalBody>
                        <ModalFooter>
                            <Button color="danger" variant="light" onPress={onClose}> Close </Button>
                        </ModalFooter>
                    </>
                );
            }}
        </ModalContent>
    </Modal>
    )
}

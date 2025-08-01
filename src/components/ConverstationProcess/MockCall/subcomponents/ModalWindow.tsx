import useConversationState from "@/src/appcontext/conversation";
import { Modal, ModalContent, ModalHeader, ModalBody, Textarea, ModalFooter, Button } from "@nextui-org/react";

interface Props {
    isOpen        :boolean;
    onOpenChange  :() => void;
}

export default function ModalWindow(props :Props) {
    const setShowTextInputInModal = useConversationState.use.setShowTextInputInModal();
    const textToSend       = useConversationState.use.textToSend();
    const setTextToSend    = useConversationState.use.setTextToSend();

    return (
        <Modal isOpen={props.isOpen} onOpenChange={props.onOpenChange} placement="center">
            <ModalContent>
            {(onClose) => {
                return (
                <>
                    <ModalHeader>Message to Send </ModalHeader>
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
                            onClose();
                            }}> Ok </Button>
                        <Button color="danger"  variant="light" onPress={() => {
                            onClose(); 
                            setShowTextInputInModal(false); 
                        }}> Close </Button>
                    </ModalFooter>
                </>
            )}}
        </ModalContent>
    </Modal>
    )
}

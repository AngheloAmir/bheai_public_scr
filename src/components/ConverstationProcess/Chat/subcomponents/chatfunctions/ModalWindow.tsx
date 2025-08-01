import { Message } from "@/src/app/ai/type";
import useConversationState from "@/src/appcontext/conversation";
import { Modal, ModalContent, ModalHeader, ModalBody, Textarea, ModalFooter, Button } from "@nextui-org/react";
import { useEffect, useRef } from "react";

interface Props {
    isOpen       :boolean;
    onOpenChange :() => void;
}

export default function ModalWindow(props :Props) {
    const conversationHistory  = useConversationState.use.conversationHistory();
    const setConvoHistory      = useConversationState.use.setConvoHistory();
    const showTextInputInModal    = useConversationState.use.showTextInputInModal();
    const setShowTextInputInModal = useConversationState.use.setShowTextInputInModal();
    const textToSend      = useConversationState.use.textToSend();
    const setTextToSend   = useConversationState.use.setTextToSend();

    const aiChatSuggestion = useConversationState.use.aiChatSuggestion();
    const setHadSpeak = useConversationState.use.setHadSpeak();
    const hadSpeak    = useConversationState.use.hadSpeak();
    const hadSpeakRef = useRef(hadSpeak);

    useEffect(() => {
        hadSpeakRef.current = hadSpeak;
    }, [hadSpeak]);


    //===============================================================
    function handleEdit(onClose :any) {
        onClose();
        if(!hadSpeakRef.current) {
            const copy :Message[] = conversationHistory;
            copy.push({
                role:     'user',
                content:  textToSend
            });
            setConvoHistory( copy );
            setHadSpeak(true);
        }
        else {
            const copy                    = conversationHistory;
            copy[copy.length - 1].content = textToSend;
            setConvoHistory( copy );
        }
    }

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
                            <Button color="primary" onPress={() => handleEdit(onClose) }> Ok </Button>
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
import useConversationState from "@/src/appcontext/conversation";
import { Button, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, Textarea } from "@nextui-org/react";
import { useEffect, useState } from "react";

interface Props {
    isOpen       :boolean;
    onOpenChange :() => void;
    createdText  :string;
    sentencePhonetics   :string;
    setcreatedText :(createdText :string) => void;
    setPhonetics: (phonetics: string) => void;
    setChangePhonetics : (changePhonetics: boolean) => void;
}

export default function ModalEditor(props :Props) {
    const setTextToSend   = useConversationState.use.setTextToSend();
    const [mytext, settext] = useState('');

    useEffect(() => {
        settext(props.createdText);
    }, [props.createdText]);

    function handleEdit(onClose :any) {
        onClose();
        props.setcreatedText(mytext);
        props.setPhonetics(props.sentencePhonetics + ' (edited)');
        props.setChangePhonetics(false); //prevent read aloud after the createdText is changed
        setTextToSend('');
    }

    return (
        <Modal isOpen={props.isOpen} onOpenChange={props.onOpenChange} placement="center">
            <ModalContent>
            {(onClose) => {
               return (
                <>
                    <ModalHeader>Edit Your Response</ModalHeader>
                    <ModalBody>
                        <Textarea
                            placeholder="Response"
                            className="w-full"
                            onChange={(e) => settext(e.target.value)}
                            value={ mytext }
                        />
                    </ModalBody>
                    <ModalFooter>
                        <Button color="primary" onPress={() => handleEdit(onClose)}> Ok </Button>
                        <Button color="danger" variant="bordered" onPress={() => onClose() }> Cancel </Button>
                    </ModalFooter>
                </>
            );
            }}
        </ModalContent>
    </Modal>
    )
}

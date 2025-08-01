import { Modal, ModalContent, ModalHeader, ModalBody, Textarea, ModalFooter, Button, Input } from "@nextui-org/react";
import { useEffect, useState } from "react";
import { ICustomItems, LSSTorageName } from "../../CustomCallFlow";

interface Props {
    isOpen       :boolean;
    onOpenChange :() => void;
    data         :ICustomItems[]
    setData      :any
    openFor      : 'add' | 'edit' | string;
    index        :number;   //index of the custom account
    spielIndex   :number;   //index of the spiel to be edited in the custom account
}

export default function ProcessEditorModal(props :Props) {
    const [processname, setprocessname] = useState('');
    const [text, settext]   = useState('');
    const [notes, setNotes] = useState('');

    useEffect(() => {
        if(props.openFor == 'edit') {
            setprocessname( props.data[props.index].spiels[props.spielIndex].processname );
            settext( props.data[props.index].spiels[props.spielIndex].spielText );
            setNotes( props.data[props.index].spiels[props.spielIndex].speilNotes );
            return;
        }

        setprocessname('');
        settext('');
    }, [props.isOpen])

    function handleOk( onClose :any) {
        if (props.openFor === 'add') {
            const copy = [ ...props.data ];
                  copy[props.index].spiels = [ ...copy[props.index].spiels, {
                    processname,
                    spielText: text,
                    speilNotes: notes
                  } ];
            props.setData(copy);
            updateData(copy);
        } else if (props.openFor === 'edit') {
            const copy = [ ...props.data ];
            copy[props.index].spiels[props.spielIndex].processname = processname;
            copy[props.index].spiels[props.spielIndex].spielText   = text;
            copy[props.index].spiels[props.spielIndex].speilNotes  = notes;
            props.setData(copy);
            updateData(copy);
        }
        onClose();
    }

    function updateData( copy :ICustomItems[]) {
        localStorage.setItem(LSSTorageName, JSON.stringify(copy));
    }

    return (
        <Modal isOpen={props.isOpen} onOpenChange={props.onOpenChange} placement="center">
            <ModalContent>
            {(onClose) => {
               return (
                <>
                    <ModalHeader> { props.openFor == 'edit' ? 'Edit Process and Spiel' : 'Add New Call Process'}</ModalHeader>
                    <ModalBody>
                        <Input
                            placeholder="Process Name (ex: Opening Spiel)"
                            className="w-full -py-2"
                            onChange={(e) => setprocessname(e.target.value)}
                            value={ processname }
                        />

                        <Textarea
                            placeholder="Speil For this Process (ex: Thank you for calling Super Credit)"
                            className="w-full -py-2"
                            onChange={(e) => settext(e.target.value)}
                            value={ text }
                        />

                        <p>Notes For this Speil</p>
                        <Textarea
                            placeholder="Notes"
                            className="w-full -py-2"
                            onChange={(e) => setNotes(e.target.value)}
                            value={ notes }
                        />
                    </ModalBody>
                    <ModalFooter>
                        <Button color="primary" onClick={() => handleOk(onClose)}> Ok </Button>
                        <Button color="danger" variant="light" onPress={() => onClose() }> Cancel </Button>
                    </ModalFooter>
                </>
            );
            }}
        </ModalContent>
    </Modal>
    )
}

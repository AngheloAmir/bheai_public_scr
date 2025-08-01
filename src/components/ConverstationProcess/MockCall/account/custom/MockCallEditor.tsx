import { Button, Card, CardBody, useDisclosure } from "@nextui-org/react";
import { ICustomItems, LSSTorageName } from "../CustomCallFlow";
import ProcessEditorModal              from "./MockCallEditor/ProcessEditorModal";
import React        from "react";
import SpeilView    from "./MockCallEditor/SpeilView";

interface Props {
    data    :ICustomItems[]
    setData :any
    index   :number
}

export default function MockCallEditor({data, setData, index} :Props) {
    const [openFor,    setOpenFor]    = React.useState('add');
    const [spielIndex, setSpielIndex] = React.useState(0);
    const {isOpen, onOpen, onOpenChange} = useDisclosure();

    function addNewProcess() {
        setSpielIndex(-1);
        setOpenFor('add');
        onOpen();
    }

    return (
        <div>
            <SpeilView
                data={data}
                index={index}
                onDelete={(sindex :number) => {
                    if( !confirm('Delete this call process?') ) return;

                    const copy = [ ...data ];
                    copy[index].spiels.splice(sindex, 1);
                    setData(copy);
                    localStorage.setItem(LSSTorageName, JSON.stringify(copy));
                }}
                onEdit={(sindex :number) => {
                    setSpielIndex(sindex);
                    setOpenFor('edit');
                    onOpen();
                }}
            />

            <Card className="w-8/12 mx-auto mt-5 animate-fadeIn">
                <CardBody>
                    <Button className="w-full h-8" color="secondary" onClick={addNewProcess}> Add Process</Button>
                </CardBody>
            </Card>

            <ProcessEditorModal
                isOpen={isOpen}
                onOpenChange={onOpenChange}
                data={data}
                setData={setData}
                index={index}
                openFor={openFor}
                spielIndex={spielIndex}
            />
        </div>
    );
}

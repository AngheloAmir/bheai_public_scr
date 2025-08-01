import useConversationState        from "@/src/appcontext/conversation";
import { Button, Card, CardBody, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, useDisclosure }  from "@nextui-org/react";
import { useEffect}     from "react";
import useMockCallState from "../context";

export default function ConverstationBox() {
    const {isOpen, onOpen, onOpenChange} = useDisclosure();
    const { conversationHistory } = useConversationState();
    const callsummary             = useMockCallState.use.callsummary();

    useEffect(() => {
        const d = document.getElementById('conversationContainer');
        d?.scrollTo(0, d.scrollHeight);
    }, [conversationHistory.length])

    return (
        <>
        <div className="w-11/12 mx-auto mt-5 mb-5 pb-5">
            { callsummary.length > 1 &&
                <Card className="w-full mx-auto mb-5">
                    <CardBody className="-mt-2">
                        <h1 className="text-center" style={{color: '#0070f3'}}> Summary </h1>
                        <p> { callsummary } </p>
                    </CardBody>
                </Card>
            }

        <Button color="danger" className="h-8" 
            onClick={() => {
                onOpen();
                setTimeout(() => {
                    const d = document.getElementById('conversationContainer');
                    d?.scrollTo(0, d.scrollHeight);
                }, 10)
            }}>
            Show Conversation
            </Button>
        </div>

        <Modal isOpen={isOpen} onOpenChange={onOpenChange} placement="center" className="w-11/12">
            <ModalContent>
                {(onClose) => {
                    return (
                        <>
                            <ModalHeader>Conversation History</ModalHeader>
                            <div id="conversationContainer" style={{ height: '380px', overflow: 'scroll'}}>
                                <ModalBody  className="mt-2">
                                {
                                    conversationHistory.map((message, index) => {
                                        if(message.role == 'assistant') return (
                                            <Card key={index} className="w-full">
                                                <CardBody className="-mt-2 -mb-2">
                                                    <p>
                                                        {message.content}
                                                    </p>
                                                </CardBody>
                                            </Card>
                                        )
                                        else if(message.role == 'user') return (
                                            <Card key={index} className="w-full" style={{ backgroundColor: '#0070f3' }}>
                                                <CardBody className="-mt-2 -mb-2">
                                                    <p>
                                                        {message.content}
                                                    </p>
                                                </CardBody>
                                            </Card>
                                        )
                                    })
                                }
                                </ModalBody>
                            </div>
                            <ModalFooter>
                                <Button color="primary" onPress={() => onClose()}> Ok </Button>
                            </ModalFooter>
                        </>
                    );
                }}
            </ModalContent>
        </Modal>
        </>
    )
}

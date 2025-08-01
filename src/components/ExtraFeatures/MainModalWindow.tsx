import useExtraFeature from "@/src/appcontext/extrafeatures";
import { Modal, ModalContent, ModalBody, Button } from "@nextui-org/react"
import { MessageCircle, Brain, NotebookPen, Lightbulb } from "lucide-react"

export default function MainModalWindow({isOpen, onOpenChange} :any) {
    const setWhatFeatureToShow = useExtraFeature.use.setWhatFeatureToShow();


    // const [tip, setTip] = useState('');
    // async function LoadTipOfTheDay() {
    //     onOpen();
    //     if(tip == '') {
    //         const response :AIRespondResult = 
    //         await AI_Do(
    //             'chat_completion',
    //             'default',
    //             [],
    //             'api/bheai/others',
    //             {
    //                 othersrequest: 'TipOfTheDay',
    //                 invitationname: inivitationCode.name,
    //                 invitationkey:  inivitationCode.key
    //             } as BODY_OTHERS,
    //         );
    //         if(!response.error) {
    //             try {
    //                 setTip( response.result.trim() );
    //             }
    //             catch(err) {
    //             }
    //         }
    //     }
    // }

    return (
        <Modal isOpen={isOpen} onOpenChange={onOpenChange} placement="center" closeButton={<div></div>}>
        <ModalContent className="">
            {(onClose) => {
                return (
                <>
                    <ModalBody className="flex flex-row">
                        <img
                            className="object-contain"
                            width="40%"
                            src="/bheai.png"
                        />

                        <div className="flex-1 flex-end" style={{ width: '60%'}}>
                            <div>
                                <h1 className="text-yellow-500">
                                    More Features and Assistance. Lets improve ourselves!
                                </h1>
                            </div>

                            <Button className="w-full mt-5 flex-row " color="primary" onClick={() => {
                                setWhatFeatureToShow('chatai');
                                onClose();
                            }}>
                                <MessageCircle className="w-6/12" />
                                <p className="w-6/12">Ask Question</p> 
                            </Button>

                            {/*
                            <Button className="w-full mt-5 flex-row" color="warning" onClick={() => {
                                setWhatFeatureToShow('versattips');
                                onClose();
                            }}>
                                <Lightbulb className="w-6/12"/>
                                <p className="w-6/12">Versat© Tips</p> 
                            </Button>
                            */}

                            <Button className="w-full mt-5 flex-row" color="success" onClick={() => {
                                setWhatFeatureToShow('meditation');
                                onClose();
                            }}>
                                <Brain className="w-6/12" />
                                <p className="w-6/12">Meditation</p> 
                            </Button>

                            <Button className="w-full mt-5" color="danger" onClick={() => {
                                setWhatFeatureToShow('notes');
                                onClose();
                            }}> 
                                <NotebookPen className="w-6/12" />
                                <p className="w-6/12">My Notes</p> 
                            </Button>

                            <div className="w-full mt-5">
                                <Button style={{ width: '30%', marginLeft: '65%'}} variant="light" onClick={() => {
                                    setWhatFeatureToShow('none');
                                    onClose();
                                }}>
                                    Close
                                </Button>
                            </div>
                        </div>
                    </ModalBody>
                </>
            )}}
        </ModalContent>
    </Modal>
    )
}
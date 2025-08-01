import { useEffect, useRef, useState } from "react";
import StateSVG from "../Data/StateSVG";
import { Button, Card, CardFooter, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, useDisclosure } from "@nextui-org/react";
import STATEABBR    from "../Data/stateabbr";
import { isSame }   from "@/src/appcontext/conversation";
import useTTSState  from "@/src/appcontext/ttsspeaker";
import useProgressState from "@/src/appcontext/dailyprogression";

export default function LearnGeo() {
    const { speak } = useTTSState();
    const {isOpen, onOpen, onOpenChange} = useDisclosure();
    const [statename, setStatename]      = useState(" ..click a state");
    const [isCorrect, setIsCorrect]      = useState(false);
    const [userAnswer, setUserAnswer]    = useState("");
    const [isOnQuestionS, setIsOnQuestion] = useState(false);

    const questionAnswer = useRef("");
    const isOnQuestion   = useRef(false);

    const learning        = useProgressState.use.learning();
    const setLearning     = useProgressState.use.setLearning();
    const saveProgression = useProgressState.use.saveProgression();
    const learningRef     = useRef(learning);
    useEffect(() => {
        learningRef.current = learning;
    }, [learning]);

    function startTestLocation() {
        const randomValue = parseInt( `${Math.random() * STATEABBR.length}`, 10 ); 
        setStatename('Find and click: ' + STATEABBR[randomValue].state + '?');
        questionAnswer.current = STATEABBR[randomValue].state;
        isOnQuestion.current = true;
        setIsOnQuestion(true);
    }

    return (
        <div>
            <h1 className="ml-5">{statename}</h1>
            <StateSVG
                onClickState={(ClickStateName) => {
                    if(isOnQuestion.current) {
                        if( isSame(ClickStateName, questionAnswer.current ) ) {
                            setIsCorrect(true);
                            setLearning({...learningRef.current, usgeo: learningRef.current.usgeo + 1});
                            saveProgression();
                        }
                        else 
                            setIsCorrect(false);
                        setUserAnswer(ClickStateName);
                        onOpen();
                    }

                    speak(ClickStateName);
                    setStatename(ClickStateName);
                    isOnQuestion.current = false;
                }}
                showStateAbbreviation={ !isOnQuestionS }
            />

            <Card className='mt-5 w-11/12 mx-auto'>
                <CardFooter>
                    <Button className="w-full" color="primary" onClick={startTestLocation} isDisabled={isOnQuestionS}>
                        Test US location
                    </Button>
                </CardFooter>
            </Card>

        <Modal isOpen={isOpen} onOpenChange={onOpenChange} placement="center">
                <ModalContent>
                {(onClose) => {
                        return (
                        <>
                            <ModalHeader></ModalHeader>
                            <ModalBody>
                                { isCorrect ?
                                    <span className='text-green-500 font-bold text-xl'>Correct!</span>
                                    :
                                    <div>
                                        <span className='text-red-500 font-bold text-xl'>   Incorrect! <br /> 
                                            You picked {userAnswer}, it should be
                                            <br />
                                        </span> 
                                        <span className='text-yellow-500 font-bold text-xl'>{ questionAnswer.current }</span> 
                                    </div>
                                }
                            </ModalBody>
                            <ModalFooter>
                                <Button color="primary" className="mr-3" onPress={() => {
                                    setIsOnQuestion(true);
                                    startTestLocation();
                                    onClose();
                                }}> 
                                    New Question
                                </Button>

                                <Button color="danger" variant="flat" onPress={() => {
                                    setIsOnQuestion(false);
                                    onClose();
                                    }}> 
                                    close
                                </Button>
                            </ModalFooter>
                        </>
                    );
                }}
                </ModalContent>
            </Modal>

        </div>
    )
}

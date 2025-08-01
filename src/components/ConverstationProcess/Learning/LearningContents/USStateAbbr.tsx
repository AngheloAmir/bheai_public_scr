import { CardFooter, Button, Card, CardHeader, CardBody, Input, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, useDisclosure } from '@nextui-org/react';
import STATEABBR from '../Data/stateabbr';
import useTTSState  from '@/src/appcontext/ttsspeaker';
import { useState } from 'react';
import { isSame }   from '@/src/appcontext/conversation';
import useProgressState from '@/src/appcontext/dailyprogression';

export default function USStateAbbr() {
    const {isOpen, onOpen, onOpenChange} = useDisclosure();
    const [active, setActive] = useState(-1);
    const { SpeakASentence }  = useTTSState();

    const [showQuestion, setShowQuestion] = useState(false);
    const [question, setQuestion] = useState('');
    const [questionAnswer, setQuestionAnswer] = useState('');
    const [answer, setAnswer]     = useState('');
    const [isCorrect, setIsCorrect] = useState(false);
    const [isQuestionForAbbr, setIsQuestionForAbbr] = useState(false);

    const learning        = useProgressState.use.learning();
    const setLearning     = useProgressState.use.setLearning();
    const saveProgression = useProgressState.use.saveProgression();

    function SpeakTheStateName(state: string, i: number) {
        SpeakASentence(state);
        setActive(i)
    }

    function StartQuestionAbbr() {
        const randomValue = parseInt( `${Math.random() * STATEABBR.length}`, 10 ); 
        setQuestion('What is the Abbreviation for ' + STATEABBR[randomValue].state + '?');
        setQuestionAnswer(STATEABBR[randomValue].abbr);
        setShowQuestion(true);
        setIsQuestionForAbbr(true);
        setAnswer('');
    }

    function StartQuestionStateName() {
        const randomValue = parseInt( `${Math.random() * STATEABBR.length}`, 10 ); 
        setQuestion('What the state name for ' + STATEABBR[randomValue].abbr + '?');
        setQuestionAnswer(STATEABBR[randomValue].state);
        setShowQuestion(true);
        setIsQuestionForAbbr(false);
        setAnswer('');
    }

    function CheckAnswer() {
        if( isSame(answer, questionAnswer) ) {
            setIsCorrect(true);
            setLearning({...learning, usabbr: learning.usabbr + 1});
            saveProgression();
        } 
        else
            setIsCorrect(false);
        onOpen();
    }

    function newQuestion() {
        if(isQuestionForAbbr) 
            StartQuestionAbbr();
        else
            StartQuestionStateName();
    }

    function closeQuestions() {
        setQuestion('');
        setShowQuestion(false);
    }

    let height = 'calc(99vh - 64px - 64px - 50px - 40px)';
    return (
        <div className='mt-5'>
            { !showQuestion ? 
                <>
                    <div style={{ height, overflow: 'scroll'}}>
                    { STATEABBR.map((item, index) => {
                        return (
                            <div 
                                key={index}
                                className={`flex flex-row justify-between px-8 py-1 ${ index % 2 === 0  ? 'darkervariant' : ''}`}>
                                <span className={`${active === index ? 'text-yellow-500 font-bold' : ''}`} onClick={() => SpeakTheStateName(item.state, index)}> {item.state } </span>
                                <span className={`${active === index ? 'text-yellow-500 font-bold' : ''}`}> {item.abbr } </span>
                            </div>
                        )
                    })}    
                </div>
                <Card className='mt-5 w-11/12 mx-auto'>
                    <CardFooter>
                        <Button className="w-full" color="primary" onClick={StartQuestionAbbr}>
                            Test Abbreviations
                        </Button>
                        <div className="w-1/12"></div>

                        <Button className="w-full" color="primary" onClick={StartQuestionStateName}>
                            Test State Name
                        </Button>
                    </CardFooter>
                </Card>
                </>
            :

            <Card className='w-11/12 mx-auto'>
                <CardHeader>
                    <p>{question}</p>
                </CardHeader>

                <CardBody>
                    <Input
                        value={answer}
                        onChange={(e) => setAnswer(e.target.value)}
                    />
                    <Button className="w-full mt-5" color="primary" onClick={CheckAnswer}>Submit</Button>
                </CardBody>
            </Card>
            }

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
                                    <span className='text-red-500 font-bold text-xl'>Incorrect, it should be: {questionAnswer}</span>
                                }
                            </ModalBody>
                            <ModalFooter>
                                <Button color="primary" onPress={() => {
                                    onClose(); newQuestion();}}> 
                                    New Question 
                                </Button>
                                <Button color="danger" variant="light" onPress={() => {
                                    onClose();
                                    closeQuestions();
                                }}> Close </Button>
                            </ModalFooter>
                        </>
                    );
                }}
                </ModalContent>
            </Modal>
        </div>
    )
}

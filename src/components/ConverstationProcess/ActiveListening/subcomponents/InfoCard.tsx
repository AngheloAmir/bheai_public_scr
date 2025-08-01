import { useEffect, useRef } from "react";
import useConversationState  from "@/src/appcontext/conversation";
import useTTSState           from "@/src/appcontext/ttsspeaker";
import { Badge, Button, Card, CardFooter, CardHeader, Chip } from "@nextui-org/react";

interface Props {
    children?       :React.ReactNode;
    isGenerating    :boolean;
    setGenerating   :(isGenerating :boolean) => void;
    storyFunction   :() => Promise<string>;
    storyQuestion   :(story :string) => Promise<string>;

    splitWordsWhenRead: boolean;
}

export default function InfoCard( props :Props ) {
    const { speakDelayed } = useTTSState();
    const timerBeforeNewAIRequest    = useConversationState.use.timerBeforeNewAIRequest();
    const activeListeningStory       = useConversationState.use.activeListeningStory();
    const activeListeningQuestion    = useConversationState.use.activeListeningQuestion();
    const isTTSTalking               = useConversationState.use.isTTSTalking();
    const setTTSTalking              = useConversationState.use.setTTSTalking();
    const setActiveListeningStory    = useConversationState.use.setActiveListeningStory();
    const setActiveListeningQuestion = useConversationState.use.setActiveListeningQuestion();
    const setTextToSend              = useConversationState.use.setTextToSend();

    const storyRef = useRef(activeListeningStory);
    useEffect(() => {
        storyRef.current = activeListeningStory;
    }, [activeListeningStory]);
    

    const arrayOfWords = useRef<string[]>([]);
    const count        = useRef(0);
    function loopToEachWord() {
        if(count.current < arrayOfWords.current.length) {
            if(arrayOfWords.current[count.current].length <= 1) {
                count.current++;
                loopToEachWord();
            }
                
            speakDelayed(arrayOfWords.current[count.current], 
                500, 
                () => setTTSTalking( true ),
                () => {
                    count.current++;
                    loopToEachWord();
                }
            );
        }
        else {
            props.setGenerating( false );
            setTTSTalking( false );

            const generateAQuestion = async () => {
                const question = await props.storyQuestion( storyRef.current );
                setActiveListeningQuestion(  question );
                speakDelayed('Question: ' + question, 1000);
            }
            generateAQuestion();
        }
    }

    async function GenerateStory() {
        props.setGenerating(true);
        setTextToSend('');

        const storyGenerated = await props.storyFunction();
        if( storyGenerated != 'error') {
            setActiveListeningStory(storyGenerated);
            storyRef.current = storyGenerated;

            if(props.splitWordsWhenRead) {
                arrayOfWords.current = storyGenerated.split('.');
                count.current        = 0;
                loopToEachWord();
            }

            else {
                speakDelayed(storyGenerated, 1000, () => setTTSTalking( true ),
                    () => {
                        props.setGenerating( false );
                        setTTSTalking( false );

                        const generateAQuestion = async () => {
                            const question = await props.storyQuestion( storyRef.current );
                            setActiveListeningQuestion(  question );
                            speakDelayed('Question: ' + question, 1000);
                        }
                        generateAQuestion();
                    }
                ); 
            }
        }

    //an error, cannot generate story
        else {
            alert('Error occurred. Please try again.');
        }
    }

    function WhatTextToDisplay() {
        if(activeListeningStory.length <= 1 && !props.isGenerating)
            return (
                <div className="mt-1">
                    Please <span style={{color: 'red'}}>listen carefully </span> to the story attentively as it will not be repeated.
                    The story holds crucial details that wont be reiterated,
                    so your full attention is essential.
                    <br />
                    <br />
                    Press 
                    <Chip color="primary" className="inline mx-2"> Start </Chip>
                    to generate an AI random story and the AI will speak.
                </div>
            );

        else if( (props.isGenerating || isTTSTalking) && activeListeningStory.length > 1)
            return (
                <>
                    <p className="mt-1">
                        Please <span style={{color: 'red'}}>listen carefully </span> to the story attentively as it will not be repeated.
                        The story holds crucial details that wont be reiterated,
                        so your full attention is essential.
                    </p>
                    { props.children && props.children }
                </>
                
            );

        else if(activeListeningStory.length > 1)
            return (
                <p className="mt-1"> 
                    <b style={{color: '#0070f3'}}>Question: </b>
                    <br />
                    { activeListeningQuestion.length > 1 ?  activeListeningQuestion : '...loading...'}
                </p>
            )

        else
            return <p className="mt-1 text-center"> Loading Please wait... </p>
    }

    function WhatButtonToDisplay() {
        if(activeListeningStory.length <= 1 && !props.isGenerating)
            return (
                <Button className="w-8/12 mx-auto mb-5" color="primary" onClick={GenerateStory} isDisabled={timerBeforeNewAIRequest > 0 }>
                    { timerBeforeNewAIRequest > 0 ?
                        <Badge content={timerBeforeNewAIRequest} color="danger">
                            <p> Start </p>
                        </Badge>
                        :
                        <p> Start </p>
                    } 
                </Button>
            )

        else if( (props.isGenerating || isTTSTalking) && activeListeningStory.length > 1)
            return <></>;

        else
            <></>
    }

    return (
        <Card className="w-11/12 mx-auto mt-3">
            <CardHeader className="flex-col items-start w-full">
                { WhatTextToDisplay() }
            </CardHeader>
            <CardFooter style={{ marginBottom: '-10px'}}>
                { WhatButtonToDisplay() }
            </CardFooter>
        </Card>
    )
}

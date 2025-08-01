import useConversationState, { markIncorrectWords } from "@/src/appcontext/conversation";
import useTTSState from "@/src/appcontext/ttsspeaker";
import { CardFooter, Button, Card, Badge } from "@nextui-org/react";
import { StopCircle, Volume, RefreshCcw, PenLine, BookCheck } from "lucide-react";
import SpeechRecognition    from "@/lib/SpeechRecognition";
import { useRef, useState }           from "react";
import { AcceptedTypeOfSentence } from "@/src/app/api/bheai/mimic/route";

interface Props {
    createdText    :string;
    diffculty      :AcceptedTypeOfSentence;
    setcreatedText :Function;
    onOpen         :any;
    setChangePhonetics :Function;
    setPhonetics: (phonetics: string) => void;
    getCompletionMimic: (whatPromptToUse :AcceptedTypeOfSentence) => Promise<any>;
}

export interface AIResponseResult {
    sentence  :string;
    paragraph :string;
    phonetic  :string;
    data      :any;
}

export default function ReadingActionButtons({createdText, diffculty, setcreatedText, onOpen, setChangePhonetics, setPhonetics, getCompletionMimic} :Props) {
    const { SpeakASentence } = useTTSState();
    const wordsInAISentences      = useConversationState.use.wordsInAISentences();
    const setWordsInAISentences   = useConversationState.use.setWordsInAISentences();

    const setIsUsingFavoriteSentence = useConversationState.use.setIsUsingFavoriteSentence();
    const isTTSTalking  = useConversationState.use.isTTSTalking();
    const setTTSTalking = useConversationState.use.setTTSTalking();
    const isRecording   = useConversationState.use.isRecording();

    const setIsRecording  = useConversationState.use.setIsRecording();
    const setTextToSend   = useConversationState.use.setTextToSend();
    const setWordBorderAt = useConversationState.use.setWordBorderAt();
    const setHasPronouceError = useConversationState.use.setHasPronouceError();

    const timerBeforeNewAIRequest    = useConversationState.use.timerBeforeNewAIRequest();
    const setTimerBeforeNewAIRequest = useConversationState.use.setTimerBeforeNewAIRequest();

    const [timerstate, setTimer] = useState(0);
    const timeValue  = useRef<number>(3000)
    const timerid    = useRef<any>();
    
    async function TalkToAIGenParagraph( whatPromptToUse :AcceptedTypeOfSentence ) {
        const text = await getCompletionMimic(whatPromptToUse) as AIResponseResult;
        if( text.sentence )
            setcreatedText( text.sentence );
        if( text.paragraph )
            setcreatedText( text.paragraph );
        setPhonetics( text.phonetic );
        setChangePhonetics( true );
        setTimerBeforeNewAIRequest( text.data.waitbefore );
    }

    async function GenerateText() {
        setcreatedText('...loading...');
        setPhonetics('...');
        setTextToSend('');
        setIsUsingFavoriteSentence(false);
        setChangePhonetics(true);
        await TalkToAIGenParagraph(diffculty);
    }

    function ListentoWords() {
        setTextToSend('');
        setWordBorderAt(-1);

    //SET THE PREPARATION TIME
        timeValue.current = 1000;
        let result :any   = timeValue.current / 1000;
            result        = result.toFixed(1); 
            setTimer( result );

        timerid.current = setInterval(() => {
            timeValue.current -= 100;
            let result :any    = timeValue.current / 1000;
            result             = result.toFixed(1); 
            setTimer( result );

            if(timeValue.current < 0) {
                clearInterval(timerid.current);
                SpeakASentence(createdText,
                    () => {
                        setTTSTalking( true );
                    },
                    () => {
                        setTTSTalking( false );
                    }
                );
            }
        }, 100);        
    }

    function StopSpeaking() {
        window.tts.shutUp();
        setTTSTalking( false );
    }

    const transRef = useRef('');
    function SpeakAndCompareResponse() {
        setTextToSend('speak now!');
        setWordBorderAt(-1);

        SpeechRecognition(
            () => {
                setIsRecording(true);
                setHasPronouceError(true);
                transRef.current = ' ';
            },
            () => {
                setIsRecording(false);
                setTextToSend( transRef.current );
                const markedSentence = markIncorrectWords( wordsInAISentences, transRef.current );
                setWordsInAISentences( markedSentence );

                //test
                // const wrongWords = "I enjoy practicing English by fucking books and watching movies in English";
                // setTextToSend( wrongWords );
                // const markedSentence = markIncorrectWords( wordsInAISentences, wrongWords );
                // setWordsInAISentences( markedSentence );

            //check if pronounce error
                let haserror = false;
                for(let i = 0; i < markedSentence.length; i++) {
                    if( markedSentence[i].border == 'wrong' ) haserror = true;
                }
                setHasPronouceError(haserror);

            },
            (transcript :string) => {
                if( transcript.length <= 1 )
                    transRef.current = 'speak now!';
                else
                    transRef.current = transcript;
                setTextToSend( transRef.current );
            },
            (info :string) => {
                console.log( info );
            }
        );
    }

    return (
        <Card className="w-11/12 mx-auto mt-3">
            <CardFooter>
                { isTTSTalking ?
                    <Button className="w-full h-8" color="danger" onClick={StopSpeaking} isDisabled={isRecording}>
                        <StopCircle /> Stop
                    </Button>
                    :
                    <Button className="w-full h-9" color="primary" onClick={ListentoWords} isDisabled={isRecording || timerstate > 0 }>
                        <Volume /> 

                        { timerstate > 0 ?
                            <Badge content={ 'Ready in ' + timerstate } color="danger">
                                <p> Listen </p>
                            </Badge>
                            :
                            <p> Listen</p>
                        } 
                    </Button>
                }

                <div className="w-1/12"></div>
                <Button  className="w-full h-9" color="secondary" onClick={GenerateText} 
                        isDisabled={
                            isRecording || isTTSTalking || timerBeforeNewAIRequest > 0 || createdText == '...loading...'}
                    >
                    <RefreshCcw /> 
                    { timerBeforeNewAIRequest > 0 ?
                        <Badge content={timerBeforeNewAIRequest} color="danger">
                            <p> New Sentences </p>
                        </Badge>
                        :
                        <p> New Sentences </p>
                    } 
                </Button>
              
            </CardFooter>

            <CardFooter className="-mt-2">
                <Button className="w-full h-9" color="primary" onClick={() => onOpen()} isDisabled={isRecording || isTTSTalking}>
                    <PenLine /> Edit Paragraph
                </Button>

                <div className="w-1/12"></div>

                <Button className="w-full h-9" color="success" onClick={SpeakAndCompareResponse} isDisabled={isRecording || isTTSTalking}>
                    <BookCheck /> Do Test
                </Button>

            </CardFooter>
        </Card>
        
    )
}

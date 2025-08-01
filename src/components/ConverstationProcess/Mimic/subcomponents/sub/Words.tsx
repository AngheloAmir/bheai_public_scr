import { playRecording, stopRecording } from "@/lib/Recording";
import useConversationState, { WordDetails } from "@/src/appcontext/conversation";
import useTTSState from "@/src/appcontext/ttsspeaker";
import { Button }  from "@nextui-org/react";
import { useEffect, useRef, useState } from "react";

/**
 * The displayed words /sentences in the screen
 */
export default function Words({createdText} :{createdText :string}) {
    const textToSend    = useConversationState.use.textToSend();
    const isTTSTalking  = useConversationState.use.isTTSTalking();
    const setTTSTalking = useConversationState.use.setTTSTalking();
    const isRecording   = useConversationState.use.isRecording();
    const hasPronouceError = useConversationState.use.hasPronouceError();

    const wordsInAISentences    = useConversationState.use.wordsInAISentences();
    const setWordsInAISentences = useConversationState.use.setWordsInAISentences();
    const setWordBorderAt       = useConversationState.use.setWordBorderAt();
    const setTextToSend  = useConversationState.use.setTextToSend();
    const setIsRecording = useConversationState.use.setIsRecording();

    const { SpeakAWord }                     = useTTSState(); 
    const [startedSpeakingwithAI, setStated] = useState(false);
    const [indexSelectedWord, setIndex]      = useState(-1);
    const [loaded, setloaded]                = useState(false);

    const indexSelectedWordRef = useRef(indexSelectedWord);
    const isTTSTalkingRef      = useRef(isTTSTalking);
    const wordsRef             = useRef(wordsInAISentences);
    useEffect(() => {
        indexSelectedWordRef.current = indexSelectedWord;
        isTTSTalkingRef.current      = isTTSTalking;
        wordsRef.current             = wordsInAISentences;
    }, [indexSelectedWord, isTTSTalking, wordsInAISentences]);

    useEffect(() => {
        setloaded(true);
    }, []);

    useEffect(() => {
        if(!loaded) return;
        if(startedSpeakingwithAI)
            setStated( isTTSTalking);
    }, [startedSpeakingwithAI]);

    useEffect(() => {
        try {
            const temp             = createdText.slice(0, createdText.length).split(' ');
            const w :WordDetails[] = [];
            temp.map( (word) => w.push( { word, border: 'none' } ) );
    
            setWordsInAISentences( w );
            setIndex(-1);
        }
        catch(err) {
            
        }
    }, [createdText]);

    function pronouceWord( word :string, index :number) {
        if(!loaded) return;
        if(isTTSTalkingRef.current )
            return;
        
        SpeakAWord(word);
        setTTSTalking(false);
        setIndex(index);
        setWordBorderAt( index );
    }

    const readWordSlowlyEventStart = useConversationState.use.readWordSlowlyEventStart();
    const readWordSlowlyEventEnd   = useConversationState.use.readWordSlowlyEventEnd();
    const hadplayedRecordingWithAI = useRef(false);

    //this effect should be executed if the user want to record while the AI speaks
    useEffect(() => {
        if(!loaded) return;
        if(readWordSlowlyEventStart != 0 && readWordSlowlyEventStart != undefined) {
            hadplayedRecordingWithAI.current = true;
            setTimeout(() => {
                SpeakWithAI();
            }, 200); 
        }
    }, [readWordSlowlyEventStart]);

    useEffect(() => {
        if(!loaded) return;
        stopSpeakWithAI();
    }, [readWordSlowlyEventEnd]);

    function stopSpeakWithAI() {
        isTTSTalkingRef.current = false;
        setStated(false);
        setTTSTalking(false);
        setTimeout(() => {
            setIndex(-1);
            setWordBorderAt(-1);
            indexSelectedWordRef.current = -1;
        }, 100);
    }

    function SpeakAWordInALoop() {
        if( isTTSTalkingRef.current && indexSelectedWordRef.current > -1)
            SpeakAWord( wordsRef.current[indexSelectedWordRef.current].word,
                () => {},
                () => {
                    if(indexSelectedWordRef.current < wordsInAISentences.length - 1 && isTTSTalkingRef.current) {
                        indexSelectedWordRef.current++;
                        setIndex( indexSelectedWordRef.current );
                        setWordBorderAt( indexSelectedWordRef.current );
                        SpeakAWordInALoop();
                    }
                    else {
                        setStated(false);
                        setTTSTalking(false);
                        setWordBorderAt(-1);
                        setIndex(-1);

                        if(hadplayedRecordingWithAI.current) {
                            hadplayedRecordingWithAI.current = false;
                            stopRecording();
                            setIsRecording(false);
                            setTimeout(() => {
                                playRecording()
                            }, 1000);
                        }
                    }
            });
    }

    function SpeakWithAI() {
        setTextToSend( '' );
        setTTSTalking(true);
        setStated(true);
        setIndex(0);
        setWordBorderAt( 0 );
        indexSelectedWordRef.current = 0;
        wordsRef.current             = wordsInAISentences;
        isTTSTalkingRef.current      = true;

        setTimeout(() => {
            SpeakAWordInALoop();
        }, 400);
    }

    return (
        <div className="mt-2 w-11/12 mx-auto">
            { wordsInAISentences.map((word :WordDetails, index :number) => {
                switch(word.border) {
                    case 'highlighted':
                        return (
                            <span key={index} className="px-1 border rounded border-blue-800 text-blue-500 text-lg"
                                onClick={() => pronouceWord(word.word, index)}>
                                {' ' + word.word + ' '} 
                            </span>
                        )
                    
                    case 'wrong':
                        return (
                            <span key={index} className="px-1 border rounded border-red-800 text-red-300 text-lg" 
                                onClick={() => pronouceWord(word.word, index)}>
                                {' ' + word.word + ' '} 
                            </span>
                        )

                    default:
                        return (
                            <span key={index} className="px-1 border border-transparent text-lg" 
                                onClick={() => pronouceWord(word.word, index)}>
                                {' ' + word.word + ' '} 
                            </span>
                        )
                    }
            }) }

            { textToSend.length > 1 &&
                <div className="w-full mt-3 -mb-5 border rounded border-red-800 "> 
                    <p className="w-11/12 mx-auto"> 
                        { hasPronouceError ?
                            <b className="text-red-500 mr-1">Pronounced Words: </b>
                            :
                            <b className="text-green-500 mr-1">Great Pronouciation:</b> 
                        }
                        <br />
                        { textToSend } 
                    </p>
                </div>
            }

            <br />
            { !startedSpeakingwithAI || isRecording || (!isRecording && !isTTSTalking)?
                <Button className="w-auto h-6 mt-3 mb-1" color="warning" isDisabled={isTTSTalking || isRecording} onClick={SpeakWithAI}>
                    Speech Shadowing
                </Button>
                :
                <Button className="w-auto h-6 mt-3" color="danger" onClick={stopSpeakWithAI}>
                    Stop
                </Button>
            }
        </div>
    )
}

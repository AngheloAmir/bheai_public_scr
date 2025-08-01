import useConversationState from "@/src/appcontext/conversation";
import { Button, CardHeader } from "@nextui-org/react";
import { Star } from "lucide-react";
import { LocalStorageNameForFav, LocalStorageNameForFavPhonetics } from "./sub/Presents";
import { useEffect, useState } from "react";
import useTTSState    from "@/src/appcontext/ttsspeaker";
import Words          from "./sub/Words";

interface Props {
    createdText         :string;
    sentencePhonetics   :string;
    changePhonetics     :boolean; //use to prevent reading alound a newly generated sentence
}

export default function TextToRead({createdText, sentencePhonetics, changePhonetics} :Props) {
    const { SpeakASentence } = useTTSState(); 
    const [loaded, setloaded]        = useState(false);
    const isUsingFavoriteSentence    = useConversationState.use.isUsingFavoriteSentence();
    const setIsUsingFavoriteSentence = useConversationState.use.setIsUsingFavoriteSentence();
    const setTTSTalking              = useConversationState.use.setTTSTalking();
    const [showPhonetic, setShow]    = useState(true);

    //prevent activating the tts on initial load
    useEffect(() => {
        setloaded(true);
    }, []);

    useEffect(() => {
        if(!loaded || !changePhonetics) return;
        if(createdText != '...loading...') 
            SpeakASentence(createdText, 
                () => { setTTSTalking( true ) },
                () => { setTTSTalking( false ) }
            );
    }, [createdText]);

    function setFavoriteSentence() {
        const i = confirm('Save this paragraph as Favorite?');
        if(!i) return;
        window.localStorage.setItem(LocalStorageNameForFav,          createdText);
        window.localStorage.setItem(LocalStorageNameForFavPhonetics, sentencePhonetics);
        setIsUsingFavoriteSentence(true);
    }

    return (
        <CardHeader className="flex-col items-start w-full">
            <h1 className="w-full flex">
                { isUsingFavoriteSentence ? 
                    <Star className="mr-2" color="yellow" style={{ cursor: 'pointer'}} />
                    :
                    <Star className="mr-2" style={{ cursor: 'pointer'}} onClick={setFavoriteSentence} />
                }
                Read the Sentences
            </h1>

            <Words 
                createdText={createdText}
            />

            { showPhonetic ?
                <div className="w-full mt-3"> 
                    <Button className="w-auto h-4 mr-2" color="primary" onClick={() => setShow(!showPhonetic)}>
                            Hide
                    </Button>
                    <b style={{color: '#0070f3'}}>Phonetic Transcription </b>
                    <p className="w-11/12 mx-auto"> 
                        <i>{ sentencePhonetics} </i>
                    </p>
                </div>
                :
                <Button className="w-auto h-4 mr-2 ml-4 mt-2" color="primary" onClick={() => setShow(!showPhonetic)}>
                    Show
                </Button>
            }
        </CardHeader>
    )
}

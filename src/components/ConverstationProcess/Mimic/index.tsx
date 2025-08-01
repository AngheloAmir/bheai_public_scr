import { Card, useDisclosure}      from "@nextui-org/react";
import { useEffect, useRef, useState } from "react";
import InitialMessage from "./InitialMessage";
import Difficulty   from "./subcomponents/Diffculty";
import TextToRead   from "./subcomponents/TextToRead";
import Recording    from "./subcomponents/Recording";
import ReadingActionButtons, { AIResponseResult } from "./subcomponents/ReadingActionButtons";
import ModalEditor from "./subcomponents/ModalEditor";
import AI_Do                      from "@/src/app/ai";
import { AcceptedTypeOfSentence } from "@/src/app/api/bheai/mimic/route";
import useUserPrefState           from "@/src/appcontext/userpreferences";
import { AIRespondResult }        from "@/src/app/ai/type";
import useProgressState from "@/src/appcontext/dailyprogression";

export default function IntroductoryConversation() {
    const { inivitationCode } = useUserPrefState();
    const {isOpen, onOpen, onOpenChange} = useDisclosure();
    const [started, setstarted ]         = useState(false);
    const [createdText, setcreatedText ] = useState('I enjoy practicing English by reading books and watching movies in English');
    const [sentencePhonetics, setPhonetics]     = useState('aɪ ɛnˈdʒɔɪ ˈpræktɪsɪŋ ˈɪŋɡlɪʃ baɪ ˈriːdɪŋ bʊks ænd ˈwɑtʃɪŋ ˈmuːviz ɪn ˈɪŋɡlɪʃ.');
    const [diffculty, setdifficulty]            = useState<AcceptedTypeOfSentence>('practice');
    const [changePhonetics, setChangePhonetics] = useState(true);

    const addMimicProgress = useProgressState.use.addMimicProgress();
    const saveProgression  = useProgressState.use.saveProgression();
    const timerid          = useRef<any>(null);

    useEffect(() => {
        if(started) {
            timerid.current = setInterval(() => {
                addMimicProgress();
                saveProgression();
            }, 10000)
        }
        return () => {
            clearInterval(timerid.current);
        }
    }, [started])

    async function getCompletionMimic(whatPromptToUse :AcceptedTypeOfSentence) {
        const response :AIRespondResult = 
            await AI_Do(
                'chat_completion',
                'default',
                [],
                'api/bheai/mimic',
                { 
                    typeOfSentence: whatPromptToUse,
                    invitationname: inivitationCode.name,
                    invitationkey:  inivitationCode.key
                },
        );
        
        if( !response.error ) {
            try {
                const d = JSON.parse(response.result.trim()) as AIResponseResult;

                let wait = 25;
                try {
                    const i = JSON.parse(response.data) as any;
                    wait    = i.waitbefore;
                } catch(err) {
                }

                return {
                    sentence:  d.sentence  ?? '',
                    paragraph: d.paragraph ?? '',
                    phonetic:  d.phonetic  ?? '',
                    data:      { waitbefore: wait }
                }
            }
            catch(err) {
                return {
                    sentence:   response.result,
                    paragraph:  response.result,
                    phonetic:   'reason: ' + err,
                    data:      { waitbefore: 24 }
                }
            }
        }
            
        return {
            sentence:  response.error,
            paragraph: response.error,
            phonetic:  'There is a server error. Please try again later.',
            data:      { waitbefore: 24 }
        }
    }
    
    if(!started) 
        return <InitialMessage onstart={() => setstarted(true)} />;

    else
        return (
            <div>
                <Difficulty
                    setdifficulty={setdifficulty}
                    setcreatedText={setcreatedText}
                    setPhonetics={setPhonetics}
                    setChangePhonetics={setChangePhonetics}
                />
                <Card className="w-11/12 mx-auto mt-3">
                    <TextToRead
                        createdText={createdText}
                        sentencePhonetics={sentencePhonetics}
                        changePhonetics={changePhonetics}
                    />
                </Card> 

                <ReadingActionButtons
                    createdText={createdText}
                    diffculty={diffculty}
                    setcreatedText={setcreatedText}
                    onOpen={onOpen}
                    setChangePhonetics={setChangePhonetics}
                    setPhonetics={setPhonetics}
                    getCompletionMimic={getCompletionMimic}
                />
                
                <Recording />
                <div className="mt-4 h-[8px] w-full"> </div>

                <ModalEditor
                    isOpen={isOpen}
                    onOpenChange={onOpenChange}
                    createdText={createdText}
                    setcreatedText={setcreatedText}
                    setPhonetics={setPhonetics}
                    setChangePhonetics={setChangePhonetics}
                    sentencePhonetics={sentencePhonetics}
                />
            </div>
        );
}

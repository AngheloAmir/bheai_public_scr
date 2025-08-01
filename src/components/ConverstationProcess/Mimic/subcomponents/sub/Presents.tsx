import useConversationState from "@/src/appcontext/conversation";
import { Select, SelectItem } from "@nextui-org/react";
import { useState } from "react";

const intro = '' +
`Hello everyone, my name is [Name],
and I am thrilled to be here today. 
I come from [City],
and I'm excited to embark on this academic journey with all of you.
I look forward to getting to know each of you and contributing to our shared learning experience.
`;
const introPhonetics = '' +
`ˈhɛloʊ ˈɛvrɪˌwʌn, maɪ neɪm ɪz [Name],
ænd aɪ æm θrɪld tuː biː hɪr təˈdeɪ.
aɪ kʌm frʌm [City],
ænd aɪm ɪkˈsaɪtəd tuː ɪmˈbɑrk ɑn ðɪs ˌækəˈdɛmɪk ˈdʒɜrni wɪð ˈɔl əv ju.
aɪ lʊk ˈfɔrwərd tuː ˈɡɛtɪŋ tuː noʊ itʃ əv ju ænd kənˈtrɪbjutɪŋ tuː ˈaʊər ˈʃɛrd ˈlɜrnɪŋ ɪkˈspɪriəns.`

const openingSpiel = '' +
`Thank you for calling Super Speed Internet, I'm Superman. How may I assist you today?`;
const openingSpielPhonetics = '' +
`/θæŋk juː fɔːr ˈkɔːlɪŋ ˈsuːpər spiːd ˈɪntərnɛt, ˌaɪm ˈsuːpərmæn. haʊ meɪ aɪ əˈsɪst juː təˈdeɪ?/`;

const closingSpield = '' +
`Once again, my name is Superman. We truly value your business and appreciate you choosing Super Speed Internet.
Have a fantastic day ahead!
`;
const closingSpieldPhonetics = '' +
`wʌns əˈɡeɪn, maɪ neɪm ɪz ˈsupərˌmæn. wiː ˈtruːli ˈvæljuː jʊr ˈbɪznəs ænd əˈpriʃiˌeɪt juː ˈtʃuːzɪŋ ˈsupər spiːd ˈɪntərˌnɛt.
hæv ə ˈfænˈtæstɪk deɪ əˈhɛd!`

const empathyStatement = '' +
`I apologize for the inconvenience;
I understand how you must be feeling, and I would likely feel the same way if I were in your situation.
Please rest assured that I am committed to resolving your issue,
and I assure you that we will work diligently to do so.
`;
const empathyStatementPhonetics = '' +
`aɪ əˈpɑləˌdʒaɪz fɔr ðə ˌɪnkənˈviːniəns;
aɪ ˌəndərˈstænd haʊ juː mʌst biː ˈfiːlɪŋ, ænd aɪ wʊd ˈlaɪkli fiːl ðə sem weɪ ɪf aɪ wər ɪn jʊr ˌsɪtjʊˈeɪʃən.
pliːz rɛst əˈʃʊrd ðæt aɪ æm kəˈmɪtɪd tuː rɪˈzɑlvɪŋ jʊr ˈɪʃuː,
ænd aɪ əˈʃʊr juː ðæt wiː wɪl wərk ˈdɪlɪʤəntli tuː duː soʊ.`

export const LocalStorageNameForFav          = 'FavPreset';
export const LocalStorageNameForFavPhonetics = 'FavPresetPhonetics';

interface Props {
    setcreatedText:     (text :string) => void;
    setPhonetics: (phonetics: string) => void;
    setChangePhonetics: (changePhonetics: boolean) => void;
}

export default function Presets( {setcreatedText, setChangePhonetics, setPhonetics} : Props ) {
    const isRecording   = useConversationState.use.isRecording();
    const isTTSTalking  = useConversationState.use.isTTSTalking();
    const setTTSTalking = useConversationState.use.setTTSTalking();
    const setIsUsingFavoriteSentence = useConversationState.use.setIsUsingFavoriteSentence();
    const [selection, setselection] = useState("none");
    
    function handleSelectionChange(e: React.ChangeEvent<HTMLSelectElement>) {
        if(e.target.value.length <= 1) return;
        setselection(e.target.value);
        setIsUsingFavoriteSentence( false ); //is using a favorite (stored) sentence
        setChangePhonetics(false);           //prevent reset of phonetics and speaking it
        setTTSTalking( false );
        
        switch(e.target.value) {
            case 'intro':
                setcreatedText(intro);
                setPhonetics(introPhonetics);
                break;

            case 'opening':
                setcreatedText(openingSpiel);
                setPhonetics(openingSpielPhonetics);
                break;

            case 'closing':
                setcreatedText(closingSpield);
                setPhonetics(closingSpieldPhonetics);
                break;

            case 'empathy':
                setcreatedText(empathyStatement);
                setPhonetics(empathyStatementPhonetics);
                break;

            case 'fav':
                const i = window.localStorage.getItem(LocalStorageNameForFav);

                if(i != null) {
                    setcreatedText(i);
                    setIsUsingFavoriteSentence( true );
                    const p = window.localStorage.getItem(LocalStorageNameForFavPhonetics)
                    if(p) setPhonetics(p);
                    else  setPhonetics('?')
                }
                else {
                    setcreatedText('No Save Favorite Found');
                    setPhonetics('?');
                }
                break;

            default:
                setcreatedText('I enjoy practicing English by reading books and watching movies in English');
                setPhonetics('aɪ ɛnˈdʒɔɪ ˈpræktɪsɪŋ ˈɪŋɡlɪʃ baɪ ˈriːdɪŋ bʊks ænd ˈwɑtʃɪŋ ˈmuːviz ɪn ˈɪŋɡlɪʃ.');
                break;
        }
    }

    return (
        <Select
            label="Use Preset Paragraph"
            className="w-full mx-auto"
            variant="bordered"
            defaultSelectedKeys={[selection] as any}
            onChange={handleSelectionChange}
            isDisabled={isRecording || isTTSTalking}
        >
            <SelectItem key="none" value="none">
                Select a preset
            </SelectItem>

            <SelectItem key="fav" value="fav">
                My Favorite
            </SelectItem>

            <SelectItem key="intro" value="intro">
                Introduce Yourself
             
            </SelectItem>

            <SelectItem key="opening" value="opening">
                Opening Spiel
            </SelectItem>

            <SelectItem key="closing" value="closing">
                Closing Spiel
            </SelectItem>

            <SelectItem key="empathy" value="empathy">
                Empathy Statement
            </SelectItem>
        </Select>
    )
}

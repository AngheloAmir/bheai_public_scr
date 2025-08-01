import { Card, CardBody, Select, SelectItem } from "@nextui-org/react";
import Presets from "./sub/Presents";
import useConversationState from "@/src/appcontext/conversation";
import { AcceptedTypeOfSentence } from "@/src/app/api/bheai/mimic/route";

interface Props {
    setdifficulty :(difficulty: AcceptedTypeOfSentence) => void;
    setcreatedText: (text :string) => void;
    setPhonetics: (phonetics: string) => void;
    setChangePhonetics: (changePhonetics: boolean) => void;
}

export default function Difficulty( {setChangePhonetics, setdifficulty, setcreatedText, setPhonetics} : Props) {
    const isRecording   = useConversationState.use.isRecording();
    const isTTSTalking  = useConversationState.use.isTTSTalking();
    const setTTSTalking = useConversationState.use.setTTSTalking();

    const handleSelectionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setTTSTalking(false);
        setdifficulty( e.target.value as AcceptedTypeOfSentence );
    };

    return (
        <Card className="w-11/12 mx-auto mt-2">
            <CardBody className="flex-row">
                <Select
                    label="Difficulty"
                    className="w-full mx-auto"
                    variant="bordered"
                    defaultSelectedKeys={["practice"] as AcceptedTypeOfSentence[]}
                    onChange={handleSelectionChange}
                    isDisabled={isRecording || isTTSTalking}
                >
                    <SelectItem key="practice" value="practice">
                        Practice
                    </SelectItem>

                    <SelectItem key="toungeTwister" value="toungeTwister">
                        Tounge Twister
                    </SelectItem>
                </Select>

                <div className="w-1/12"></div>

                <Presets
                    setcreatedText={setcreatedText}
                    setChangePhonetics={setChangePhonetics}
                    setPhonetics={setPhonetics}
                />
            </CardBody>
        </Card>
    )
}

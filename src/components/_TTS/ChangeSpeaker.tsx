import useTTSState, { SPEAKERLANG } from "@/src/appcontext/ttsspeaker";
import { Select, SelectItem } from "@nextui-org/react";

export default function ChangeSpeaker() {
    const { speaker, setSpeaker } = useTTSState();
    
    function setTTS(e: React.ChangeEvent<HTMLSelectElement>) {
        if(e.target.value.length > 1)
            setSpeaker( e.target.value as SPEAKERLANG)
    }

    return (
        <Select
            label="Speaker"
            className="w-full mx-auto"
            variant="bordered"
            defaultSelectedKeys={[speaker] as any}
            onChange={setTTS}
        >
            <SelectItem key="en-US" value="en-US">
                US English
            </SelectItem>
            <SelectItem key="en-GB" value="en-GB">
                British English
            </SelectItem>
        </Select>
    );
}

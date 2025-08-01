import useTTSState, { TALKSPEED } from "@/src/appcontext/ttsspeaker";
import { Select, SelectItem } from "@nextui-org/react";

export default function ChangeSpeed() {
    const { speed, setSpeed } = useTTSState();

    function setSpeedTTS(e: React.ChangeEvent<HTMLSelectElement>) {
        if(e.target.value.length > 1)
            setSpeed( e.target.value as TALKSPEED)
    }

    return (
        <Select
            label="Talk Speed"
            className="w-full mx-auto"
            variant="bordered"
            defaultSelectedKeys={[speed] as any}
            onChange={ setSpeedTTS }
        >
            <SelectItem key="veryslow" value="veryslow">
                Very Slow
            </SelectItem>

            <SelectItem key="slow" value="slow">
                Slow
            </SelectItem>
            <SelectItem key="normal" value="normal">
                Normal
            </SelectItem>
            <SelectItem key="fast" value="fast">
                Fast
            </SelectItem>
            <SelectItem key="veryfast" value="veryfast">
                Very Fast
            </SelectItem>
        </Select>
    );
}

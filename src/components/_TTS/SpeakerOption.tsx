import { Card, CardHeader, CardBody} from "@nextui-org/react";
import ChangeSpeaker from "./ChangeSpeaker";
import ChangeSpeed   from "./ChangeSpeed";

export default function SpeakerOption() {
    return (
        <Card className="w-11/12 mx-auto mt-5">
            <CardHeader className="flex-col items-start w-full" style={{ marginBottom: '-16px'}}>
                <h1 className="w-full text-center">AI Speaker Options</h1>
            </CardHeader>

            <CardBody className="flex-row">
                <ChangeSpeaker />
                <div className="w-1/12"></div>
                <ChangeSpeed />
            </CardBody>
        </Card>
    )
}

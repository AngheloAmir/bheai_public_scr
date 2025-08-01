import { CardFooter, Button } from "@nextui-org/react";
import { Podcast, PenLineIcon, HelpingHand } from "lucide-react";

export default function RecordingButtons () {
    return (
        <div>
            <CardFooter>
                <Button className="w-full" color="danger">
                    <Podcast /> AI is Listening
                </Button>
            </CardFooter>

            <CardFooter>
                <Button className="w-full" color="primary" isDisabled={true}>
                    <PenLineIcon /> Edit
                </Button>
                <div className="w-1/12"></div>

                <Button className="w-full" color="primary" isDisabled={true}>
                    <HelpingHand /> Help
                </Button>
            </CardFooter>
        </div>
    );
}

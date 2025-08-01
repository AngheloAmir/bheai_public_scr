import SpeakerOption from "@/src/components/_TTS/SpeakerOption";
import { Card, CardHeader, CardBody, CardFooter, Button } from "@nextui-org/react";

interface Props {
    onStart: () => void
    title : string,
    description : string
}

export default function IntroMessageForLogical( props :Props) {
    return (
        <>
        <SpeakerOption />

        <Card className="w-11/12 mx-auto mt-3">
            <CardHeader>
                <h1> {props.title} </h1>
            </CardHeader>
            <CardBody>
                <p> 
                    { props.description} Once you press the Start the 
                    the practice will start. Provide your answer in the box.
                    <br />
                    <br />
                    <i>{'"This is not graded or evaluated, just practice." '}</i>
                </p>
            </CardBody>

            <CardFooter>
                <Button className="w-full" color="primary" onClick={props.onStart}> Start </Button>
            </CardFooter>
        </Card>

        </>
    )
}

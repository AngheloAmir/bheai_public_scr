import SpeakerOption from "@/src/components/_TTS/SpeakerOption";
import { Card, CardHeader, CardBody, CardFooter, Button } from "@nextui-org/react";

interface Props {
    onStart: () => void
    title : string,
    description : string
}

export default function IntroMessageAssesment( props :Props) {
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
                    the practice will start. Speak after clicking answer now button.
                    Any
                    <b className="text-red-500"> DEAD AIR </b>
                    will be considered as the final answer and will move to the next one.

                    The best tip is to 
                    <b className="text-green-500"> speak slowly and clearly. </b>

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

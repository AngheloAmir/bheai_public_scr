import { Card, CardHeader, Button, CardBody, Chip } from "@nextui-org/react";
import SpeakerOption from "../../_TTS/SpeakerOption";
import { MonitorPlay, Volume, PenLine, RefreshCcw, BookCheck } from "lucide-react";
import ChangeSpeaker from "../../_TTS/ChangeSpeaker";

export default function InitialMessage({onstart} :any) {
    return (
        <div>
            <Card className="w-11/12 mx-auto mt-5">
                <CardHeader className="flex-col items-start w-full" style={{ marginBottom: '-16px'}}>
                    <h1 className="w-full text-center">AI Speaker Options</h1>
                </CardHeader>
                <CardBody className="w-11/12 mx-auto">
                    <ChangeSpeaker />
                </CardBody>
            </Card>

            <Card className="w-11/12 mx-auto mt-5 animate-fadeIn">
             <CardHeader>
                <h1 className="w-full text-center"> Instruction </h1>
            </CardHeader>
            
            <CardBody className="-mt-3">
                <div>
                    Press the
                    <span className="px-1 border rounded border-blue-800 text-blue-500 text-lg ml-2 mr-2">
                        word
                    </span>
                    to hear the word pronounced by the AI.
                    <br />

                    Press
                    <Chip color="warning" className="inline mx-2">Speech Shadowing</Chip>
                    and speak along with it

                    <br />
                    <br />
                    Press
                    <Chip color="primary" className="inline mx-2">
                        <Volume className="inline" height={16}/>Listen 
                    </Chip>
                    to listen to the sentence/s.
                  
                    <br />
                    Press
                    <Chip color="primary" className="inline mx-2">
                        <PenLine className="inline" height={16}/>Edit Paragraph 
                    </Chip>
                    to modify the displayed paragraph. Do not affect the Phonetics.

                    <br />
                    Press
                    <Chip color="secondary" className="inline mx-2">
                        <RefreshCcw className="inline" height={16}/>New Sentences
                    </Chip>
                    to create a new {"AI-generated"}sentence.

                    <br />
                    Press
                    <Chip color="success" className="inline mx-2">
                        <BookCheck className="inline" height={16}/>Do Test
                    </Chip>
                    and start speaking, and see if you pronounce each word correctly.
                </div>
                
                <Button className="w-11/12 mx-auto mt-5 mb-5" color="primary" onClick={onstart}>
                    <MonitorPlay /> Start
                </Button>
            </CardBody>
        </Card> 

            {/* <Card className="w-11/12 mx-auto mt-4 mb-5 animate-fadeIn">
                <CardHeader className="flex-col items-start w-full">
                    <h1 className="w-full text-center">Notice</h1>
                    <p className="mt-2">Your <b style={{color: '#0070f3'}}>ENGLISH ACCENT</b> is very important! Remember, its not only about the ability to speak English; its about being understandable to native English speakers!</p>
                    <p className="mt-2"><b style={{color: '#ff0000'}}>Disclaimer: </b> The generated text and the <b style={{color: '#ff0000'}}>AI pronouciation </b> may not be accurate, but its still a good start for practicing!</p>
                </CardHeader>
                <CardBody>
                    <p><b style={{color: '#0070f3'}}>**Please allow Microphone access</b></p>
                </CardBody>
            </Card>  */}
        </div>
    );
}

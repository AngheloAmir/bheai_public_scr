import { Button, Card, CardBody, CardFooter } from "@nextui-org/react"
import { Speils }       from "../../CustomCallFlow"
import useTTSState      from "@/src/appcontext/ttsspeaker";
import { playRecording, startRecording, stopPlayback, stopRecording } from "@/lib/Recording";
import useConversationState from "@/src/appcontext/conversation";
import { useState } from "react";
import { Mic, PenBoxIcon, Trash2, Volume } from "lucide-react";

export default function SpeilView({data, index, onDelete, onEdit} :any) {
    const [currentSpeildex, setCurrentSpeilIndex] = useState(0);
    const [selectedSpeil,   setSelectedSpeil]     = useState(-1);

    const setTTSTalking  = useConversationState.use.setTTSTalking();
    const isRecording    = useConversationState.use.isRecording();
    const setIsRecording = useConversationState.use.setIsRecording();
    const { SpeakASentence } = useTTSState();

    function Listen(sindex :number) {
        SpeakASentence(data[index].spiels[sindex].spielText);
    }

    function StartRecordingUser(ssindex :number) {
        setCurrentSpeilIndex(ssindex);

        if(!isRecording) {
            startRecording(
                () => setIsRecording(true),
                () => StopRecording()
            );   
        }
    }

    function StopRecording() {
        stopRecording();
        stopPlayback();
        setIsRecording(false);
        setTTSTalking(false);
        setTimeout(() => {
            playRecording()
        }, 1000);
    }

    return (
        <div>
             { data[index].spiels.map((item :Speils, speilindex :number) => {
                return (
                <Card key={speilindex} className="w-11/12 mx-auto mt-2" isBlurred={isRecording && speilindex != currentSpeildex} >
                    <CardBody >
                        <div className="flex flex-row justify-between"> 
                            <h1 className="text-yellow-500">  { item.processname } </h1>

                            <div>
                                { selectedSpeil == speilindex ?
                                    <Button className="h-4 mr-3 p-0" color="warning" onClick={() => setSelectedSpeil(-1)}>Close</Button>
                                    :
                                    <Button className="h-4 mr-3 p-0" onClick={() => setSelectedSpeil(speilindex)}>  </Button>
                                }
                            </div>
                        </div>

                        <div className="font-thin font-italic text-sm text-gray-400 text-center"> { item.speilNotes } </div>
                        <h3 className="ml-3"> { item.spielText } </h3>
                    </CardBody>

                    { selectedSpeil == speilindex && <CardFooter className="-mt-2 flex-row">
                        <Button isDisabled={isRecording} className="h-6 w-1/12" color="danger"  onClick={() => onDelete(speilindex)}> <Trash2 />        </Button>
                        <div className="w-1/12"></div>

                        <Button isDisabled={isRecording} className="h-6 w-3/12" color="primary" onClick={() => Listen(speilindex)}>   <Volume />        </Button>
                        <div className="w-1/12"></div>

                        <Button isDisabled={isRecording} className="h-6 w-3/12" color="primary" onClick={() => onEdit(speilindex)}>   <PenBoxIcon />    </Button>
                        <div className="w-1/12"></div>

                    { isRecording ?
                        <Button className="h-6 w-3/12" color="danger" onClick={StopRecording}> Stop </Button>
                        :
                        <Button className="h-6  w-3/12" color="success" onClick={() => StartRecordingUser(speilindex)}> <Mic /> </Button>
                    }
                    </CardFooter>
                    }
                </Card>
                )
            })}

        <audio id="audioPlayback" controls style={{ display: 'none'}}></audio>
        </div>
    )
}

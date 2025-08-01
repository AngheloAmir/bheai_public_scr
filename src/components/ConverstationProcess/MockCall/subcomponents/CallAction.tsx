import SpeechRecognition from "@/lib/SpeechRecognition";
import useConversationState   from "@/src/appcontext/conversation";
import { CardFooter, Button, Badge } from "@nextui-org/react";
import { Check, Mic, PenLine, Send, UserRoundCheck } from "lucide-react";
import { useEffect, useRef, useState }  from "react";
import useMockCallState       from "../context";

export default function CallAction({onOpen, sendMessage} :any) {
    const callflow    = useMockCallState.use.callflow();
    const setCallflow = useMockCallState.use.setCallflow();
    const setOpeningSpeil = useMockCallState.use.setOpeningSpeil();
    const clear           = useMockCallState.use.clear();
    
    const timerBeforeNewAIRequest = useConversationState.use.timerBeforeNewAIRequest();
    const isTTSTalking   = useConversationState.use.isTTSTalking();
    const isRecording    = useConversationState.use.isRecording();
    const setIsRecording = useConversationState.use.setIsRecording();
    const addConvoHistory = useConversationState.use.addConvoHistory();

    const setTextToSend     = useConversationState.use.setTextToSend();
    const textToSend        = useConversationState.use.textToSend();
    const textToSendRef     = useRef(textToSend);
    const currentTranscript = useRef('');
    const tempalltext       = useRef('');
    useEffect(() => { textToSendRef.current = textToSend }, [textToSend]);

    //prevent double clicking send when something is being process
    const [onprocessing, setonprocessing] = useState(false);
    
    function handleStartRecording() {
        currentTranscript.current  = '';
        tempalltext.current = textToSendRef.current;

        SpeechRecognition(
            () => {
                setIsRecording(true);  
            },
            () => {
                setIsRecording(false);
                let alltext = tempalltext.current + " " + currentTranscript.current + " ";
                    alltext = alltext.trim();
                setTextToSend( alltext );
            },
            (transcript :string) => {
                currentTranscript.current = transcript;
                setTextToSend( tempalltext.current + " " + transcript);
            },
            (info :string) => {
                console.log( info );
            }
        )
    }

    //===================================================================================================
    const conversationHistory = useConversationState.use.conversationHistory();
    const conversationHistoryRef = useRef(conversationHistory);
    useEffect(() => {
        conversationHistoryRef.current = conversationHistory
    }, [conversationHistory])

    function HandleSendMessage() {
        setonprocessing(true);
        if(callflow == 'Opening Spiel')
            setOpeningSpeil(textToSend);

        const newestConvo = [...conversationHistoryRef.current, {role: 'user', content:  textToSend} ];
        addConvoHistory({ role: 'user', content: textToSend});
        sendMessage(newestConvo, callflow)

        setTimeout(() => {
            setonprocessing(false);
        }, 5000);
    }

    function handleMarkCallAsResolve() {
        setCallflow('Closing Spiel');
    }

    //===================================================================================================
    return (
        <>
        { callflow == 'Call Resolution' &&
            <CardFooter className="-mt-1 mb-5">
                <Button className="w-full mx-auto"color="danger" onClick={handleMarkCallAsResolve} isDisabled={isTTSTalking || isRecording}>
                    <UserRoundCheck /> Mark This Call as Resolve
                </Button>
            </CardFooter>
        }

        { callflow != 'Call Summary' && <CardFooter className="-mt-5">
            { !isRecording ?
                <Button className="w-full mx-auto" color="success"  isDisabled={isTTSTalking} onClick={handleStartRecording} >
                    <Mic /> Speak  
            </Button>
                :
                    <Button className="w-full mx-auto" color="danger"  isDisabled={isTTSTalking}>
                    <Mic /> Listening  
                </Button>
            }

            <div className="w-1/12"></div>
            
            <Button className="w-full mx-auto"color="secondary" onClick={HandleSendMessage} isDisabled={isTTSTalking || isRecording || onprocessing}>
                <Send /> Send
            </Button>

            <div className="w-1/12"></div>

            <Button className="w-full mx-auto"color="primary" onClick={onOpen} isDisabled={isTTSTalking || isRecording}>
                <PenLine /> Edit  
            </Button>
        </CardFooter>
        }

        { callflow == 'Call Summary' && <CardFooter className="-mt-5">
            <Button className="w-full mx-auto"color="success" onClick={() => clear() } isDisabled={isTTSTalking || isRecording || timerBeforeNewAIRequest > 0 }>
                <Check />
                { timerBeforeNewAIRequest > 0 ?
                    <Badge content={timerBeforeNewAIRequest} color="danger">
                        <p> Restart</p>
                    </Badge>
                    :
                    <p> Restart </p>
                } 
            </Button>
        </CardFooter>
        }
        </>
    );
}

import { Card, useDisclosure } from "@nextui-org/react";
import useConversationState from "@/src/appcontext/conversation";
import ActionButtons, { PropsActionButtons }   from "./chatfunctions/ActionButtons";

import InitialMessage       from "./chatfunctions/InitialMessage";
import ModalWindow          from "./chatfunctions/ModalWindow";
import RecordingButtons     from "./chatfunctions/RecordingButtons ";

interface Props extends PropsActionButtons {
    /**Called after the user press "Start" or after the tutorial */
    generateQuestion :() => void;
}

export default function Buttons(props :Props) {
    const { started,  isRecording,  onstarted } = useConversationState();
    const {isOpen, onOpen, onOpenChange} = useDisclosure();

    return (
        <div>
            { started ?
                <Card className="w-11/12 mx-auto mt-3">
                    { !isRecording ?
                        <ActionButtons
                            onOpen={onOpen}
                            persona={props.persona}
                            customCbOnResponse={props.customCbOnResponse}
                            customCbOnSummary={props.customCbOnSummary}
                            customCbOnEnded={props.customCbOnEnded}
                            getBotSuggestion={props.getBotSuggestion}
                        />
                        :
                        <RecordingButtons />
                    }
                </Card> 
                :
                <InitialMessage
                    generateQuestion={props.generateQuestion}
                    onstarted={onstarted}
                />
            }

           <ModalWindow
                isOpen={isOpen}
                onOpenChange={onOpenChange}
           />
            
        </div>
    )
}

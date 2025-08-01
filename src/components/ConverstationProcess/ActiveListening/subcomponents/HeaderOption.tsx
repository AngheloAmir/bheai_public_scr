import useConversationState from "@/src/appcontext/conversation";
import SpeakerOption        from "@/src/components/_TTS/SpeakerOption";
import { Card, CardHeader}  from "@nextui-org/react";

interface Props {
    isGenerating    :boolean;
}

export default function HeaderOption(props :Props) {
    const activeListeningStory      = useConversationState.use.activeListeningStory();
    const activeListeningQuestion   = useConversationState.use.activeListeningQuestion();

    if(activeListeningStory.length <= 1 && !props.isGenerating )
        return (
            <SpeakerOption />
        )

    else if(activeListeningQuestion.length <= 1 )
        return (
            <Card className="w-11/12 mx-auto mt-5">
                <CardHeader className="flex-col items-start w-full">
                    <h1 className="w-full text-center">Listen to the Story</h1>
                </CardHeader>
            </Card>
        )

    return (
        <></>
    )
}

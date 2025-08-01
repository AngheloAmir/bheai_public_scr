import useConversationState from "@/src/appcontext/conversation";
import useTTSState from "@/src/appcontext/ttsspeaker";
import { Button }            from "@nextui-org/react";
import { Send }              from "lucide-react";
import { MIMUMWORDS }        from "../data";
import { WhatProcess }       from "@/src/app/api/bheai/freespeech/route";

interface Props {
    wordcount    :number;
    setwordcount :any;
    getResponseFromAI: (action: WhatProcess, question :string, answer :string) => Promise<string>
}

export default function SendButton( {wordcount, setwordcount, getResponseFromAI} :Props) {
    const { speak } = useTTSState();
    const activeListeningQuestion = useConversationState.use.activeListeningQuestion();
    const textToSend       = useConversationState.use.textToSend();
    const setConvoHasEnded = useConversationState.use.setConvoHasEnded();
    const setActiveListeningAnswer = useConversationState.use.setActiveListeningAnswer();
    
    async function handleSend() {
        if(wordcount < MIMUMWORDS) return;
        const airesponse = await getResponseFromAI('checkAnswer',activeListeningQuestion, textToSend);
        if( airesponse != 'error') {
            setActiveListeningAnswer( airesponse );
            setConvoHasEnded(true);
            speak( airesponse );
            setwordcount(0);
        }
    }

    return (
        <Button className="w-full" color="secondary" onClick={handleSend} isDisabled={wordcount < MIMUMWORDS}>
            <Send /> Done
        </Button>
    )
}

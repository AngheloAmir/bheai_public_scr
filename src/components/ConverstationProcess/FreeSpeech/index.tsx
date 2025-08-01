import useConversationState from "@/src/appcontext/conversation";
import InitialMessage       from "./InitialMessage";
import ActionButtons from "./ActionButtons";
import { useDisclosure } from "@nextui-org/react";
import ResponseBox    from "./ResponseBox";
import ModalWindow    from "./ModalWindow";
import { useEffect, useState }  from "react";

import AI_Do from '@/src/app/ai';
import { BODY_SPEECH, WhatProcess } from "@/src/app/api/bheai/freespeech/route";
import { AIRespondResult }          from "@/src/app/ai/type";
import useUserPrefState             from "@/src/appcontext/userpreferences";
import useTTSState                  from "@/src/appcontext/ttsspeaker";
import useProgressState from "@/src/appcontext/dailyprogression";

export default function IntroductoryConversation() {
    const { speakDelayed } = useTTSState();
    const { inivitationCode }       = useUserPrefState();
    const [wordcount, setwordcount] = useState(0);
    
    const addFreespeechTaken = useProgressState.use.addFreespeechTaken();
    const saveProgression    = useProgressState.use.saveProgression();
    
    const { started, setActiveListeningQuestion, 
        setConvoHasEnded, setAiChatSuggestion, setTextToSend,
        setShowTextInputInModal, setActiveListeningAnswer, 
        setTimerBeforeNewAIRequest
    } = useConversationState();
    const {isOpen, onOpen, onOpenChange} = useDisclosure();
    
    useEffect(() => {
        if(started) {
            setConvoHasEnded(false);
            setAiChatSuggestion('');
            setTextToSend('');
            setShowTextInputInModal(false); 
            generateQuestion('question', '', '');
            setActiveListeningAnswer('');
        }
    }, [started]);

    async function generateQuestion(action: WhatProcess, question :string, answer :string) {
        const text = await getResponseFromAI(action, question, answer);
        if( text != 'error' ) {
            speakDelayed(text, 0);
            setActiveListeningQuestion( text );
        }
        else
            setActiveListeningQuestion(
                'An error occured, it might be internet connection or the "FREE" trial has expired. Please try again later!'
            );
    }

    async function getResponseFromAI(action: WhatProcess, question :string, answer :string) :Promise<string> {
        const response :AIRespondResult = 
            await AI_Do(
                'chat_completion',
                'default',
                [],
                'api/bheai/freespeech',
                {
                    action,
                    question,
                    answer,
                    invitationname: inivitationCode.name,
                    invitationkey:  inivitationCode.key
                } as BODY_SPEECH,
            );

        let wait = 10;
        try {
            const i = JSON.parse(response.data.trim()) as any;
            wait    = i.waitbefore;
        } catch(err) {
        }
        setTimerBeforeNewAIRequest(wait);
        
        if(action == 'checkAnswer') {
            addFreespeechTaken();
            saveProgression();
        }

        if(!response.error) 
            return response.result;
        else 
            return 'error';
    }

    if(!started) 
        return <InitialMessage />;

    return (
        <div>
            <ResponseBox
                wordcount={wordcount}
                setwordcount={setwordcount}
            />

            <ActionButtons
                wordcount={wordcount}
                setwordcount={setwordcount}
                onOpen={onOpen}
                getResponseFromAI={getResponseFromAI}
            />

            <ModalWindow 
                isOpen={isOpen}
                onOpenChange={onOpenChange}
            />
        </div>
    );
}

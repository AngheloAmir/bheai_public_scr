import { useState } from "react";
import SelectSenario from "./SelectStory";
import FantasyWorldStory from "./story/FantasyWorldStory";
import AgentStory        from "./story/AgentStory";
import { AIRespondResult } from "@/src/app/ai/type";
import { ActionNeeded, BODY_LISTENING, Stories } from "@/src/app/api/bheai/listening/route";
import AI_Do            from "@/src/app/ai";
import useUserPrefState from "@/src/appcontext/userpreferences";
import useConversationState from "@/src/appcontext/conversation";
import HelpDesk from "./story/HelpDesk";
import AdressAndNumbers from "./story/AdressAndNumbers";
import useProgressState from "@/src/appcontext/dailyprogression";
import Scramble from "./story/Scramble";
import Retelling from "./story/Retelling";

export interface Props {
    getResponseFromAI :(
        storyType: Stories,
        action:    ActionNeeded,
        story?     :string,
        question?  :string,
        answer?    :string) => Promise<string>
}

export default function IntroductoryConversation() {
    const { setTimerBeforeNewAIRequest } = useConversationState();
    const { inivitationCode }   = useUserPrefState();
    const [senario, setSenario] = useState(0);

    const addListeningTaken = useProgressState.use.addListeningTaken();
    const saveProgression   = useProgressState.use.saveProgression();
    
    async function getResponseFromAI(storyType: Stories, action: ActionNeeded, story? :string, question? :string, answer? :string) :Promise<string> {
        const response :AIRespondResult = 
            await AI_Do(
                'chat_completion',
                'default',
                [],
                'api/bheai/listening',
                {
                    storyType,
                    action,
                    story,
                    question,
                    answer,
                    invitationname: inivitationCode.name,
                    invitationkey:  inivitationCode.key
                } as BODY_LISTENING,
            );

        let wait = 25;
        try {
            const i = JSON.parse(response.data.trim()) as any;
            wait    = i.waitbefore;
        } catch(err) {
        }
        setTimerBeforeNewAIRequest( wait );

        if(action == 'CheckAnswer') {
            addListeningTaken();
            saveProgression();
        }

        if(!response.error) 
            return response.result;
        else 
            return 'error';
    }
    
    return (
        <div>
           { senario == 0 && <SelectSenario     setSenario={setSenario} /> }
           { senario == 1 && <FantasyWorldStory getResponseFromAI={getResponseFromAI}     /> }
           { senario == 2 && <AgentStory        getResponseFromAI={getResponseFromAI}     /> }
           { senario == 3 && <HelpDesk          getResponseFromAI={getResponseFromAI}     /> }
           { senario == 4 && <AdressAndNumbers  getResponseFromAI={getResponseFromAI}     /> }
           { senario == 5 && <Scramble          getResponseFromAI={getResponseFromAI}     /> }
           { senario == 6 && <Retelling         getResponseFromAI={getResponseFromAI}     /> }
        </div>
    );
}

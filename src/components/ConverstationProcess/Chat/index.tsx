import { useState } from "react";
import SelectSenario from "./SelectSenario";

import SellPaintingSenario       from "./senario/SellPaintingSenario";
import SchoolSenarion            from "./senario/SchoolSenario";
import InterviewSenario          from "./senario/InterviewSenarion";
import { BODY_CONVERSATION, Senarios, WhatProcess } from "@/src/app/api/bheai/conversation/route";
import { AIRespondResult, Message }   from "@/src/app/ai/type";
import AI_Do                          from "@/src/app/ai";
import useUserPrefState               from "@/src/appcontext/userpreferences";
import useConversationState from "@/src/appcontext/conversation";
import useTTSState          from "@/src/appcontext/ttsspeaker";
import BasicConvo       from "./senario/BasicConvo";
import useProgressState from "@/src/appcontext/dailyprogression";
import StreetSenario    from "./senario/StreetSenario";
import MovieReview      from "./senario/MovieReview";
import AbstractArt      from "./senario/AbstractArt";

export interface getResponseFromAIProp {
    getResponseFromAI: (message :Message[], senario :Senarios, whatprocess :WhatProcess) => Promise<boolean | string>;
}

export default function IntroductoryConversation() {
    const { addConvoHistory, setTTSTalking, setAiChatSuggestion, setTimerBeforeNewAIRequest } = useConversationState();
    const { inivitationCode }                = useUserPrefState();
    const { speakDelayed }                   = useTTSState();
    const [whatSenario, setwhatSenario]      = useState(0);

    const addConversationTaken = useProgressState.use.addConversationTaken();
    const saveProgression      = useProgressState.use.saveProgression();

    /**A function that will get the response from AI */
    async function getResponseFromAI(message :Message[], senario :Senarios, whatprocess :WhatProcess) {
          const response :AIRespondResult = 
            await AI_Do(
                'chat_completion',
                'default',
                message,
                'api/bheai/conversation',
                { 
                    senario,
                    whatprocess,
                    invitationname: inivitationCode.name,
                    invitationkey:  inivitationCode.key
                } as BODY_CONVERSATION,
            );

    //on success
        if(!response.error) {
            let wait = 10;
            try {
                const i = JSON.parse(response.data.trim()) as any;
                wait    = i.waitbefore;
            } catch(err) {
            }
            setTimerBeforeNewAIRequest( wait );

            if(whatprocess == 'suggestion' ) {
                setAiChatSuggestion( response.result );
                return response.result;
            }

            if(
                senario != 'convoReading' &&
                !(senario == 'moviereview' && whatprocess == 'initialQuestion')
            )
                addConvoHistory({
                    role:     whatprocess == 'summary' ? 'summary' : 'assistant',
                    content:  response.result
                });

        //return a string if on end converstation as we need to generate a summary after the TTS finish talking
        //the last response to the user
            if(whatprocess == 'endConversation') {

            //durin the end of the conversation, we also need to update the daily progression
                addConversationTaken();
                saveProgression();

                return response.result;
            }

            if(
                senario != 'convoReading'  &&
                !(senario == 'moviereview' && whatprocess == 'initialQuestion')
            )
                speakDelayed(
                    response.result, 200,
                    () => setTTSTalking( true ),
                    () => setTTSTalking( false )
                );
            
            if(senario != 'convoReading' && senario != 'moviereview') return true;
            return response.result;
        }

    //on error
        else {
            if(whatprocess == 'suggestion' )
                setAiChatSuggestion( 'Error! Failed to get a Suggestion. Please try again later!' );
            else 
                addConvoHistory({
                    role:    'assistant',
                    content:  'An error occured, it might be internet connection or the "FREE" trial has expired. Please try again later!'
                });
            return false;
        }
    }

    return (
        <div>
           { whatSenario == 0 && <SelectSenario       setSenario={setwhatSenario} /> }
           { whatSenario == 1 && <SchoolSenarion      getResponseFromAI={getResponseFromAI} /> }
           { whatSenario == 2 && <SellPaintingSenario getResponseFromAI={getResponseFromAI} /> }
           { whatSenario == 3 && <InterviewSenario    getResponseFromAI={getResponseFromAI} /> }
           { whatSenario == 4 && <BasicConvo                                                /> }
           { whatSenario == 5 && <StreetSenario       getResponseFromAI={getResponseFromAI} /> }
           { whatSenario == 6 && <MovieReview         getResponseFromAI={getResponseFromAI} /> }
           { whatSenario == 7 && <AbstractArt         getResponseFromAI={getResponseFromAI} /> }
        </div>
    );
}

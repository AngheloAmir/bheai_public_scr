import ConverstationContainer    from "../subcomponents/ConverstationBox";
import ChatFunctions             from '../subcomponents/ChatFunctions';
import useConversationState      from "@/src/appcontext/conversation";
import {  Message }              from "@/src/app/ai/type";
import { getResponseFromAIProp } from "..";
import React        from "react";
import useTTSState  from "@/src/appcontext/ttsspeaker";

export default function MovieReview({getResponseFromAI} :getResponseFromAIProp) {
    const { speakDelayed }    = useTTSState();
    const conversationHistory = useConversationState.use.conversationHistory();
    const started             = useConversationState.use.started();
    const addConvoHistory     = useConversationState.use.addConvoHistory();
    const setTTSTalking       = useConversationState.use.setTTSTalking();
    const [moviePlot, setMoviePlot] = React.useState<string>("Movie Plot: ");

    async function InitialQuestion() {
        try {
            const i     = await getResponseFromAI([], 'moviereview', 'initialQuestion') as string;
            const movie = JSON.parse( i );
            addConvoHistory({
                role:    'assistant',
                content: movie.question
            });
            speakDelayed(
                movie.question, 300,
                () => setTTSTalking( true ),
                () => setTTSTalking( false )
            );
            setMoviePlot(`Movie Plot: ${movie.plot}`);
        } catch (error) {
            alert('Error occurred. Please try again. ' + error);
        }
        return true;
    }

    async function getBotResponse( message :Message[]) {
        return await getResponseFromAI(message, 'moviereview', 'continueConversation');
    }

    async function getBotEndedResponse ( message :Message[]) {
        return await getResponseFromAI(message, 'moviereview', 'endConversation');
    }

    async function getBotSumarry( message :Message[]) {
        return await getResponseFromAI(message, 'moviereview', 'summary');
    }

    async function getBotSuggestion( message :Message[]) {
        return await getResponseFromAI(message, 'moviereview', 'suggestion');
    }
    
    return (
        <div>
            { conversationHistory.length >= 1 && 
                <ConverstationContainer
                    imagelink='/chat/movie.jpg'
                    initialMessageOnStart={moviePlot}
                />
            }
            { conversationHistory.length == 0 && started && <h3 style={{textAlign: 'center'}}>..Loading</h3> }

            <ChatFunctions
                generateQuestion={InitialQuestion}
                persona="student"
                customCbOnResponse={getBotResponse}
                customCbOnSummary={ getBotSumarry }
                customCbOnEnded={getBotEndedResponse}
                getBotSuggestion={getBotSuggestion}
                onOpen={undefined}
            />
        </div>
    )
}

import ConverstationContainer    from "../subcomponents/ConverstationBox";
import ChatFunctions             from '../subcomponents/ChatFunctions';
import useConversationState      from "@/src/appcontext/conversation";
import {  Message }              from "@/src/app/ai/type";
import { getResponseFromAIProp } from "..";

export default function StreetSenario({getResponseFromAI} :getResponseFromAIProp) {
    const { conversationHistory, started } = useConversationState();

    async function InitialQuestion() {
        return await getResponseFromAI([], 'street', 'initialQuestion');
    }

    async function getBotResponse( message :Message[]) {
        return await getResponseFromAI(message, 'street', 'continueConversation');
    }

    async function getBotEndedResponse ( message :Message[]) {
        return await getResponseFromAI(message, 'street', 'endConversation');
    }

    async function getBotSumarry( message :Message[]) {
        return await getResponseFromAI(message, 'street', 'summary');
    }

    async function getBotSuggestion( message :Message[]) {
        return await getResponseFromAI(message, 'street', 'suggestion');
    }
    
    return (
        <div>
            { conversationHistory.length >= 1 && <ConverstationContainer imagelink='/chat/street.jpg' /> }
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

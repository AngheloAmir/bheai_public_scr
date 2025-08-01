import ConverstationContainer    from "../subcomponents/ConverstationBox";
import ChatFunctions             from '../subcomponents/ChatFunctions';
import useConversationState      from "@/src/appcontext/conversation";
import {  Message }              from "@/src/app/ai/type";
import { getResponseFromAIProp } from "..";

export default function SchoolSenario({getResponseFromAI} :getResponseFromAIProp) {
    const { conversationHistory, started } = useConversationState();

    async function InitialQuestion() {
        return await getResponseFromAI([], 'school', 'initialQuestion');
    }

    async function getBotResponse( message :Message[]) {
        return await getResponseFromAI(message, 'school', 'continueConversation');
    }

    async function getBotEndedResponse ( message :Message[]) {
        return await getResponseFromAI(message, 'school', 'endConversation');
    }

    async function getBotSumarry( message :Message[]) {
        return await getResponseFromAI(message, 'school', 'summary');
    }

    async function getBotSuggestion( message :Message[]) {
        return await getResponseFromAI(message, 'school', 'suggestion');
    }
    
    return (
        <div>
            { conversationHistory.length >= 1 && <ConverstationContainer imagelink='/chat/school.jpg' /> }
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

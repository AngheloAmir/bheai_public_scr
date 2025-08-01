import ConverstationContainer    from "../subcomponents/ConverstationBox";
import ChatFunctions             from '../subcomponents/ChatFunctions';
import useConversationState      from "@/src/appcontext/conversation";
import {  Message }              from "@/src/app/ai/type";
import { getResponseFromAIProp } from "..";

export default function InterviewSenario({getResponseFromAI} :getResponseFromAIProp) {
    const { conversationHistory, started } = useConversationState();

    async function InitialQuestion() {
        return await getResponseFromAI([], 'jobinterview', 'initialQuestion');
    }

    async function getBotResponse( message :Message[]) {
        return await getResponseFromAI(message, 'jobinterview', 'continueConversation');
    }

    async function getBotEndedResponse ( message :Message[]) {
        return await getResponseFromAI(message, 'jobinterview', 'endConversation');
    }

    async function getBotSumarry( message :Message[]) {
        return await getResponseFromAI(message, 'jobinterview', 'summary');
    }

    async function getBotSuggestion( message :Message[]) {
        return await getResponseFromAI(message, 'jobinterview', 'suggestion');
    }

    return (
        <div>
            { conversationHistory.length >= 1 && <ConverstationContainer imagelink='/chat/interview.jpg' /> }
            { conversationHistory.length == 0 && started && <h3 style={{textAlign: 'center'}}>..Loading</h3> }

            <ChatFunctions
                generateQuestion={InitialQuestion}
                persona="interviewee"
                customCbOnResponse={getBotResponse}
                customCbOnSummary={ getBotSumarry }
                customCbOnEnded={getBotEndedResponse}
                getBotSuggestion={getBotSuggestion}
                onOpen={undefined}
            />
        </div>
    )
}

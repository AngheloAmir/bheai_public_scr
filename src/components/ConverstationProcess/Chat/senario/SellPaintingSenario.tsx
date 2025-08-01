import ConverstationContainer    from "../subcomponents/ConverstationBox";
import ChatFunctions             from '../subcomponents/ChatFunctions';
import useConversationState      from "@/src/appcontext/conversation";
import {  Message }              from "@/src/app/ai/type";
import { getResponseFromAIProp } from "..";

export default function SellPaintingSenario({getResponseFromAI} :getResponseFromAIProp) {
    const { conversationHistory, started } = useConversationState();

    async function InitialQuestion() {
        return await getResponseFromAI([], 'sellingpainting', 'initialQuestion');
    }

    async function getBotResponse( message :Message[]) {
        return await getResponseFromAI(message, 'sellingpainting', 'continueConversation');
    }

    async function getBotEndedResponse ( message :Message[]) {
        return await getResponseFromAI(message, 'sellingpainting', 'endConversation');
    }

    async function getBotSumarry( message :Message[]) {
        return await getResponseFromAI(message, 'sellingpainting', 'summary');
    }

    async function getBotSuggestion( message :Message[]) {
        return await getResponseFromAI(message, 'sellingpainting', 'suggestion');
    }

    return (
        <div>
            { conversationHistory.length >= 1 && <ConverstationContainer imagelink='/chat/buyer.jpg' /> }
            { conversationHistory.length == 0 && started && <h3 style={{textAlign: 'center'}}>..Loading</h3> }

            <ChatFunctions
                generateQuestion={InitialQuestion}
                persona="painter"
                customCbOnResponse={getBotResponse}
                customCbOnSummary={ getBotSumarry }
                customCbOnEnded={getBotEndedResponse}
                getBotSuggestion={getBotSuggestion}
                onOpen={undefined}
            />
        </div>
    )
}

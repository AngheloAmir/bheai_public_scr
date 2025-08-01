import ConverstationContainer    from "../subcomponents/ConverstationBox";
import ChatFunctions             from '../subcomponents/ChatFunctions';
import useConversationState      from "@/src/appcontext/conversation";
import {  Message }              from "@/src/app/ai/type";
import { getResponseFromAIProp } from "..";
import { useEffect, useRef }     from "react";
import { getRandomShape }        from "./function/randomShape";

export default function AbstractArt({getResponseFromAI} :getResponseFromAIProp) {
    const { conversationHistory, started } = useConversationState();
    const canvasRef = useRef<any>();

    useEffect(() => {
        if(!canvasRef.current) return;
        const canvas :any  = canvasRef.current;
        const context      = canvas.getContext('2d');
        canvas.width       = canvas.parentElement.clientWidth;
        canvas.height      = canvas.parentElement.clientHeight;

        const shapeCount =  Math.floor( Math.random() * 40 + 15 );
        for (let i = 0; i < shapeCount; i++) {
            getRandomShape(canvas);
        }
        context.fillStyle = 'orange';
        context.font      = "40px Arial";
        context.fillText("The Painting", 0, 50);
    }, [canvasRef.current])

    async function InitialQuestion() {
        return await getResponseFromAI([], 'abstactArt', 'initialQuestion');
    }

    async function getBotResponse( message :Message[]) {
        return await getResponseFromAI(message, 'abstactArt', 'continueConversation');
    }

    async function getBotEndedResponse ( message :Message[]) {
        return await getResponseFromAI(message, 'abstactArt', 'endConversation');
    }

    async function getBotSumarry( message :Message[]) {
        return await getResponseFromAI(message, 'abstactArt', 'summary');
    }

    async function getBotSuggestion( message :Message[]) {
        return await getResponseFromAI(message, 'abstactArt', 'suggestion');
    }
    
    return (
        <div>
            { conversationHistory.length >= 1 && 
                <ConverstationContainer imagelink='/chat/art.jpg'>
                    <canvas ref={canvasRef} 
                        className="w-11/12 mx-auto mt-3 h-[196px]"
                        style={{border: '2px solid black', borderRadius: '8px', backgroundColor: 'white'}}
                    />
                </ConverstationContainer>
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

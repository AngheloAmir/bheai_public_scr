import credentials              from "@/src/app/ai/_nonpublic/credentials";
import OpenAIStream             from "@/src/app/ai/_provider/providerDriver/OpenAI";
import { Message}               from "@/src/app/ai/type";
import { BODY_REQUEST_RESTAPI, defmultiplier, timerOnFixed } from "../lib";
import { AnalyzeTheUserChatResponse, FreeSpeechNoAI, SuggestionForFreeSpeech, freespeech }       from "./prompt";
import PicoXYZSteam from "@/src/app/ai/_provider/providerDriver/PicoXYZ";

export const runtime    = "nodejs";
export type WhatProcess = 'question' | 'checkAnswer' | 'suggestion';
 
export interface BODY_SPEECH extends BODY_REQUEST_RESTAPI {
    action   :WhatProcess;
    question :string;
    answer   :string;
}

export async function POST(request: Request) {
    try {
        const { userid, messages, invitationname, invitationkey, action, question, answer }  = (await request.json()) as BODY_SPEECH;
        const mycredentials = await credentials(userid, invitationname, invitationkey);

        if (!mycredentials.canuse && action != 'question')
            return new Response("Exceede usage limit", { status: 590 });

        let prompt    = '';
        let timer     = mycredentials.waitbefore ?? 10;
        let limitWord = `\n Response must not exceed ${ mycredentials.outputwordlimit ?? 100} words.\n\n`;
        
        switch (action) {
            case 'question':
                const questionAsked = FreeSpeechNoAI();
                return new Response(
                    questionAsked, {
                    status:    200,
                    headers: new Headers({
                        'Content-Type'     :'application/json',
                        'X-Additional-Data': JSON.stringify({ waitbefore: timerOnFixed })
                    })
                });
                
            case 'checkAnswer':
                prompt = AnalyzeTheUserChatResponse(question, answer) + limitWord;
                timer = timer + ( timer * ( defmultiplier + 0.5 ) );
                break;

            case 'suggestion':
                prompt = SuggestionForFreeSpeech(question) + limitWord;
                timer = timer + ( timer * defmultiplier );
                break;
        }

        const InitialPrompt: Message[] = [
            {
                role:   'system',
                content: prompt
            },
            ...messages
        ];

        let stream;
        if (mycredentials.model == 'custom-api') 
            stream = await PicoXYZSteam(InitialPrompt);
        else  
            stream =
            await OpenAIStream(
                InitialPrompt,
                mycredentials.model,
                1.0,
                false,
                mycredentials.org,
                mycredentials.key
        );

        return new Response(
            stream , 
            {
                status:    200,
                headers: new Headers({
                    'Content-Type'     :'application/json',
                    'X-Additional-Data': JSON.stringify({ waitbefore: timer })
                })
            }
        );
    }
    catch (error: any) {
        console.log(error);
        return new Response('Error', { statusText: JSON.stringify(error), status: 588 });
    }
}

import credentials          from "@/src/app/ai/_nonpublic/credentials";
import OpenAIStream         from "@/src/app/ai/_provider/providerDriver/OpenAI";
import { Message}           from "@/src/app/ai/type";
import {
    AnalyzeTheUserChatResponse,
    AnalyzeWhetherToBuyOrNot,
    BuyingAPainting,
    ChatSuggestion,
    InitialChatConversationForAbstractArt,
    InitialChatConversationForClassroom,
    InitialChatConversationForInteview,
    InitialChatConversationForMoviewReview,
    InitialChatConversationForSelling,
    InitialChatConversationForStreet,
    InitialTextForConvoReading,
    ReplyToTheConvo,
    ReplyToTheConvoOnEnd,
} from "./prompt";
import { BODY_REQUEST_RESTAPI, defmultiplier, endmultiplier, highestestran } from "../lib";
import PicoXYZSteam from "@/src/app/ai/_provider/providerDriver/PicoXYZ";

export const runtime    = "nodejs";
export type Senarios    = 'school'          | 'sellingpainting'      | 'jobinterview'    | 'convoReading' | 'street' | 'moviereview' | 'abstactArt';
export type WhatProcess = 'initialQuestion' | 'continueConversation' | 'endConversation' | 'summary' | 'suggestion';
 
export interface BODY_CONVERSATION extends BODY_REQUEST_RESTAPI {
    senario     :Senarios;
    whatprocess :WhatProcess;
}

export interface ConvoReadingFormat {
    conversation: Array<{
        person :string;
        text   :string;
    }>;
}

export async function POST(request: Request) {
    try {
        const { userid, messages, senario, whatprocess, invitationname, invitationkey }   = (await request.json()) as BODY_CONVERSATION;
        const mycredentials = await credentials(userid, invitationname, invitationkey);

        if (!mycredentials.canuse)
            return new Response("Exceede usage limit", { status: 590 });
        
        let prompt       = 'hello';
        let timer        = mycredentials.waitbefore ?? 10;
        let limitWord    = `\n Response must not exceed ${ mycredentials.outputwordlimit ?? 100} words.\n\n`;
        let temperature  = 1.35;
        let maxtoken     = 100;
        let useJson      = false;
        
        switch (senario) {
            case 'school':
                switch(whatprocess) {
                    case 'initialQuestion':
                        prompt      = InitialChatConversationForClassroom;
                        timer       = timer + ( timer * defmultiplier);
                        temperature = highestestran
                        break;
                    case 'continueConversation':
                        prompt = ReplyToTheConvo() + limitWord;
                        timer  = timer + ( timer * defmultiplier);
                        break;
                    case 'endConversation':
                        prompt = ReplyToTheConvoOnEnd() + limitWord;
                        timer  = timer + ( timer * defmultiplier);
                        break;
                    case 'summary':
                        prompt      = AnalyzeTheUserChatResponse() + limitWord;
                        timer       = timer + ( timer * endmultiplier);
                        temperature = 0.5;
                        maxtoken    = 200;
                        break;
                    case 'suggestion':
                        prompt = ChatSuggestion('student')  + limitWord;
                        timer  = timer + ( timer * defmultiplier);
                        break;
                }
                break;

            case 'street':
                switch(whatprocess) {
                    case 'initialQuestion':
                        prompt      = InitialChatConversationForStreet() + limitWord;
                        timer       = timer + ( timer * defmultiplier);
                        temperature = highestestran;
                        useJson     = true;
                        break;
                    case 'continueConversation':
                        prompt = ReplyToTheConvo() + limitWord;
                        timer  = timer + ( timer * defmultiplier);
                        break;
                    case 'endConversation':
                        prompt = ReplyToTheConvoOnEnd() + limitWord;
                        timer  = timer + ( timer * defmultiplier);
                        break;
                    case 'summary':
                        prompt      = AnalyzeTheUserChatResponse() + limitWord;
                        timer       = timer + ( timer * endmultiplier);
                        temperature = 0.5;
                        maxtoken    = 200;
                        break;
                    case 'suggestion':
                        prompt = ChatSuggestion('human freind')  + limitWord;
                        timer  = timer + ( timer * defmultiplier);
                        break;
                }
                break;

                case 'abstactArt':
                switch(whatprocess) {
                    case 'initialQuestion':
                        prompt      = InitialChatConversationForAbstractArt() + limitWord;
                        timer       = timer + ( timer * defmultiplier);
                        temperature = highestestran;
                        useJson     = true;
                        break;
                    case 'continueConversation':
                        prompt = ReplyToTheConvo() + limitWord;
                        timer  = timer + ( timer * defmultiplier);
                        break;
                    case 'endConversation':
                        prompt = ReplyToTheConvoOnEnd() + limitWord;
                        timer  = timer + ( timer * defmultiplier);
                        break;
                    case 'summary':
                        prompt      = AnalyzeTheUserChatResponse() + limitWord;
                        timer       = timer + ( timer * endmultiplier);
                        temperature = 0.5;
                        maxtoken    = 200;
                        break;
                    case 'suggestion':
                        prompt = ChatSuggestion('human looking to a abstract painting with random circle and square')  + limitWord;
                        timer  = timer + ( timer * defmultiplier);
                        break;
                }
                break;

                case 'moviereview':
                    switch(whatprocess) {
                        case 'initialQuestion':
                            prompt      = InitialChatConversationForMoviewReview() + limitWord;
                            timer       = timer + ( timer * defmultiplier);
                            temperature = highestestran
                            break;
                        case 'continueConversation':
                            prompt = ReplyToTheConvo() + limitWord;
                            timer  = timer + ( timer * defmultiplier);
                            break;
                        case 'endConversation':
                            prompt = ReplyToTheConvoOnEnd() + limitWord;
                            timer  = timer + ( timer * defmultiplier);
                            break;
                        case 'summary':
                            prompt      = AnalyzeTheUserChatResponse() + limitWord;
                            timer       = timer + ( timer * endmultiplier);
                            temperature = 0.5;
                            maxtoken    = 200;
                            break;
                        case 'suggestion':
                            prompt = ChatSuggestion('human freind who watches movies')  + limitWord;
                            timer  = timer + ( timer * defmultiplier);
                            break;
                    }
                    break;

            case 'sellingpainting':
                switch(whatprocess) {
                    case 'initialQuestion':
                        prompt      = InitialChatConversationForSelling() + limitWord;
                        timer       = timer + ( timer * defmultiplier);
                        temperature = highestestran
                        break;
                    case 'continueConversation':
                        prompt = BuyingAPainting() + limitWord;
                        timer  = timer + ( timer * defmultiplier);
                        break;
                    case 'endConversation':
                        prompt = ReplyToTheConvoOnEnd() + limitWord;
                        timer  = timer + ( timer * defmultiplier);
                        break;
                    case 'summary':
                        prompt      = AnalyzeWhetherToBuyOrNot() + limitWord;
                        timer       = timer + ( timer * endmultiplier);
                        temperature = 0.5;
                        maxtoken    = 200;
                        break;
                    case 'suggestion':
                        prompt = ChatSuggestion('painter')  + limitWord;
                        timer  = timer + ( timer * defmultiplier);
                        break;
                }
                break;

            case 'jobinterview':
                switch(whatprocess) {
                    case 'initialQuestion':
                        prompt = InitialChatConversationForInteview();
                        timer  = timer + ( timer * defmultiplier);
                        break;
                    case 'continueConversation':
                        prompt = ReplyToTheConvo() + limitWord;
                        timer  = timer + ( timer * defmultiplier);
                        break;
                    case 'endConversation':
                        prompt = ReplyToTheConvoOnEnd() + limitWord;
                        timer  = timer + ( timer * defmultiplier);
                        break;
                    case 'summary':
                        prompt   = AnalyzeTheUserChatResponse() + limitWord;
                        timer    = timer + ( timer * endmultiplier);
                        maxtoken    = 200;
                        temperature = 0.5;
                        break;
                    case 'suggestion':
                        prompt = ChatSuggestion('interviewer')  + limitWord;
                        timer  = timer + ( timer * defmultiplier);
                        break;
                }
                break;

            case 'convoReading':
                switch(whatprocess) {
                    case 'initialQuestion':
                        prompt      = InitialTextForConvoReading();
                        useJson     = true;
                        timer       = timer + ( timer * (defmultiplier + 2));
                        temperature = 1.7;
                        maxtoken    = 500;
                        break;
                }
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
            stream = await PicoXYZSteam(InitialPrompt, async (data, encoder, writer) => {
                if(senario == 'convoReading') {
                    const sdata = JSON.parse(data);
                    await writer.write(encoder.encode(JSON.stringify({
                        "conversation": sdata.conversation
                    })));
                }
                else if(senario == 'moviereview' && whatprocess == 'initialQuestion') {
                    const sdata = JSON.parse(data);
                    await writer.write(encoder.encode(JSON.stringify({
                        "plot":      sdata.plot,
                        "question":  sdata.question
                    })));
                }
                else
                    await writer.write(encoder.encode(data));
            });
        else
            stream =
                await OpenAIStream(
                    InitialPrompt,
                    mycredentials.model,
                    temperature,
                    useJson,
                    mycredentials.org,
                    mycredentials.key,
                    maxtoken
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

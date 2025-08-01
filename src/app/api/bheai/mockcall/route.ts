import credentials          from "@/src/app/ai/_nonpublic/credentials";
import OpenAIStream         from "@/src/app/ai/_provider/providerDriver/OpenAI";
import { Message}           from "@/src/app/ai/type";
import { BODY_REQUEST_RESTAPI, defmultiplier, defmultiplierEND } from "../lib";
import {
    ContinueConversationForCarRental, ContinueConversationForCreditCard,
    GenerateAPossibleResponseForCarRental,
    GenerateAPossibleResponseForCreditCard, GetCallDriverCarRental,
    GetCallDriverCreditCard, GetNameOfTheAgent, SummarizeUserChatResponse
} from "./prompt";
import PicoXYZSteam from "@/src/app/ai/_provider/providerDriver/PicoXYZ";

export const runtime = "nodejs";
export type Callflow    = 
    'none'           |
    'Opening Spiel'  |
    'Call Driver'    |
    'Empathy Statement'          |
    'Call Verification'          | 
    'Call Verification Security' |
    "Call Resolution"            |
    'Suggestion'                 |
    "Closing Spiel"              |
    "Call Summary"
;
export type AccountType = 
    'car_reservation' |
    'credit_card'     |
    'gadget_sales'    |
    'custom_process'  |
    'assesment_quickinterview' | 'assestment_visalatoffline' | 'assestment_online' |'assestment_csbehaviour' | 'assestment_logical' |
    'none';
export interface BODY_MOCKCALL  extends BODY_REQUEST_RESTAPI {
    accountType  :AccountType;
    callflow     :Callflow;
}

export async function POST(request: Request) {
    try {
        const { userid, invitationname, invitationkey, messages,
            accountType, callflow
        } = (await request.json()) as BODY_MOCKCALL;

        const mycredentials = await credentials(userid, invitationname, invitationkey);
        if (!mycredentials.canuse)
            return new Response("Exceede usage limit", { status: 590 });

        let prompt             = '';
        let temperature        = 1.2;
        let timer              = mycredentials.waitbefore ?? 10;

        switch (accountType) {
            case 'car_reservation':
                switch(callflow) {
                    case 'Opening Spiel':
                        prompt = GetNameOfTheAgent();
                        timer  = timer + ( timer * defmultiplier);
                        temperature = 1.0;
                        break;
                    
                    case 'Call Driver':
                        prompt = GetCallDriverCarRental();
                        timer  = timer + ( timer * defmultiplier);
                        break;

                    case 'Suggestion':
                        prompt = GenerateAPossibleResponseForCarRental();
                        timer  = timer + ( timer * defmultiplier);
                        temperature = 1.0;
                        break;

                    case 'Empathy Statement':
                    case 'Call Resolution':
                        prompt = ContinueConversationForCarRental();
                        timer  = timer + ( timer * defmultiplier);
                        break;

                    case 'Call Summary':
                        prompt = SummarizeUserChatResponse();
                        timer  = timer + ( timer * defmultiplierEND);
                        temperature = 0.5;
                        break;
                }
                break;

            case 'credit_card':
                switch(callflow) {
                    case 'Opening Spiel':
                        prompt = GetNameOfTheAgent();
                        timer  = timer + ( timer * defmultiplier);
                        temperature = 1.0;
                        break;
                    
                    case 'Call Driver':
                        prompt = GetCallDriverCreditCard();
                        timer  = timer + ( timer * defmultiplier);
                        break;

                    case 'Suggestion':
                        prompt = GenerateAPossibleResponseForCreditCard();
                        timer  = timer + ( timer * defmultiplier);
                        temperature = 1.0;
                        break;

                    case 'Empathy Statement':
                    case 'Call Resolution':
                        prompt = ContinueConversationForCreditCard();
                        timer  = timer + ( timer * defmultiplier);
                        break;

                    case 'Call Summary':
                        prompt = SummarizeUserChatResponse();
                        timer  = timer + ( timer * defmultiplierEND);
                        temperature = 0.5;
                        break;
                }
                break;

                case 'gadget_sales':
                    switch(callflow) {
                        case 'Opening Spiel':
                            prompt = GetNameOfTheAgent();
                            timer  = timer + ( timer * defmultiplier);
                            temperature = 1.0;
                            break;
                        
                        case 'Call Driver':
                            prompt = GetCallDriverCreditCard();
                            timer  = timer + ( timer * defmultiplier);
                            break;
    
                        // case 'Suggestion':
                        //     prompt = GenerateAPossibleResponseForCreditCard();
                        //     timer  = timer + ( timer * defmultiplier);
                        //     temperature = 1.0;
                        //     break;
    
                        // case 'Empathy Statement':
                        // case 'Call Resolution':
                        //     prompt = ContinueConversationForCreditCard();
                        //     timer  = timer + ( timer * defmultiplier);
                        //     break;
    
                        // case 'Call Summary':
                        //     prompt = SummarizeUserChatResponse();
                        //     timer  = timer + ( timer * defmultiplierEND);
                        //     temperature = 0.5;
                        //     break;
                    }
                    break;
        }

        const InitialPrompt: Message[] = [{
            role:   'system',
            content: prompt
        }, ...messages ]

    //TO TO AI PROCESS=========================
        let stream;
        if (mycredentials.model == 'custom-api') 
            stream = await PicoXYZSteam(InitialPrompt, undefined, '\nThis conversation history: ');
        else  
            stream = await OpenAIStream(
                InitialPrompt,
                mycredentials.model,
                temperature,
                false,
                mycredentials.org,
                mycredentials.key,
                100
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
        return new Response('Error', { statusText: JSON.stringify(error), status: 588 });
    }
}

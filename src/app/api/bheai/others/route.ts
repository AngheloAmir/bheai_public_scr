import credentials     from "@/src/app/ai/_nonpublic/credentials";
import OpenAIStream    from "@/src/app/ai/_provider/providerDriver/OpenAI";
import PicoXYZSteam    from "@/src/app/ai/_provider/providerDriver/PicoXYZ";
import { Message}      from "@/src/app/ai/type";
import { BODY_REQUEST_RESTAPI, defmultiplier } from "../lib";

export const runtime      = "nodejs";
export type OthersRequest = 'TipOfTheDay' | 'AskAI';
 
export interface BODY_OTHERS extends BODY_REQUEST_RESTAPI {
    othersrequest: OthersRequest;
}

export async function POST(request: Request) {
    try {
        const { userid, messages, othersrequest, invitationname, invitationkey } = (await request.json()) as BODY_OTHERS;
        const mycredentials = await credentials(userid, invitationname, invitationkey);
        
        if (!mycredentials.canuse)
            return new Response("Exceede usage limit", { status: 590 });

        let prompt          = '';
        let timer           = mycredentials.waitbefore ?? 10;
        let temperature     = 0.5;

        switch (othersrequest) {
            case 'TipOfTheDay':
                prompt = 'Create a Tip of the Day if you are the  Communication Traiiner with examples';
                timer  = timer * defmultiplier;
                break;

            case 'AskAI':
                prompt = 'You are a helpfull assistant and your name is BheAI and you pretend like you are a human capable of doing things that humans do as teacher. You response to the user question. Make it freindly and use words easy to understand. \n\n Make it simple, provide an example and do not ask questions like how can i assist you today. ';
                timer  = timer * defmultiplier;
                break;
        }

        const InitialPrompt: Message[] = [{
            role:   'system',
            content: prompt,
        }, ...messages]

        let stream;
        if (mycredentials.model == 'custom-api') 
            stream = await PicoXYZSteam(InitialPrompt);
        else
            stream = await OpenAIStream(InitialPrompt, mycredentials.model, temperature, false, mycredentials.org, mycredentials.key, 360);
        
        return new Response(
            stream,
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


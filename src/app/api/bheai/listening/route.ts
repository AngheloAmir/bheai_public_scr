import credentials          from "@/src/app/ai/_nonpublic/credentials";
import OpenAIStream         from "@/src/app/ai/_provider/providerDriver/OpenAI";
import { CreateAnQuestion, CreateStoryForACustomerService, CreateStoryForAFantasyWorld, CreateStoryForAServiceDesk, CreateStoryForRetelling, CreateStoryForWordScramble, IsUserAnswerCorrectly, createRandomAddress, createRandomNumbers } from "./prompt";
import { BODY_REQUEST_RESTAPI, defMulOnEnd, defmultiplier } from "../lib";
import PicoXYZSteam from "@/src/app/ai/_provider/providerDriver/PicoXYZ";
import { Message } from "@/src/app/ai/type";

export const runtime     = "nodejs";
export type Stories      = 'CallAgent'| 'FantansyStory'  | 'ITServiceDesk' | 'QA_Numbers' | 'QA_Address' | 'WordScramble' | 'ReTelling';
export type ActionNeeded = 'Story'    | 'CreateQuestion' | 'CheckAnswer';

export interface BODY_LISTENING extends BODY_REQUEST_RESTAPI {
    storyType :Stories;
    action    :ActionNeeded;

    story     :string;
    question  :string;
    answer    :string;
}
 
export async function POST(request: Request) {
    try {
        const { userid, story, question, answer, invitationname, invitationkey, storyType, action } = (await request.json()) as BODY_LISTENING;
        const mycredentials = await credentials(userid, invitationname, invitationkey);

        if (!mycredentials.canuse && storyType != 'QA_Numbers')
            return new Response("Exceede usage limit", { status: 590 });

        let prompt          = '';
        let timer           = mycredentials.waitbefore ?? 25;
        let temperature     = 1.35;

        switch( storyType ) {          
            case 'CallAgent':
                switch(action) {
                    case 'CheckAnswer':
                        prompt      = IsUserAnswerCorrectly(story, question, answer);
                        timer       = timer + ( timer * defMulOnEnd );
                        temperature = 0.5;
                        break;
                    case 'Story':
                        prompt= CreateStoryForACustomerService();
                        timer = timer + ( timer * defmultiplier );
                        break;
                }
                break;

            case 'WordScramble':
                switch(action) {
                    case 'CheckAnswer':
                        prompt      = IsUserAnswerCorrectly(story, question, answer);
                        timer       = timer + ( timer * defMulOnEnd );
                        temperature = 0.5;
                        break;
                    case 'Story':
                        prompt= CreateStoryForWordScramble();
                        timer = timer + ( timer * defmultiplier );
                        break;
                }
                break;

            case 'ReTelling':
                switch(action) {
                    case 'CheckAnswer':
                        prompt      = IsUserAnswerCorrectly(story, question, answer);
                        timer       = timer + ( timer * defMulOnEnd );
                        temperature = 0.5;
                        break;
                    case 'Story':
                        prompt= CreateStoryForRetelling();
                        timer = timer + ( timer * defmultiplier );
                        break;
                }
                break;
            
            case 'FantansyStory':
                switch(action) {
                    case 'CheckAnswer':
                        prompt      = IsUserAnswerCorrectly(story, question, answer);
                        timer       = timer + ( timer * defMulOnEnd );
                        temperature = 0.5;
                        break;

                    case 'Story':
                        prompt= CreateStoryForAFantasyWorld();
                        timer = timer + ( timer * defmultiplier );
                        break;
                        
                    case 'CreateQuestion':
                        prompt= CreateAnQuestion(story);
                        timer = timer + ( timer * defmultiplier );
                        break;
                }
                break;

            case 'ITServiceDesk':
                switch(action) {
                    case 'CheckAnswer':
                        prompt      = IsUserAnswerCorrectly(story, question, answer);
                        timer       = timer + ( timer * defMulOnEnd );
                        temperature = 0.5;
                        break;
                    case 'Story':
                        prompt= CreateStoryForAServiceDesk();
                        timer = timer + ( timer * defmultiplier );
                        break;
                }
                break;

            case 'QA_Numbers':
                switch(action) {
                    case 'Story':
                        return new Response(
                            JSON.stringify(createRandomNumbers()), {
                            status:    200,
                            headers: new Headers({
                                'Content-Type'     :'application/json',
                                'X-Additional-Data': JSON.stringify({ waitbefore: 5 })
                            })
                        });
                }
                break;

            case 'QA_Address':
                switch(action) {
                    case 'Story':
                        prompt= createRandomAddress();
                        timer = timer + ( timer * defmultiplier );
                        break;
                }
                break;
        }

        const InitialPrompt :Message[] = [
            {
                role:   'system',
                content: prompt
            }
        ];

        let stream;
        if (mycredentials.model == 'custom-api') 
            stream = await PicoXYZSteam(InitialPrompt);
        else stream =
            await OpenAIStream(
                InitialPrompt,
                mycredentials.model,
                temperature,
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

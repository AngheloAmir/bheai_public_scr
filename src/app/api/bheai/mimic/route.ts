import { RandomSentences, toungeTwister } from "./prompt";
import { BODY_REQUEST_RESTAPI, defmultiplier, timerOnFixed } from "../lib";

export const runtime               = "nodejs";
export type AcceptedTypeOfSentence = 'practice' | 'toungeTwister';
 
export interface BODY_MIMIC  extends BODY_REQUEST_RESTAPI {
    typeOfSentence: AcceptedTypeOfSentence;
}

export async function POST(request: Request) {
    try {
        const { typeOfSentence } = (await request.json()) as BODY_MIMIC;

        switch (typeOfSentence) {
            case 'practice':
                const sentence = RandomSentences();
                return new Response(
                    JSON.stringify(sentence), {
                    status:    200,
                    headers: new Headers({
                        'Content-Type'     :'application/json',
                        'X-Additional-Data': JSON.stringify({ waitbefore: timerOnFixed })
                    })
                });

            case 'toungeTwister':
                const tounge = toungeTwister();
                return new Response(
                    JSON.stringify(tounge), {
                    status:    200,
                    headers: new Headers({
                        'Content-Type'     :'application/json',
                        'X-Additional-Data': JSON.stringify({ waitbefore: timerOnFixed })
                    })
                });
        }
    }
    catch (error: any) {
        return new Response('Error', { statusText: JSON.stringify(error), status: 588 });
    }
}

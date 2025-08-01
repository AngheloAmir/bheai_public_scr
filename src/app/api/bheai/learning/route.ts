import credentials          from "@/src/app/ai/_nonpublic/credentials";
import OpenAIStream         from "@/src/app/ai/_provider/providerDriver/OpenAI";
import { BODY_REQUEST_RESTAPI, defmultiplier } from "../lib";
import { Message }          from "@/src/app/ai/type";
import PicoXYZSteam         from "@/src/app/ai/_provider/providerDriver/PicoXYZ";
import { CreateQuestionForEnglesHero, checkAnswerForEnglesHero, checkAnswerForTense, createQuestionForPartOfSpeech, createQuestionForPrepositionOfTimeAndPlace, createQuestionForSubjectVerbAgreement, createQuestionForTense } from "./prompt";

export const runtime     = "nodejs";
export type LearningType = 
        'PartsOfSpeech' |
        'PrepositionsofTimeAndPlace' |
        'Tenses-GetQuestion'     |
        'Tenses-CheckAnswer'     |
        'SubjectVerbAgreement'   |
        'Englishero-GetQuestion' |
        'Englishero-CheckAnswer';
export interface QuestionProp {
    question: string,
    answer:   string,
    reason:   string,
    choices: {
        a: string;
        b: string;
        c: string;
        d: string;
    }
}

export interface BODY_LEARNING extends BODY_REQUEST_RESTAPI {
    learningType:LearningType;
    question?: string,
    answer?:   string,
    sentence?: string,
}
 
export async function POST(request: Request) {
    try {
        const { userid, invitationname, invitationkey, learningType, question, answer, sentence } = (await request.json()) as BODY_LEARNING;
        const mycredentials = await credentials(userid, invitationname, invitationkey);

        if (!mycredentials.canuse)
            return new Response("Exceede usage limit", { status: 590 });
        
        let prompt          = '';
        let timer           = mycredentials.waitbefore ?? 25;
        let temperature     = 1.35;
            timer           = timer + ( timer * defmultiplier );

        switch( learningType ) {          
            case 'PartsOfSpeech':
                prompt = createQuestionForPartOfSpeech();
                break;

            case 'PrepositionsofTimeAndPlace':
                prompt = createQuestionForPrepositionOfTimeAndPlace();
                break;

            case 'SubjectVerbAgreement':
                prompt = createQuestionForSubjectVerbAgreement();
                break;

            case 'Tenses-GetQuestion':
                prompt = createQuestionForTense();
                break;
            
            case 'Tenses-CheckAnswer':
                //@ts-ignore
                prompt = checkAnswerForTense(question, sentence, answer);
                break;

            case 'Englishero-GetQuestion':
                prompt = CreateQuestionForEnglesHero();
                break;

            case 'Englishero-CheckAnswer':
                //@ts-ignore
                prompt = checkAnswerForEnglesHero(question, sentence, answer)
                break;
        }

        const InitialPrompt :Message[] = [
            {
                role:   'system',
                content: prompt
            }
        ];
        
        let stream;
        if (mycredentials.model == 'custom-api') {
            stream = await PicoXYZSteam(InitialPrompt, async (data, encoder, writer) => {
                if( learningType == 'Tenses-GetQuestion' || learningType == 'Englishero-GetQuestion') {
                    const sdata = JSON.parse(data);
                    await writer.write(encoder.encode(JSON.stringify({
                        question: sdata.question,
                        sentence: sdata.sentence,
                        tip:      sdata.tip,
                    })));
                }
                else if( learningType == 'Tenses-CheckAnswer' || learningType == 'Englishero-CheckAnswer') {
                    const sdata = JSON.parse(data);
                    await writer.write(encoder.encode(JSON.stringify({
                        isCorrect:     sdata.isCorrect,
                        reason:        sdata.reason,
                        correctAnswer: sdata.correctAnswer,
                    })));
                }
                else {
                    const sdata = JSON.parse(data);
                    await writer.write(encoder.encode(JSON.stringify({
                        question: sdata.question,
                        answer:   sdata.answer,
                        reason:   sdata.reason,
                        choices: {
                            a: sdata.choices.a,
                            b: sdata.choices.b,
                            c: sdata.choices.c,
                            d: sdata.choices.d,
                        }
                    })));
                }
            });
        }
        else 
            stream = await OpenAIStream(InitialPrompt, mycredentials.model, temperature, true, mycredentials.org, mycredentials.key, 360);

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

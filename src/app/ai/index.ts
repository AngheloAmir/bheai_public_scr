import TalkToProviderAI             from "./_provider/TalkToProvider";
import { AIRespondResult, Message } from "./type";

export type AIRequestType = 'chat_completion';

/**
 * Talk to an AI
 * 
 * @param whatProcess   what would AI function will be used. Ex: 'chat_completion'
 * @param userid        user id used to determine if that user can use the AI
 * @param prompt        initial prompt to be used
 * @param messages      array of messages to be used
 * @param sizecallback  current size of the receive text. Used for progress bar
 * @param currenttext   Current text. If you keep displaying the currenttext, it appear as if it is animated
 * @returns AIRespondResult
 * 
 * @example
 * const r =  await TalkToGPT('user123', 'you answer question: ', [
 *  {
 *      role: 'user',
 *      content: 'what is the distance between earth to sun'
 *  }],
 *  'ai/chat'
 * );
    if( !r.error )
        return r.result;
    return 'error';
 */
export default async function AI_Do(
    whatProcess    :AIRequestType,
    userid         :string,
    messages       :Message[],
    link           :string,
    additionalData :any,
    sizecallback?  :(size :number) => void,
    currenttext?   :(text :string) => void)  : Promise<AIRespondResult> {

    switch (whatProcess) {
        case 'chat_completion':
            return await TalkToProviderAI(userid, messages, link, additionalData, sizecallback ?? undefined, currenttext ?? undefined);

        default:
            return {
                result: 'invalid request',
                error:  'invalid request'
            };
    }
}

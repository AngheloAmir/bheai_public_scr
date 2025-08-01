import { AIRespondResult, Message, RequestBody_Chat } from "../type";

/**A function that use the Route "API/AI/CHAT" to communicate with the. This function handle
 * the response and return only the string (GPT reply)
 * 
 * @example
 * //example usage, asking AI to get the distance
 * const aichat = await 
 *  TalkToGPT('user123', [{role: 'user', content: 'what is the distance between earth to sun'}]);
 * 
 * //NOTE NO LONGER PROVIDE THE PROMPT BECAUSE IT IS NOT HIDDEN IN THE BACKEND
 * //NOTE THIS FUNCTION WILL APPEAR IN THE FRONT END!
 */
export default async function TalkToProvider(
    userid         :string,
    messages       :Message[],
    link           :string,
    additionalData :any,
    sizecallback?  :(size :number) => void,
    currenttext?   :(text :string) => void) :Promise<AIRespondResult> 
    {
    const controller = new AbortController();
    const body: RequestBody_Chat = {
        ...additionalData,
        messages: messages,
        userid:   userid,
    };

    const response = await fetch(link, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        signal: controller.signal,
        body: JSON.stringify(body),
    });

//check if there is an error
    let errdata :AIRespondResult = { result: 'err', error: 500};

    if(response.status == 588) {
        try {
            const r = JSON.parse( response.statusText );
            errdata.result = r.openai.code;
            errdata.error  = 588;
        }
        catch(err) {
            console.log("The error message cannot be parsed");
            alert("The message cannot be parsed")
            return errdata;
        }
        return errdata;
    }
    if(response.status == 500) 
        return {
            result: 'server-error',
            error:   500
        }
    if(response.status == 590) 
        return {
            result: 'user-limit-reach',
            error:   590
        }
    if(response.status != 200)
        return {
            result: 'unknown-error',
            error:   '' + response.status
        }

//Check if there is a response
    const data = response.body;

    if (!data) 
        return {
            result: 'gpt-not-respond',
            error:  585
        }

//Start processing the stream of data obtained
    const reader        = data.getReader();
    const decoder       = new TextDecoder();
    let done            = false;
    let aichatmessage   = "";
    while (!done) {
        const { value, done: doneReading } = await reader.read();
        done = doneReading;
        const chunkValue = decoder.decode(value);
        aichatmessage += chunkValue;

        if(sizecallback != undefined) 
            sizecallback( aichatmessage.length );
        if(currenttext != undefined) 
            currenttext( aichatmessage );
    }

    return {
        result: aichatmessage,
        data:   response.headers.get('X-Additional-Data'),
        error:  undefined
    };
}

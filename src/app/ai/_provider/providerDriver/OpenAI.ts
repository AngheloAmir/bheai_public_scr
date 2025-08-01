import { createParser, ParsedEvent, ReconnectInterval } from "eventsource-parser";
import { Message, OPENAI_MODEL } from "../../type";

/**
 * This function streams messages to the OpenAI API and returns the response.
 * 
 * @param messages Array of messages to be sent to the API
 * @param gptmodel GPT model to use for processing
 * @param temperature Temperature to use for processing. How random is the response
 * @param jsonoutput Whether to return the response in JSON format
 * @param openaiorg OpenAI organization
 * @param openaikey OpenAI API key
 * @param maxtoken Maximum number of tokens to use default to 200 token
 * @returns A Promise that resolves to the API response
 * 
 * THIS FUNCTION SHOULD NOT BE CALLED IN THE FRONT END
 */
export default async function OpenAIStream ( messages: Message[], gptmodel: OPENAI_MODEL, temperature :number, jsonoutput: boolean, openaiorg: string, openaikey :string, maxtoken = 200) {
    const res = await fetch(`https://api.openai.com/v1/chat/completions`, {
        headers: {
            "Content-Type":           "application/json",
            "Authorization":          `Bearer ${openaikey}`,
            "OpenAI-Organization":     openaiorg,
        },
        method: "POST",
        body: JSON.stringify({
            model:        gptmodel,
            messages:     messages,
            temperature:  temperature,
            stream:       true,
            max_tokens:   maxtoken,
            response_format:
                { type: jsonoutput ? "json_object" : "text" },
        }),
    });

    const encoder = new TextEncoder();
    const decoder = new TextDecoder();

    if (res.status !== 200) {
        //Error codes obtained from: https://platform.openai.com/docs/guides/error-codes/api-errors
        let textcode = '';
        switch( res.status) {
            case 401:
                textcode = '401 - Invalid Authentication';
                break;
            case 429:
                textcode = '429 - Quota exceeded';
                break;
            case 500:
                textcode = '500 - Server error';
                break;
            case 503:
                textcode = '503 - The engine is currently overloaded, please try again later';
                break;
            default:
                textcode = res.status + ' - From AI engine';
        }
        throw {
            openai: { status: res.status, code: textcode }
        };
    }

    const stream = new ReadableStream({
        async start(controller) {
            const onParse = (event: ParsedEvent | ReconnectInterval) => {
                if (event.type === "event") {
                    const data = event.data;
                    if (data === "[DONE]") {
                        controller.close();
                        return;
                    }
                    try {
                        const json = JSON.parse(data);
                        const text = json.choices[0].delta.content;
                        const queue = encoder.encode(text);
                        controller.enqueue(queue);
                    }
                    catch (e) {
                        controller.error(e);
                    }
                }
            };
            const parser = createParser(onParse);
            for await (const chunk of res.body as any) {
                parser.feed(decoder.decode(chunk));
            }
        },
    });
    return stream;
}

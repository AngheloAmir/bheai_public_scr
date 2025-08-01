export interface Message {
    role:    "system" | "user" | "assistant" | "summary";
    content: string;
}

export type OPENAI_MODEL = "gpt-3.5-turbo" | "gpt-3.5-turbo-1106" | "gpt-3.5-turbo-0125" | "custom-api";
export interface OpenAICredentials {
    org         :string;
    key         :string;
    model       :OPENAI_MODEL;

    /**Determine if the a user can still use OPEN AI API */
    canuse      :boolean;

    /**User specific functions */
    inputwordlimit?:  number;
    outputwordlimit?: number;
    waitbefore?:      number;
}

/**
 * The request body used by TalkToGPT, TalkToCohere, TalkToPico and other similar AI.
 * 
 * @example
    messages:   Message[];
    userid:     string;
    model:      string;

    const body: RequestBody_Chat = {
        messages: [
            {
                role:   'system',
                content: prompt
            },
            ...messages
        ], 
        userid: userid,
        model: gptmodel
    };
 */
export interface RequestBody_Chat {
    /**Contains all of the convosation that will be used by GPT AI */
    messages:   Message[];
    /**Contains the user id, which is used to get the API key, Org, undetify limitations, etc... */
    userid:     string;
}

/** The response by TalkToGPT, TalkToCohere, TalkToPico results and other similar AI.
 * The response text is in: res.result. res.error is true if talking to AI encounters an error.
 * See the interface to see the list of error values.
 */
export interface AIRespondResult {
    /**The response of the AI */
    result :string;

    /**The error */
    error? :  
        /**server error    (AI failed to be accessed) */
        500 |
        /**AI do not reply (AI replied with empty respond or respond in incorrect format) */
        585 |
        /**AI error        (Error related to AI provider ex: quota limit exceed, rate limit exceed...) */
        588 |
        /**user ai usage reached */
        590 |
        string;

    /**The number of token used with the prompt to the AI provider */
    tokenused? :number;

    /**A string usually returned by Cohere AI. Similar to property "result" but containing unnesassry text. Must be process before use.*/
    rawstring?  :string;

    /**Additional data */
    data?   :any;
}

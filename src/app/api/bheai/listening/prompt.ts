import { GetStringFrom } from "../lib";
import { ItServiceDeskConcern, StoryRellingEvents, areaCodes, bigSentenceCount, firstNames, lastNames, product, smallSentenceCount, usStates }       from "./arrays";

export const CreateStoryForACustomerService = () => {
    const productToUse  = GetStringFrom( product );
    const sentenceCount = smallSentenceCount();
    const firstname     = GetStringFrom( firstNames );
    const lastname      = GetStringFrom( lastNames );

    return '' +
`You are a customer in a call center and you have an issue with the product.
The product you have issue is: ${productToUse} and make a paragraph with ${sentenceCount} sentences.

Avoid using the word "Additionaly". Dont say "I am experiencing an issue".

Respond in the following format:
Hi name is ${firstname} ${lastname}, and <issue>
`;
}

export const CreateStoryForAFantasyWorld = () => {
    const sentenceCount = bigSentenceCount();

    return '' +
`You are Story Teller for a magical world and adventure.
You randomly tell a story for it.
Make it with ${sentenceCount} sentences.
Return only the story.
What would be the story?
`;
}

export const CreateStoryForAServiceDesk = () => {
    const ITconcern     = GetStringFrom( ItServiceDeskConcern);
    const sentenceCount = bigSentenceCount();

    return '' +
`You are a staff member of the company and you called the IT service help desk.
This is the senario: ${ITconcern}
What would be your random paragraph for the IT service personel?
Make sure it contains ${sentenceCount} sentences and provide the problem and the story.

Additionally, the created paragraph should avoid answering this question or may contain an answer to this question: 
As an IT Service Help Desk personnel, tell me how you can assist the staff member.
`;
}

export const CreateStoryForWordScramble = () => {
    return '' +
`You are an English teacher and you create a sentence. Make it 6 or 8 words only.
Provide only one random sentence. What is that sentence?
`;
}

export const CreateStoryForRetelling= () => {
    const sentenceCount = bigSentenceCount();

    return '' +
`You are an English teacher and you create a simple story about two people these two must not talk to each other, just a random event and story.
The story is about: ${StoryRellingEvents()}

Use word that are easy to remember and understand.
Make it with ${sentenceCount} sentences.
What is the story?
`;
}

//=============================================================================================
//=============================================================================================
export const CreateAnQuestion = (story: string) => {
    return '' +
`Based on the story, what question would you ask? The answer should be in the story.
This is the story:
${story}
`;
}

export const IsUserAnswerCorrectly = (story: string, question: string, userresponse: string) => {
    return '' +
`You are a helpful assistant.
Your goal is to check if the user's answer is correct and no need to be closely matched at lease similar to the question.
The user's answer becomes wrong if it gives an answer not in the story or if it gives an answer that is not in the question.

The answer is not case sensitive.
The user's answer name is not case sensitive.
If the grammar is wrong, provide correction; otherwise, say the grammar is correct.
Write as if you are talking to the user.
Make your response polite and shorter.

This is the story:
${story}

This is the question:
${question}

This is the user's answer to the question:
${userresponse}

This is the format of how you should respond:
Your answer is <is correct or not>. <Your additional response>. <Your opinion on the grammar>
`;
}

//=============================================================================================
//=============================================================================================
import crypto      from 'crypto';
export const createRandomNumbers = () => {
    const areacode  = GetStringFrom( areaCodes );
    const first   = crypto.randomInt(0, 10);
    const sec     = crypto.randomInt(0, 10);
    const third   = crypto.randomInt(0, 10);
    const fourth  = crypto.randomInt(0, 10);
    const fith    = crypto.randomInt(0, 10);
    const sixth   = crypto.randomInt(0, 10);

    let str  = `${areacode}${first}${sec}${third}${fourth}${fith}${sixth}`;
    let areacodeexpand = areacode.replace(/\d/g, "$& ");
        areacodeexpand = areacodeexpand + ".";
    let  phonenumber   = `${first}${sec}${third}${fourth}${fith}${sixth}`;
         phonenumber   = phonenumber.replace(/\d/g, "$& ")
    let result         = areacodeexpand + " " + phonenumber;
    result             = result.toString().replace(/0/g, "zero");       //replace 0 to ZERO as the it is pronouce as "O"

    return {
        value: str,
        read:  result
    }
}

export const createRandomAddress = () => {
    const state = GetStringFrom( usStates );
    return "" +
`Create a random county for city the state of ${state}.

Return in this format:
<city>, <county>, ${state}
`;
}

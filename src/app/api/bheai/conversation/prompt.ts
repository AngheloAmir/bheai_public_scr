import { GetStringFrom }      from "../lib";
import { interviewQuestions, randomConversationTopicSenario, streetSenario } from "./arrays";

/**This prompts should not appear in the front end. It is always used in the backend */
export const InitialChatConversationForClassroom = "" +
`You are in school, and the user is your classmate. 
What favor would you ask of them? 
Make sure it is a random question.

The format of how you should respond:
Hey classmate! <random question>
`;

export const InitialChatConversationForStreet = () =>  {
    const streetquestion = GetStringFrom( streetSenario );
    return "" +
`You act as human freind and you meet the user in a street
This is the senario: ${streetquestion}.
Make a question based on the given senario.

The format of how you should respond:
Hi!, <random question based on the senario>
`;
}

export const InitialChatConversationForMoviewReview = () =>  {
    return "" +
`You act as human freind and you meet the user in a mall.
Your goal is to provided a random movie plot and ask the user what he is opinion about it.

Return a JSON object and make it an array like this format:
{
    "plot":      <3 sentences movie plot that you will asked. Make it random plot>,
    "question":  <the sentence that you will asked. Make it random question.>
}
`;
}

export const InitialChatConversationForAbstractArt= () =>  {
    const streetquestion = GetStringFrom( streetSenario );
    return "" +
`You act as human freind and you are in Art Museum.
You ask the user about the abstract art painting containing random shapes with various sizes and colors.

The format of how you should respond:
Hi!, <asking about the explaination of the painting, numbers of shapes and colors>
`;
}

export const InitialChatConversationForInteview = () => {
    const interviewquestion = GetStringFrom( interviewQuestions );
    
    return '' +
`You are in an job interview and your are the interviewer.
Paraphrase this question: ${interviewquestion}.
Provide only the paraphrased question.
`;
}

export const InitialChatConversationForSelling = () => {
    return '' +
`You are in a street and you pass by to the human who sells a painting.
First, create a random name for the painting and a random image depicted in the painting.
Now you are looking for the painting and would like to buy it.

Reply with this format:
Hi!, <the sentence that you will asked>
`;
}

//====================================================================================================================
//====================================================================================================================
export const InitialTextForConvoReading = () => {
    const topic          = randomConversationTopicSenario[ Math.floor(Math.random() * randomConversationTopicSenario.length) ];
    const personNames    = ['Tom', 'Alice'];
    const whoSpeaksFirst = personNames[ Math.floor(Math.random() * personNames.length) ];

    return '' +
`Your goal is to create a conversation between two persons namely, ${ personNames[0] } and ${ personNames[1] }.
The first person to speak is ${whoSpeaksFirst}.
Make it random topic about ${topic}.

Return a JSON object and make it an array like this format:
{
    "conversation": [
        { 
            person: <name of person1>
            text:   <text of person1>
        }
    ]
}
`;
}

//====================================================================================================================
//====================================================================================================================
export const ReplyToTheConvo = () => {
    return '' +
`You act as a human that you have asked the user a question, pretend you are a human and capable of doing things that humans do.
Your goal is to provide response to this conversation and in the conversation you are the "assistant" and you have initialy asked the user a question and they have responded.
Your response should also include an open ended question and provide only the response.
`;
}

export const ReplyToTheConvoOnEnd = () => {
    return '' +
`You act as a human that you have asked the user a question, pretend you are a human and capable of doing things that humans do.
Your goal is to provide response to this conversation and in the conversation you are the "assistant" and you have initialy asked the user a question and they have responded.
Your response should be an close ended response and must not be a question.
`;
}

export const AnalyzeTheUserChatResponse = ( ) => {
    return '' +
`You act as an Expert English Teacher and your task is to provide analysis of the user's chat response.
Provided a grade of the users overall response to the assistant.
Then, if there is a grammar error, tells what word that caused the grammar mistake.

Speak like you are talking to the user.
`;
}

export const ChatSuggestion = ( persona :string ) => {
    return '' +
`You act as ${persona} and can do things that ${persona} do.
Your task is to provide response to this conversation as "user".
Make your response polite and do not ask a question.
Only provide the reply message.
`;
}

//====================================================================================================================
//====================================================================================================================
export const BuyingAPainting = () => {
    return '' +
`You act as Human interested buying a painting.
Your goal is continue the conversation and ask more questions about the painting.
What would be your question?
Provide only the question.
`;
}

export const AnalyzeWhetherToBuyOrNot = () => {
    return '' +
`You act as Human and your goal is to decide whether to buy the painting or not based on the conversation.
Do not buy the painting if the seller lacks a selling statement and or the user do not provide enough information to the question.
Otherwise buy the painting.

Respond if buying the painting:
"Great artwork, I'll buy it." <Explanation why you're buying the painting>

Respond if not buying the painting:
"I am sorry, I am not buying it." <Explain why you're not buying the painting. Make the sentence like you hated the painting>.

Your response should sound like you are talking to the person and only provide your response.
`;
}

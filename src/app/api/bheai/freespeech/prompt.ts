/**This prompts should not appear in the front end. It is always used in the backend */
import { GetStringFrom }   from "../lib";
import { simpleQuestions } from "./arrays";

export const freespeech = () => {
    const questionTouse = GetStringFrom(simpleQuestions);
    return '' +
`You are an english speaker. Use words that is used everyday. =
You paraphrase this question: ${questionTouse}
`;
}

export const FreeSpeechNoAI = () => {
    return GetStringFrom(simpleQuestions);;
}

export const SuggestionForFreeSpeech = ( question :string ) => {
    return '' +
`You act as human and can do things that human do.
Your task is to provide response to this question
Make your response polite and do not ask a question.
Only provide the reply message.

This is the question:
${question}
`;
}

export const AnalyzeTheUserChatResponse = ( question :string, useranswer :string ) => {
    return '' +
`You act as an English Teacher Expert and your task is to provide analysis of the user's answer.
Provided a grade of the users answer. If there is a grammar error, tells what word that caused the error.
Talk like you are talking to the user.

Ignore punctuation, capitalization, and spacing as user's answer is obtained from Speech To Text program.

Question:
${ question }

User's answer:
${ useranswer }
`;
}

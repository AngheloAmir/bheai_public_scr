import crypto from 'crypto';
import { GetStringFrom } from '../lib';

export const createQuestionForPartOfSpeech =  () => {
    const PartOfSpeech = [
        "Adjectives",
        "Conjunctions",
        "Prepositions",
        "Adverbs",
        "Verbs"
    ]
    const POS = GetStringFrom( PartOfSpeech);

    return "" + 
`You are an English teacher and your task is to create a question with a sentence with a missing word that will be the answer and a blank with 4 choices.
The missing word and the question in the sentence should be about ${POS}
Make sure that the blank word is in one of the choices and same as the answer.

Return a JSON object with the following format:
{
    "question": <A Question about ${POS} and a Sentence with blank word>,
    "answer": <the correct answer in the question must be a word and matches with one of the choices>,
    "choices": {
        "a": <choice a word>,
        "b": <choice b word>,
        "c": <choice c word>,
        "d": <choice d word>
    }
    "reason": <why the answer is correct and why the answer is ${POS}>
}
`;
}

export const createQuestionForPrepositionOfTimeAndPlace =  () => {
    return "" + 
`You are an English teacher and your task is to create a question with a sentence with a missing word that will be the answer and a blank with 4 choices.
The missing word and the question in the sentence should be about prepositions of time and place
Make sure that the blank word is in one of the choices and same as the answer.

Return a JSON object with the following format:
{
    "question": <A Question about Prepositions of time and place and a Sentence with blank word>,
    "answer": <the correct answer in the question must be a word and matches with one of the choices>,
    "choices": {
        "a": <choice a word>,
        "b": <choice b word>,
        "c": <choice c word>,
        "d": <choice d word>
    }
    "reason": <why the answer is correct and why the answer is a prepositions of time and place>
}
`;
}

export const createQuestionForSubjectVerbAgreement =  () => {
    return "" + 
`You are an English teacher and your task is to create a question with a sentence with a missing word that will be the answer and a blank with 4 choices.
The missing word and the question in the sentence should be about Subject Verb Agreement
Make sure that the blank word is in one of the choices and same as the answer.

Return a JSON object with the following format:
{
    "question": <A Question about Subject Verb Agreement and a Sentence with blank word>,
    "answer": <the correct answer in the question must be a word and matches with one of the choices>,
    "choices": {
        "a": <choice a word>,
        "b": <choice b word>,
        "c": <choice c word>,
        "d": <choice d word>
    }
    "reason": <why it is correct and why it is Subject Verb Agreement>
}
`;
}


export const createQuestionForTense =  () => {
    const catergory = [
        { 
            cat: 'present tense, past tense or future tense',
            qa : 'present, past and future tense'
        },
        { 
            cat: 'present continuous tense, past continuous tense or future continuous tense',
            qa : 'present continuous, past continuous and future continuous tense'
        },
        { 
            cat: 'present perfect tense, past perfect tense or future perfect tense',
            qa : 'present perfect, past perfect and future perfect tense'
        },
    ]

    const index = crypto.randomInt(0, catergory.length );

    return '' +
`You are an English teacher and your task is to create a ${catergory[index].cat} sentence that can be converted to ${catergory[index].qa}.
Provide only the sentence and nothing else.

Return a JSON object with the following format:
{
    "question": <"Convert the sentence from: " original sentence tense ", to: " choose tense for the original sentence>,
    "sentence": <sentence>,
    "tip": <the description of tense and give an example not related to the original sentence>
}
`;
}

export const checkAnswerForTense = (question :string, sentence :string, useranswer :string) => {
    return '' +
`You are an English teacher and your task is to check if the answer is correct for the tense.
The user answer does not to be case sensitive and does not be similar to the original sentence.

This is the question:
${question}

This is the sentence to be converted:
${sentence}

This is the user answer:
${useranswer}

Return a JSON object with the following format:
{
    "isCorrect": <true or false>
    "reason": <reason for the answer being wrong>
    "correctAnswer": <your recomenended correct answer>
}
`;
}

export const CreateQuestionForEnglesHero = () => {
    return '' +
`You are an English teacher and your task is to create a Tagalog Sentence that can be converted to English.
Make the sentence random events, senario or maybe about selling a product.
Make it two sentence.

Return a JSON object with the following format:
{
    "question": <question about converting the setence to English>,
    "sentence": <sentence>,
}
`;
}

export const checkAnswerForEnglesHero  = (question :string, sentence :string, useranswer :string) => {
    return '' +
`You are an English teacher and your task is to check if the answer is correctly translated from Tagalog to English
The user answer does not to be case sensitive and does not be similar to the original sentence.

This is the question:
${question}

This is the sentence to be converted:
${sentence}

This is the user answer:
${useranswer}

Return a JSON object with the following format:
{
    "isCorrect": <true or false>
    "reason": <reason for the answer being wrong>
    "correctAnswer": <your recomenended correct answer>
}
`;
}

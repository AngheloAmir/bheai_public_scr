import { GetStringFrom } from "../lib";
import { randomSentences, tongueTwistersSentences } from "./arrays";

export const toungeTwister = () => {
    return GetStringFrom( tongueTwistersSentences );
}

export const RandomSentences = () => {
    return GetStringFrom( randomSentences );
}

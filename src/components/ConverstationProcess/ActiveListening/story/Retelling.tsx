import { Image }  from "@nextui-org/react";
import StartStoryTelling    from "../subcomponents/StartStoryTelling";
import { Props } from "..";

export default function Retelling({getResponseFromAI} :Props ) {
    async function ReturnAStory() {
        return await getResponseFromAI('ReTelling', 'Story');
    }
 
    async function ReturnAQuestion() {
        return "In your own words, re-tell the story you just heard.";
    }

    async function UserAnswerRate(story :string, question :string, answer :string) {
        return await getResponseFromAI('ReTelling', 'CheckAnswer', story, question, answer);
    }
 
    return (
        <div>
            <StartStoryTelling
                storyFunction={ ReturnAStory }
                storyQuestion={ ReturnAQuestion }
                UserAnswerRate={ UserAnswerRate }
                splitWordsWhenRead={ false }
            >
                <Image
                    alt="stage 1"
                    width={500}
                    className="rounded-xl object-contain mx-auto mt-5"
                    src="/listening/repeat.jpg"
                />
            </StartStoryTelling> 
        </div>
    )
}

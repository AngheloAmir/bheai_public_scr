import { Image }  from "@nextui-org/react";
import StartStoryTelling    from "../subcomponents/StartStoryTelling";
import { Props } from "..";

export default function FantasyWorldStory({getResponseFromAI} :Props ) {
    async function ReturnAStory() {
        return await getResponseFromAI('FantansyStory', 'Story');
     }
 
    async function ReturnAQuestion(story :string) {
        return await getResponseFromAI('FantansyStory', 'CreateQuestion', story);
    }

    async function UserAnswerRate(story :string, question :string, answer :string) {
        return await getResponseFromAI('FantansyStory', 'CheckAnswer', story, question, answer);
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
                    src="/listening/story_fantasy.jpg"
                />    
            </StartStoryTelling> 
        </div>
    )
}

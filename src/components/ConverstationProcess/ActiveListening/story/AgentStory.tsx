import { Image } from "@nextui-org/react";
import { Props } from "..";
import StartStoryTelling   from "../subcomponents/StartStoryTelling";

export default function AgentStory({getResponseFromAI} :Props ) {
    async function ReturnAStory() {
       return await getResponseFromAI('CallAgent', 'Story');
    }

    async function ReturnAQuestion(story :string) {
        return "Paraphrase what the customer said, include the name of the customer."
    }

    async function UserAnswerRate(story :string, question :string, answer :string) {
        return await getResponseFromAI('CallAgent', 'CheckAnswer', story, question, answer);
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
                    src="/listening/story_agent.jpg"
                />   
            </StartStoryTelling> 
        </div>
    )
}

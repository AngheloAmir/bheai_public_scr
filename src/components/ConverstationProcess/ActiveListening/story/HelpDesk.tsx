import { Image }  from "@nextui-org/react";
import StartStoryTelling    from "../subcomponents/StartStoryTelling";
import { Props } from "..";

export default function HelpDesk({getResponseFromAI} :Props ) {
    async function ReturnAStory() {
        return await getResponseFromAI('ITServiceDesk', 'Story');
    }
 
    async function ReturnAQuestion(story :string) {
        return "As an IT Service Help Desk personnel, tell me how you can assist the staff member.";
    }

    async function UserAnswerRate(story :string, question :string, answer :string) {
        return await getResponseFromAI('ITServiceDesk', 'CheckAnswer', story, question, answer);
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
                    src="/listening/story_servicedesk.jpg"
                />
            </StartStoryTelling> 
        </div>
    )
}

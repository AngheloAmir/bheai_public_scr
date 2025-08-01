import { Image }  from "@nextui-org/react";
import StartStoryTelling  from "../subcomponents/StartStoryTelling";
import { Props } from "..";

export default function Scramble({getResponseFromAI} :Props ) {
    function addPeriodAfterTwoWords(sentence :string) {
        var words = sentence.split(" ");
        var modifiedWords = [];
        for (var i = 0; i < words.length; i++) {
            modifiedWords.push(words[i]);
            if ((i + 1) % 2 === 0) {
                modifiedWords.push(".");
            }
        }
        var modifiedSentence = modifiedWords.join(" ");
        return modifiedSentence;
    }

    function randomize(sentence :string) {
        var words = sentence.split(".");
        for (var i = words.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var temp = words[i];
            words[i] = words[j];
            words[j] = temp;
        }
        var modifiedSentence = words.join(".");
        return modifiedSentence;
    }

    async function ReturnAStory() {
        const theCorrectSentence = await getResponseFromAI('WordScramble', 'Story');
        const withPeriod         = addPeriodAfterTwoWords( theCorrectSentence );
        const jumbled            = randomize( withPeriod );

        // console.log( theCorrectSentence );
        // console.log( withPeriod );
        // console.log( jumbled );

        return jumbled;
    }
 
    async function ReturnAQuestion() {
        return "Arrange the words into their proper order.";
    }

    async function UserAnswerRate(story :string, question :string, answer :string) {
        return await getResponseFromAI('WordScramble', 'CheckAnswer', story, question, answer);
    }

    return (
        <div>
            <StartStoryTelling
                storyFunction={ ReturnAStory }
                storyQuestion={ ReturnAQuestion }
                UserAnswerRate={ UserAnswerRate }
                splitWordsWhenRead={ true }
            >
                <Image
                    alt="stage 1"
                    width={500}
                    className="rounded-xl object-contain mx-auto mt-5"
                    src="/listening/scramble.jpg"
                />
            </StartStoryTelling> 
        </div>
    )
}

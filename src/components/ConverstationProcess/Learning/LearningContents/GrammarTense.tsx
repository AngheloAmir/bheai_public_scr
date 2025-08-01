import useProgressState from "@/src/appcontext/dailyprogression";
import { TENSEINTRO }     from "../Data/grammar";
import TextAnswerQuestion from "./components/TextAnswerQuestion";

export default function GrammarTense () {
    const learning        = useProgressState.use.learning();
    const setLearning     = useProgressState.use.setLearning();
    const saveProgression = useProgressState.use.saveProgression();
    
    return (
        <TextAnswerQuestion
            intro={TENSEINTRO}
            linkPath="api/bheai/learning"
            dataSubmitOnGetQuestion={{
                learningType: 'Tenses-GetQuestion'
            }}
            dataSubmitOnCheckAnswer={{
                learningType: 'Tenses-CheckAnswer'
            }}
            onSaveProgression={() => {
                setLearning({
                    ...learning,
                    tense: learning.tense + 1
                });
                saveProgression();
            }}
        />
    )
}

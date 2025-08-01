import useProgressState from "@/src/appcontext/dailyprogression";
import { ENGLESHERO }     from "../Data/grammar";
import TextAnswerQuestion from "./components/TextAnswerQuestion";

export default function GrammarEngles () {
    const learning        = useProgressState.use.learning();
    const setLearning     = useProgressState.use.setLearning();
    const saveProgression = useProgressState.use.saveProgression();
    
    return (
        <TextAnswerQuestion
            intro={ENGLESHERO}
            linkPath="api/bheai/learning"
            dataSubmitOnGetQuestion={{
                learningType: 'Englishero-GetQuestion'
            }}
            dataSubmitOnCheckAnswer={{
                learningType: 'Englishero-CheckAnswer'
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

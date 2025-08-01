import useProgressState from "@/src/appcontext/dailyprogression";
import { PREPOFTIMEINTRO }     from "../Data/grammar";
import MultipleChoiceContainer from "./components/MultipleChoiceContainer";

export default function GrammarPartOfSpeech () {
    const learning        = useProgressState.use.learning();
    const setLearning     = useProgressState.use.setLearning();
    const saveProgression = useProgressState.use.saveProgression();

    return (
        <MultipleChoiceContainer
            intro={PREPOFTIMEINTRO}
            onSaveProgression={() => {
                setLearning({
                    ...learning,
                    preposition: learning.preposition + 1
                });
                saveProgression();
            }}

            linkPath="api/bheai/learning"
            dataSubmit={{
                learningType: "PrepositionsofTimeAndPlace"
            }}
        />
    )
}

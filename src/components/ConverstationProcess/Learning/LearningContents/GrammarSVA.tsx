import useProgressState        from "@/src/appcontext/dailyprogression";
import { SUBVERBAGREEMENT }    from "../Data/grammar";
import MultipleChoiceContainer from "./components/MultipleChoiceContainer";

export default function GrammarSVA () {
    const learning        = useProgressState.use.learning();
    const setLearning     = useProgressState.use.setLearning();
    const saveProgression = useProgressState.use.saveProgression();

    return (
        <MultipleChoiceContainer
            intro={SUBVERBAGREEMENT}
            onSaveProgression={() => {
                setLearning({
                    ...learning,
                    partofspeech: learning.partofspeech + 1
                });
                saveProgression();
            }}

            linkPath="api/bheai/learning"
            dataSubmit={{
                learningType: 'SubjectVerbAgreement'
            }}
        />
    )
}

import useProgressState from "@/src/appcontext/dailyprogression";
import GridSelection from "../../_subcomponet/GridSelection";
import { BookType, Pin, Hourglass, Album, NotebookPen } from "lucide-react";
import SelectionItem from "../../_subcomponet/SelectionItem";

interface Props {
    setWhatToLearn: (learn: number) => void;
}

export default function Grammars(props :Props) {
    const learning = useProgressState.use.learning();
    
    return (
        <div>
            <h1 className="w-full text-center mt-3">Grammar Quiz Practice</h1>

            <GridSelection>
                <SelectionItem
                    title="Parts of Speech"
                    className="animate-fadeIn"
                    onChoose={() => {
                        props.setWhatToLearn(3);
                    }}
                    progression={{
                        value:    learning.partofspeech,
                        maxValue: learning.partofspeechmax,
                        label:    "Scored Made",
                    }}
                >
                    <BookType /> Learn and Practice
                </SelectionItem>

                <SelectionItem
                    title="Prepositions"
                    className="animate-fadeIn"
                    onChoose={() => {
                        props.setWhatToLearn(5);
                    }}
                    progression={{
                        value:    learning.preposition,
                        maxValue: learning.prepositionmax,
                        label:    "Scored Made",
                    }}
                >
                    <Hourglass />  Learn and Practice
                </SelectionItem>

                <SelectionItem
                    title="Subject-Verb Agreement"
                    className="animate-fadeIn"
                    onChoose={() => {
                        props.setWhatToLearn(7);
                    }}
                    progression={{
                        value:    learning.subjectverbagger,
                        maxValue: learning.subjectverbaggermax,
                        label:    "Scored Made",
                    }}
                >
                    <Pin /> Learn and Practice
                </SelectionItem>

                <SelectionItem
                    title="Rewrite Sentence Tenses"
                    className="animate-fadeIn"
                    onChoose={() => {
                        props.setWhatToLearn(4);
                    }}
                    progression={{
                        value:    learning.tense,
                        maxValue: learning.tensemax,
                        label:    "Scored Made",
                    }}
                >
                    <NotebookPen /> Learn and Practice
                </SelectionItem>

                <SelectionItem
                    title="Engles-Hero"
                    className="animate-fadeIn"
                    onChoose={() => {
                        props.setWhatToLearn(6);
                    }}
                    progression={{
                        value:    learning.tense,
                        maxValue: learning.tensemax,
                        label:    "Scored Made",
                    }}
                    color="warning"
                >
                    <Album /> Tagalog To English
                </SelectionItem>
            </GridSelection>

        </div>
    );
}  

import useProgressState from "@/src/appcontext/dailyprogression";
import { Globe } from "lucide-react";
import GridSelection from "../../_subcomponet/GridSelection";
import SelectionItem from "../../_subcomponet/SelectionItem";

interface Props {
    setWhatToLearn: (learn: number) => void;
}

export default function USGeography(props :Props) {
    const learning = useProgressState.use.learning();
    
    return (
        <div>
            <h1 className="w-full text-center mt-3">USA State (No AI)</h1>

            <GridSelection>
                <SelectionItem
                    title="Abbreviations"
                    className="animate-fadeIn"
                    onChoose={() => {
                        props.setWhatToLearn(1);
                    }}
                    progression={{
                        value:    learning.usabbr,
                        maxValue: learning.usabbrmax,
                        label:    "Scored Made",
                    }}
                >
                    <Globe /> Learn and Practice
                </SelectionItem>

                <SelectionItem
                    title="Geography"
                    className="animate-fadeIn"
                    onChoose={() => {
                        props.setWhatToLearn(2);
                    }}
                    progression={{
                        value:    learning.usgeo,
                        maxValue: learning.usgeomax,
                        label:    "Scored Made",
                    }}
                >
                    <Globe /> Learn and Practice
                </SelectionItem>
            </GridSelection>

        </div>
    )
}
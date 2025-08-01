import { Card, CardHeader} from "@nextui-org/react";
import USGeography   from "./SelectWhatToLearn/USGeography";
import Grammars      from "./SelectWhatToLearn/Grammars";

interface Props {
    setWhatToLearn: (learn: number) => void;
}

export default function SelectWhatToLearn(props :Props) {
    return (
        <div className="pb-5">
            <Card className="w-11/12 mx-auto mt-4">
                <CardHeader className="flex-col items-start w-full ">
                    <h1 className="w-full text-center">What To Learn</h1>
                </CardHeader>
            </Card> 
            <USGeography
                setWhatToLearn={props.setWhatToLearn}
            />
            <Grammars
                setWhatToLearn={props.setWhatToLearn}
            />
        </div>
    );
}

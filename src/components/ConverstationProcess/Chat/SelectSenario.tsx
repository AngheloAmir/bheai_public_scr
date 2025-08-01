import useConversationState from "@/src/appcontext/conversation";
import { Card, CardHeader}  from "@nextui-org/react";
import { BookOpenCheck, Building2, Clapperboard, Compass, GraduationCap, Palette, Image } from "lucide-react";
import SelectionItem from "../_subcomponet/SelectionItem";
import GridSelection from "../_subcomponet/GridSelection";
import SelectionGridItem from "../_subcomponet/SelectionGridItem";

interface Props {
    setSenario: (senario: number) => void;
}

export default function SelectSenario(props :Props) {
    const { clear } = useConversationState();
    
    return (
        <div className="pb-5">
            <Card className="w-11/12 mx-auto mt-3">
                <CardHeader className="flex-col items-start w-full ">
                    <h1 className="w-full text-center">Select A Senario</h1>
                </CardHeader>
            </Card>

            <SelectionItem
                onChoose={() => props.setSenario(4)}
                title="Practice Static Conversation"
                //titleSuffix="(No AI)"
                //titleSuffixColor="easy"
                color="warning"
                description="Engage in structured, pre-set conversations without AI assistance. Ideal for rehearsing dialogues and practicing consistency."
            >
                <BookOpenCheck /> Practice
            </SelectionItem>

            <GridSelection>
                <SelectionGridItem
                    onChoose={() => {
                        props.setSenario(1);
                    }}
                    title="School"
                    titleSuffix="(Easy)"
                    titleSuffixColor="easy"
                    color="primary"
                    description="Your classmate asks for a favor. What is your response?"
                >
                    <GraduationCap /> Lets Go 
                </SelectionGridItem>

                <SelectionGridItem
                    onChoose={() => props.setSenario(5)}
                    title="Park"
                    titleSuffix="(Easy)"
                    titleSuffixColor="easy"
                    color="primary"
                    description="You meet your freind at the park and it asked something."
                >
                    <Compass /> Lets Go
                </SelectionGridItem>

                <SelectionGridItem
                    onChoose={() => props.setSenario(2)}
                    title="Sell A Painting "
                    titleSuffix="(Medium)"
                    titleSuffixColor="normal"
                    color="primary"
                    description="A tourist passed by and seemed interested in buying your painting. Can you sell it?"
                >
                    <Palette /> Sold!
                </SelectionGridItem>

                <SelectionGridItem
                    onChoose={() => props.setSenario(3)}
                    title="Job Interview"
                    titleSuffix="(Medium)"
                    titleSuffixColor="normal"
                    color="primary"
                    description="Imagine you are applying for your dream job and this is the Job Interview."
                >
                    <Building2 /> Ready!
                </SelectionGridItem>

                <SelectionGridItem
                    onChoose={() => props.setSenario(6)}
                    title="Movie Review"
                    titleSuffix="(Special)"
                    titleSuffixColor="normal"
                    color="primary"
                    description="Your friend asks about the movie based on the plot. What is your opinion?"
                >
                    <Clapperboard /> Reviewer
                </SelectionGridItem>

                <SelectionGridItem
                    onChoose={() => props.setSenario(7)}
                    title="Abstract Art"
                    titleSuffix="(Special)"
                    titleSuffixColor="normal"
                    color="primary"
                    description="You are in an art museum, and your friend asked about the interpretation of abstract art"
                >
                    <Image /> Interesting
                </SelectionGridItem>


            </GridSelection>
        </div>
    );
}

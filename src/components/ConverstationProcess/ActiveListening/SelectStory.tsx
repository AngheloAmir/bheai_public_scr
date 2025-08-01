import useConversationState from "@/src/appcontext/conversation";
import { Card, CardHeader, CardFooter, Button} from "@nextui-org/react";
import { FileDigit, FlaskConical, MessageSquareQuote, Network, Phone, Swords } from "lucide-react";
import GridSelection     from "../_subcomponet/GridSelection";
import SelectionGridItem from "../_subcomponet/SelectionGridItem";

interface Props {
    setSenario: (senario: number) => void;
}

export default function SelectStory(props :Props) {
    const { clear } = useConversationState();
    
    return (
        <div className="pb-5">
            <Card className="w-11/12 mx-auto mt-4">
                <CardHeader className="flex-col items-start w-full ">
                    <h1 className="w-full text-center">Select A Story</h1>
                </CardHeader>
            </Card> 

            <Card className="w-10/12 mx-auto mt-4 animate-fadeIn">
                <CardHeader className="flex-col items-start w-full">
                    <h1 className="w-full text-center">Numbers and Address <b style={{color: '#00ff00'}}>(Basic)</b></h1>
                </CardHeader>
                <CardFooter className="-mt-3">
                    <Button className="w-full" color="warning" onClick={() => {
                        props.setSenario(4);
                    }}>
                        <FileDigit />  Ready!
                    </Button>
                </CardFooter>
            </Card>

            <GridSelection>
                <SelectionGridItem
                    onChoose={() => {
                        props.setSenario(2);
                    }}
                    title="Call Center Agent"
                    titleSuffix="(Easy)"
                    titleSuffixColor="easy"
                    color="primary"
                    description="You are in a call center, and the AI is the customer then paraphrase it."
                >
                    <Phone />  Ready!
                </SelectionGridItem>
                
                <SelectionGridItem
                    onChoose={() => {
                        props.setSenario(5);
                    }}
                    title="Phrases Scramble "
                    titleSuffix="(Medium)"
                    titleSuffixColor="normal"
                    color="primary"
                    description="The AI will tell phrases and you need to arrange them properly"
                >
                    <FlaskConical />  Ready!
                </SelectionGridItem>

                <SelectionGridItem
                    onChoose={() => {
                        props.setSenario(6);
                    }}
                    title="Story Retelling"
                    titleSuffix="(Hard)"
                    titleSuffixColor="hard"
                    color="primary"
                    description="The AI will tell a story and you need to retell it"
                >
                    <MessageSquareQuote />  Ready!
                </SelectionGridItem>

                <SelectionGridItem
                    onChoose={() => {
                        props.setSenario(1);
                    }}
                    title="Fantasy World"
                    titleSuffix="(Hard)"
                    titleSuffixColor="hard"
                    color="primary"
                    description="The AI will tell a fantasy story, and you need to answer the questions."
                >
                    <Swords /> {"Let's Go!"}
                </SelectionGridItem>

            </GridSelection>

            <Card className="w-10/12 mx-auto mt-4 animate-fadeIn">
                <CardHeader className="flex-col items-start w-full">
                <h1 className="w-full text-center">IT Help Desk <b style={{color: 'gold'}}>(Expert Only)</b></h1>
                    <p className="mt-2"> Imagine you work as an IT help desk and the AI encounters a problem. How can you assist the AI? </p>
                </CardHeader>
                <CardFooter>
                    <Button className="w-full" color="primary" onClick={() => {
                        props.setSenario(3);
                    }}>
                        <Network /> Ready!
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}

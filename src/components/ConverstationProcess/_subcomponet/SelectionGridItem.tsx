import useConversationState from "@/src/appcontext/conversation";
import { Card, CardHeader, CardFooter, Button, CardBody, Progress } from "@nextui-org/react"

interface Props {
    children?: React.ReactNode;
    onChoose: () => void;
    title:  string;
    titlePrefix?: string;
    titleSuffix?: string;
    titleSuffixColor?: "easy" | "normal" | "hard" | "expert";
    description?: string;
    color? :"success" | "default" | "primary" | "secondary" | "warning" | "danger" | undefined
}

export default function SelectionGridItem(props  :Props) {
    const timerBeforeNewAIRequest = useConversationState.use.timerBeforeNewAIRequest();
    
    function whatColor() {
        switch(props.titleSuffixColor) {
            case "easy":
                return "text-green-500";
            case "normal":
                return "text-yellow-500";
            case "hard":
                return "text-red-500";
            case "expert":
                return "text-blue-500";
        }
    }

    return (
        <Card className="animate-fadeIn">
            <CardHeader className="flex-col items-start w-full">
                <h1 className="w-full text-center"> 
                    { props.titlePrefix && <b className="text-yellow-500"> { props.titlePrefix } </b> }
                    { props.title }
                    { props.titleSuffix &&
                        <b className={whatColor()}> { props.titleSuffix } </b>
                    }
                </h1>
            </CardHeader>

            { props.description &&  <CardBody className="-mt-3 w-full" style={{height: 'auto', padding: '8px 12px'}}>
                <p className="w-full text-center"> { props.description } </p>
            </CardBody>
            }

            <CardFooter className="-mt-2">
                <Button 
                    className="w-full"
                    color={ props.color ?? 'primary' }
                    isDisabled={timerBeforeNewAIRequest > 0 }
                    onClick={props.onChoose}>
                    {
                        props.children
                    }
                </Button>
            </CardFooter>
        </Card>
    )
}

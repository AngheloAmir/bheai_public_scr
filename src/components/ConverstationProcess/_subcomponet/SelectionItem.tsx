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
    className?:   string;
    color? :"success" | "default" | "primary" | "secondary" | "warning" | "danger" | undefined
    progression?: {
        label: string;
        value: number;
        maxValue: number;
    }
}

export default function SelectionItem(props  :Props) {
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
        <Card className={props.className ?? "w-10/12 mx-auto mt-4 animate-fadeIn"}>
                <CardHeader className="flex-col items-start w-full">
                    <h1 className="w-full text-center"> 
                        { props.titlePrefix && <b className="text-yellow-500"> { props.titlePrefix } </b> }
                        { props.title }
                        { props.titleSuffix &&
                            <b className={whatColor()}> { props.titleSuffix } </b>
                        }
                    </h1>
                    { props.description && <p className="w-full text-center"> { props.description } </p> }
                </CardHeader>

                { props.progression &&
                    <CardBody className="-mt-5">
                        <Progress
                            radius="full"
                            classNames={{
                                base:       "max-w-md",
                                indicator:  props.progression.value >= props.progression.maxValue ? "bg-gradient-to-r from-green-500 to-green-500" : "bg-gradient-to-r from-red-500 to-green-500",
                                label:      "ml-1 text-foreground/50",
                                value:      "mr-1 text-foreground/50",
                            }}
                            label={props.progression.label}
                            value={props.progression.value}
                            maxValue={props.progression.maxValue}
                            showValueLabel={ true}
                        />
                </CardBody>
                }

                <CardFooter>
                    <Button 
                        className={ "w-full -mt-3"}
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

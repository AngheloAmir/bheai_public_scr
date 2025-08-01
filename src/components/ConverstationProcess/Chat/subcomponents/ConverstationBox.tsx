//import useChromeAndroidDetector from "@/lib/useChromeAndroidDetector";
import useConversationState     from "@/src/appcontext/conversation";
import { Card, CardBody, CardFooter, Image }       from "@nextui-org/react";
import { useEffect }            from "react";

interface Props {
    imagelink:string
    initialMessageOnStart? :string;
    children?: JSX.Element
}

export default function ConverstationBox( { imagelink, initialMessageOnStart, children } :Props) {
    const { conversationHistory } = useConversationState();
    //const isChromeAndroid         = useChromeAndroidDetector();
    
    useEffect(() => {
        const d = document.getElementById('conversationContainer');
        d?.scrollTo(0, d.scrollHeight);
    }, [conversationHistory.length])

    let height = '';
    //if(isChromeAndroid)
    //    height = 'calc(99vh - 64px - 64px - 50px - 40px - 24px - 56px)';
    //else
        height = 'calc(99vh - 64px - 64px - 50px - 40px - 24px)';

    return (
        <div id="conversationContainer" style={{height: height, overflow: 'scroll'}}>
            { initialMessageOnStart && 
                <Card className="mt-3 mx-auto w-11/12">
                    <CardBody>
                        <p> { initialMessageOnStart } </p>
                    </CardBody>
                </Card>
            }

            { children && children }

            {
                conversationHistory.map((message, index) => {
                    if(index == 0) return (
                        <Card key={index} className="mt-3 mx-auto w-11/12">
                            <CardBody className="flex flex-row justify-between">
                                <Image src={imagelink}/>
                                <p className="w-9/12 ml-5"> {message.content} </p>
                            </CardBody>
                        </Card>
                    )

                    else if(message.role == 'assistant') return (
                        <Card key={index} className="w-11/12 mt-3 ml-2">
                            <CardBody>
                                <p>
                                    {message.content}
                                </p>
                            </CardBody>
                        </Card>
                    )
                    else if(message.role == 'user') return (
                        <Card key={index} className="w-11/12 mt-3 ml-6" style={{ backgroundColor: '#0070f3' }}>
                            <CardBody>
                                <p>
                                    {message.content}
                                </p>
                            </CardBody>
                        </Card>
                    )

                    else if(message.role == 'summary') return (
                        <Card key={index} className="w-11/12 mt-3 ml-2">
                            <CardBody>
                                <p style={{color: '#0070f3'}}> <b>Summary: </b></p>
                                <p> { message.content } </p>
                            </CardBody>
                        </Card>
                    )
                    
                })
            }
        </div>
    )
}

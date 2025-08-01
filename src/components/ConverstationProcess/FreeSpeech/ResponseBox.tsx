//import useChromeAndroidDetector from "@/lib/useChromeAndroidDetector";
import useConversationState     from "@/src/appcontext/conversation";
import { Card, CardHeader }     from "@nextui-org/react";
import { useEffect }  from "react";
import { MIMUMWORDS } from "./data";

export default function ResponseBox( {wordcount, setwordcount} :any) {
    const { textToSend, activeListeningQuestion, convoHasEnded, activeListeningAnswer } = useConversationState();
    //const isChromeAndroid = useChromeAndroidDetector();
    
    useEffect(() => {
        const d = document.getElementById('conversationContainer');
        d?.scrollTo(0, d.scrollHeight);

        if(textToSend.length > 1) {
            const count = textToSend.trim().split(' ').length;
            setwordcount(count);
        }
    }, [textToSend, convoHasEnded])

    let height = '';
    //if(isChromeAndroid)
    //    height = 'calc(99vh - 64px - 64px - 50px - 40px - 24px - 56px)';
    //else
        height = 'calc(99vh - 64px - 64px - 50px - 40px - 24px)';

    return (
        <div id="conversationContainer" style={{height: height, overflow: 'scroll'}}>
            <Card className="w-11/12 mx-auto mt-5">
                <CardHeader>
                    <p>
                        <b style={{color: '#0070f3'}} className="text-center">Question: </b>
                        <br />
                        { activeListeningQuestion.length <= 1 ? '...loading...' : activeListeningQuestion }
                    </p>
                </CardHeader>
            </Card>

            <Card className="w-11/12 mx-auto mt-5">
                <CardHeader>
                    <p>
                        { wordcount < MIMUMWORDS && !convoHasEnded ?
                            <b style={{color: 'red'}} className="text-center"> Add More Words To Your Response: </b>
                            :
                            <b style={{color: 'lightgreen'}} className="text-center">Your Response: </b>
                        }
                        <br />
                        { textToSend }
                    </p>
                </CardHeader>
            </Card>

            { convoHasEnded &&
                <Card className="w-11/12 mx-auto mt-5">
                <CardHeader>
                    <p>
                        <b style={{color: '#0070f3'}} className="text-center">AI Summary: </b>
                        <br />
                        { activeListeningAnswer.length <= 1 ? '...loading...' : activeListeningAnswer }
                    </p>
                </CardHeader>
             </Card>
            }
        </div>
    )
}

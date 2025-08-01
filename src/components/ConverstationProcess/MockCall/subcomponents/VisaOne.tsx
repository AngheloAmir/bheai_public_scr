import { Card, CardBody, CardHeader } from "@nextui-org/react";
import { useEffect, useState } from "react";
import useMockCallState        from "../context";
import useConversationState    from "@/src/appcontext/conversation";

interface Props {
    children?: React.ReactNode;
    companyname :string;
}

export default function VisaOne(props :Props) {
    const  textToSend  = useConversationState.use.textToSend();
    const { isCallPickup, calltimer, callflow } = useMockCallState();
    const [timevalue , setTimevalue] = useState('');

    useEffect(() => {
        const minutes = Math.floor(calltimer / 60);
        const remainingSeconds = calltimer % 60;
        const formattedSeconds = remainingSeconds < 10 ? "0" + remainingSeconds : remainingSeconds;
        setTimevalue(`${minutes}:${formattedSeconds}`);
    }, [calltimer])

    return (
       <Card className="mt-5 w-11/12 mx-auto">
            <CardHeader className="flex flex-row justify-between">
                <h1 className="flex-1">BisSack One</h1>
                <h1 className="flex-end">
                    <b className="text-yellow-500"> { props.companyname } </b>
                </h1>
            </CardHeader>

            { isCallPickup && 
                <CardBody className="-mt-5 w-11/12 mx-auto">
                    <div className="flex flex-row justify-between">
                        <p className="flex-1"> 
                            <b className=" text-blue-500 ">Time: </b>
                        </p> 
                        <p className="flex-end"> {timevalue} </p>
                    </div>

                    {  callflow != 'none' && 
                        <div className="flex flex-row justify-between">
                            <p className="flex-1"> 
                                <b className=" text-blue-500 "> Call Process: </b>
                            </p> 
                            <p className="flex-end"> {callflow} </p>
                        </div>
                    }
                    
                    <h1 className="text-center text-blue-500">
                        Message to Customer
                    </h1>
                    <p className="text-center">
                        { textToSend }
                    </p>
                </CardBody>
            }

          <CardBody className="mt-3">
            { props.children }
          </CardBody>
       </Card>
    )
}

import useConversationState     from "@/src/appcontext/conversation";
import { Card, CardHeader, CardFooter, Button, useDisclosure, Badge} from "@nextui-org/react";
import { useEffect, useState }  from "react";
import useMockCallState         from "./context";
import { BadgeDollarSign, Car, CreditCard, MonitorDot, NotebookTabs, ScrollText } from "lucide-react";
import CompanyDetails  from "./CompanyDetails";
import { AccountType } from "@/src/app/api/bheai/mockcall/route";

export default function SelectAccount() {
    const {isOpen, onOpen, onOpenChange} = useDisclosure();
    const clear           = useConversationState.use.clear();
    const timerBeforeNewAIRequest = useConversationState.use.timerBeforeNewAIRequest();
    const setAccountType = useMockCallState.use.setAccountType();
    const [openaccount, setopenaccount]     = useState<AccountType>('none');


    return (
        <div className="pb-5">
            <Card className="w-11/12 mx-auto mt-4">
                <CardHeader className="flex-col items-start w-full ">
                    <h1 className="w-full text-center">Please Select</h1>
                </CardHeader>
            </Card> 

            <Card className="w-10/12 mx-auto mt-4 animate-fadeIn">
                <CardHeader className="flex-col items-start w-full">
                    <h1 className="w-full text-center">Custom Flow Call (Offline)</h1>
                </CardHeader>
                <CardFooter>
                    <Button className="w-full -mt-3" color="warning"  onClick={() => {
                        setAccountType('custom_process')
                    }}>
                        <ScrollText />
                        Start Custom
                    </Button>
                </CardFooter>
            </Card>

            <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                columnGap: '10px',
                rowGap:    '10px',
                width:     '95%',
                margin:    '16px auto',
            }}>

            <Card className="animate-fadeIn">
                <CardHeader className="flex-col items-start w-full">
                    <p className="w-full text-center">Quick Interview </p>
                    <p className="w-full text-center text-blue-500">(Offline)</p>
                </CardHeader>
                <CardFooter>
                    <Button className="w-full -mt-3" color="success" onClick={() => {
                        setAccountType('assesment_quickinterview')
                    }}>
                        <MonitorDot />
                        Start Practice
                    </Button>
                </CardFooter>
            </Card>

            <Card className="animate-fadeIn">
                <CardHeader className="flex-col items-start w-full">
                    <p className="w-full text-center">CS Behavioral</p>
                    <p className="w-full text-center text-blue-500">(Offline)</p>
                </CardHeader>
                <CardFooter>
                    <Button className="w-full -mt-3" color="success" onClick={() => {
                        setAccountType('assestment_csbehaviour')
                    }}>
                        <MonitorDot />
                        Start Practice
                    </Button>
                </CardFooter>
            </Card>

            <Card className="animate-fadeIn">
                <CardHeader className="flex-col items-start w-full">
                    <p className="w-full text-center"><b className="text-yellow-500">Visalat</b> Assesment</p>
                    <p className="w-full text-center text-blue-500">(Offline)</p>
                </CardHeader>
                <CardFooter>
                    <Button className="w-full -mt-3" color="success"  onClick={() => {
                        setAccountType('assestment_visalatoffline')
                    }}>
                        <MonitorDot />
                        Start Practice
                    </Button>
                </CardFooter>
            </Card>

            <Card className="animate-fadeIn">
                <CardHeader className="flex-col items-start w-full">
                    <p className="w-full text-center"> Logical Assesment </p>
                    <p className="w-full text-center text-blue-500">(Offline)</p>
                </CardHeader>
                <CardFooter>
                    <Button className="w-full -mt-3" color="success" onClick={() => {
                        setAccountType('assestment_logical')
                    }}>
                        <MonitorDot />
                        Start Practice
                    </Button>
                </CardFooter>
            </Card>
            </div>

{/* //////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
{/* //////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
            {/* <Card className="w-10/12 mx-auto mt-4 animate-fadeIn">
                <CardHeader className="flex-col items-start w-full">
                    <h1 className="w-full text-center">Gadget Sales</h1>
                    <p className="mt-1">
                        Providing excellent customer service by assisting customers over the phone with their inquiries, product selection, and purchases.
                    </p>
                </CardHeader>
                <CardFooter>
                    <Button className="w-full" color="secondary" onClick={() => {
                        setopenaccount('gadget_sales');
                        onOpen();
                    }}>
                        <NotebookTabs /> Details
                    </Button>
                    
                    <div className="w-1/12"></div>

                    <Button className="w-full" color="success" isDisabled={timerBeforeNewAIRequest > 0 } onClick={() => {
                        setAccountType('credit_card')
                    }}>
                        <BadgeDollarSign />
                        { timerBeforeNewAIRequest > 0 ?
                        <Badge content={timerBeforeNewAIRequest} color="danger">
                            <p> Start My Shift </p>
                        </Badge>
                        :
                        <p> Start My Shift </p>
                        } 
                    </Button>
                </CardFooter>
            </Card> */}

            <Card className="w-10/12 mx-auto mt-5 animate-fadeIn">
                <CardHeader className="flex-col items-start w-full">
                    <h1 className="w-full text-center">BheAI Car Rental</h1>
                    <p className="mt-1">
                        Assist customers with various queries and issues related to their rental experience.
                    </p>
                </CardHeader>
                <CardFooter>
                    <Button className="w-full" color="secondary" onClick={() => {
                        setopenaccount('car_reservation');
                        onOpen();
                    }}>
                        <NotebookTabs /> Details
                    </Button>

                    <div className="w-1/12"></div>

                    <Button className="w-full" isDisabled={timerBeforeNewAIRequest > 0 } color="success" onClick={() => {
                        setAccountType('car_reservation');
                        clear();
                    }}>
                        <Car /> 
                        { timerBeforeNewAIRequest > 0 ?
                        <Badge content={timerBeforeNewAIRequest} color="danger">
                            <p> Start My Shift </p>
                        </Badge>
                        :
                        <p> Start My Shift </p>
                        } 
                    </Button>
                </CardFooter>
            </Card> 
            
            <Card className="w-10/12 mx-auto mt-4 animate-fadeIn">
                <CardHeader className="flex-col items-start w-full">
                    <h1 className="w-full text-center">BheAI Credit Card</h1>
                    <p className="mt-1">
                        Agents are responsible for providing prompt and courteous assistance to cardholders with inquiries related to their credit card accounts.
                    </p>
                </CardHeader>
                <CardFooter>
                    <Button className="w-full" color="secondary" onClick={() => {
                        setopenaccount('credit_card');
                        onOpen();
                    }}>
                        <NotebookTabs /> Details
                    </Button>
                    
                    <div className="w-1/12"></div>

                    <Button className="w-full" color="success" isDisabled={timerBeforeNewAIRequest > 0 } onClick={() => {
                        setAccountType('credit_card');
                        clear();
                    }}>
                        <CreditCard />
                        { timerBeforeNewAIRequest > 0 ?
                        <Badge content={timerBeforeNewAIRequest} color="danger">
                            <p> Start My Shift </p>
                        </Badge>
                        :
                        <p> Start My Shift </p>
                        } 
                    </Button>
                </CardFooter>
            </Card>

            <CompanyDetails
                onOpenChange={onOpenChange}
                isOpen={isOpen}
                openaccount={openaccount}
            />
        </div>
    );
}


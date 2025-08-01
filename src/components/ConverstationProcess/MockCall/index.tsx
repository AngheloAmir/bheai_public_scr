import { useEffect }     from "react";
import InitialMessage    from "./SelectAccount";
import CarReservation    from "./account/CarReservation";
import useMockCallState  from "./context";
import { useDisclosure } from "@nextui-org/react";
import ModalWindow   from "./subcomponents/ModalWindow";
import CreditCard    from "./account/CreditCard";
import CustomCallFlow from "./account/CustomCallFlow";
import QuickInterview from "./assesment/QuickInterview";
import VisalatOffline from "./assesment/VisalatOffline";
import QuickCSBehavorial from "./assesment/QuickCSBehavorial";
import LogicalAssement from "./assesment/LogicalAssement";

export default function IntroductoryConversation() {
    const {isOpen, onOpen, onOpenChange} = useDisclosure();
    const  accountType  = useMockCallState.use.accountType();
    const clear         = useMockCallState.use.clear();
    
    useEffect(() => {
        clear();
    }, []);

    switch(accountType) {
        case 'none':
            return <InitialMessage />;

        case 'car_reservation':
            return (
                <>
                    <CarReservation
                        onOpen={onOpen}
                    />
                    <ModalWindow
                        isOpen={isOpen}
                        onOpenChange={onOpenChange}
                    />
                </>
            )

        case 'credit_card':
            return (
                <>
                    <CreditCard
                        onOpen={onOpen}
                    />
                    <ModalWindow
                        isOpen={isOpen}
                        onOpenChange={onOpenChange}
                    />
                </>
            );

        case 'custom_process':
            return (
                <>
                    <CustomCallFlow
                        onOpen={onOpen}
                    />
                    <ModalWindow
                        isOpen={isOpen}
                        onOpenChange={onOpenChange}
                    />
                </>
            );

        case 'assesment_quickinterview':
            return <QuickInterview />

        case 'assestment_visalatoffline':
            return <VisalatOffline />

        case 'assestment_csbehaviour':
            return <QuickCSBehavorial />

        case 'assestment_logical':
            return <LogicalAssement />

        default:
            return <div>?</div>
    }

}

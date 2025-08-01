import { CompanyDetailsArray, CompanyDetailsForCreditCardArray, CompanyDetailsForGadgetSeller } from "@/src/app/api/bheai/mockcall/arrays";
import { Button, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, Textarea } from "@nextui-org/react";

export default function CompanyDetails(props :any) {

    return (
        <Modal isOpen={props.isOpen} onOpenChange={props.onOpenChange} placement="center">
            <ModalContent>
            {(onClose) => {
                let dataToUse;
                if(props.openaccount == 'car_reservation') 
                    dataToUse = CompanyDetailsArray;
                else if(props.openaccount == 'credit_card')
                    dataToUse = CompanyDetailsForCreditCardArray;
                else
                    dataToUse = CompanyDetailsForGadgetSeller;

                //const dataToUse = props.openaccount == 'car_reservation' ? CompanyDetailsArray : CompanyDetailsForCreditCardArray;

                return (
                    <>
                        <ModalHeader>Company Details</ModalHeader>
                        <div style={{ height: '320px', overflow: 'scroll'}}>
                            <ModalBody className="mt-2">
                                { dataToUse.map((item) => {
                                    return (
                                        <div key={item.name} className="-mt-4  flex flex-row justify-between" >
                                            <p className="flex-1"> 
                                                <b className=" text-yellow-500 ">{ item.name }: </b>
                                            </p> 
                                            <p className="ml-2 flex-end"> { item.value } </p>
                                        </div>
                                    )
                                })}
                            </ModalBody>
                        </div>
                        <ModalFooter>
                            <Button color="primary" onPress={() => onClose()}> Ok </Button>
                        </ModalFooter>
                    </>
                );
                }}
        </ModalContent>
    </Modal>
    )
}

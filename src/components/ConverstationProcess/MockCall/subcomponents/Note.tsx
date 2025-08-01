import { Card, CardBody } from "@nextui-org/react";

export default function Note( {children, message, tittle } : { children? :JSX.Element, message :string, tittle :string}) {
    return (
        <Card className="w-11/12 mx-auto mt-2">
            <CardBody>
                <h1 className="text-center text-yellow-500">
                    { !message.includes("SUCCESS") && tittle}
                </h1>

                { message.includes("SUCCESS") ?
                    <>
                        <p className="text-green-500 text-center font-bold text-xl"> Success! </p>
                        <p>{`Please Press the button "Mark this call as Resolve" `}</p>
                    </>
                    :
                    <p>
                        { message }
                    </p>
                }
            </CardBody>
            {
                children
            }
        </Card>
    )
}

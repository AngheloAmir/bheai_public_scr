import { Card, CardBody, CardHeader } from "@nextui-org/react";
import { TextData } from "./textdata";


export default function TextDataRenderer ( {data} :{ data :TextData}) {
    return (
        <div>
            <Card className="w-11/12 mx-auto mt-5">
                <CardHeader className="flex-col items-start w-full">
                    <h1 className="w-full text-center"> {data.title} </h1>
                </CardHeader>
            </Card>

            <Card className="w-11/12 mx-auto mt-2">
                { data.document.map((doc, index) => {
                    return (
                        <CardBody key={index}>
                            <p key={doc.title} className="text-yellow-500"> {doc.title} </p>
                            <p> {doc.text} </p>
                        </CardBody>
                    )  
                })}
            </Card>
        </div>
    )
}

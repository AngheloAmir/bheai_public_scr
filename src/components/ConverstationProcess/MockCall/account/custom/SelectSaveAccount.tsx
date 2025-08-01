import { Card, CardHeader } from "@nextui-org/react";
import AddItem from "./AddItem";
import CustomItems      from "./CustomItems";
import { ICustomItems } from "../CustomCallFlow";

interface Props {
    data :ICustomItems[]
    setData :any
    setProccess :any
    setIndex:any
}

export default function SelectSaveAccount({data, setData, setProccess, setIndex} :Props) {

    return (
        <div className="pb-5">
            <Card className="w-11/12 mx-auto mt-4">
                <CardHeader className="flex-col items-start w-full ">
                    <h1 className="w-full text-center">Select Save Custom Account</h1>
                </CardHeader>
            </Card> 

            <CustomItems data={data} setData={setData} onSelect={(i :number) => { setProccess(1); setIndex(i); }} />
            <AddItem  data={data} setData={setData} />

        </div>
    )
}

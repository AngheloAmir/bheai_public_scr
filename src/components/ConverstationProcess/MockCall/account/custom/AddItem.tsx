import { Card, CardBody, Button }      from "@nextui-org/react";
import { ICustomItems, LSSTorageName } from "../CustomCallFlow";
import { Cog } from "lucide-react";

export default function AddItem({data, setData} :{data :ICustomItems[], setData :any}) {
    function addItem() {
        const i = prompt('Enter Spiel Set For:');
        if(!i) return;

        const newdata = [
            ...data, {
                spielFor : i, spiels : []
        }];
        setData( newdata);

        const d = JSON.stringify( newdata );
        localStorage.setItem(LSSTorageName, d);
    }

    return (
        <Card className="w-9/12 mx-auto mt-4 animate-fadeIn">
            <CardBody>
                <Button color="secondary" onClick={addItem}> <Cog /> Add a Custom Set of Speil</Button>
            </CardBody>
        </Card>
    )
}

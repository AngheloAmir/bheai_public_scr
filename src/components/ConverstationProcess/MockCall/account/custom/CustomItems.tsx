import { Card, CardHeader, CardFooter, Button } from "@nextui-org/react";
import { Trash2, Play, PenBoxIcon } from "lucide-react";
import { useEffect }    from "react";
import { ICustomItems, LSSTorageName } from "../CustomCallFlow";

export default function CustomItems({data, setData, onSelect} :any) {
    useEffect(() => {
        const d = localStorage.getItem(LSSTorageName);
        if(d != null) {
            const data = JSON.parse(d) as ICustomItems;
            setData(data);
        }
    }, []);

    function onDelete(index :number) {
        if( !confirm('Delete this process?') ) return;

        const copy = [ ...data ];
        copy.splice(index, 1);
        setData(copy);
        localStorage.setItem(LSSTorageName, JSON.stringify(copy));
    }

    function onEdit(index :number) {
        const newName = prompt('Enter new name', data[index].spielFor);
        if(!newName) return;

        const copy = [ ...data ];
        copy[index].spielFor = newName;
        setData(copy);
        localStorage.setItem(LSSTorageName, JSON.stringify(copy));
    }

    return (
        <div>
        { data.map((item :ICustomItems, index :number) => {
            return (
                <Card className="w-11/12 mx-auto mt-4 animate-fadeIn" key={index}>
                    <CardHeader className="-mt-1">
                        <h1 className="text-center w-full text-yellow-500"> { item.spielFor } </h1>
                    </CardHeader>

                <CardFooter className="-mt-3">
                    <Button color="danger" className="w-2/12 h-8" onClick={onDelete.bind(null, index)}> 
                        <Trash2 />
                    </Button>

                    <div className="w-1/12"></div>

                    <Button color="primary" className="w-2/12 h-8" onClick={onEdit.bind(null, index)}> 
                        <PenBoxIcon />
                    </Button>

                    <div className="w-1/12"></div>

                    <Button color="success"  className="w-full h-8" onClick={() => onSelect(index)}>
                        <Play />
                        Open
                    </Button>
                </CardFooter>
            </Card>
        )})}
        </div>
    );
}

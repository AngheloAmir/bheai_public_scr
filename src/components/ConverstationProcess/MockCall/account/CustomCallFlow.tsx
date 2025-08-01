import React        from "react";
import SelectSaveAccount from "./custom/SelectSaveAccount";
import MockCallEditor from "./custom/MockCallEditor";

export const LSSTorageName = 'CustomItems';
export interface ICustomItems {
    spielFor :string;
    spiels   :Speils[];
}
export interface Speils {
    processname :string;
    spielText   :string;
    speilNotes  :string;
}

export default function CustomCallFlow({onOpen} :any) {
    const [data, setData]        = React.useState<ICustomItems[]>([]);
    const [process, setProccess] = React.useState(0)
    const [index, setIndex]      = React.useState(0)

    if(process == 0)
        return <SelectSaveAccount data={data} setData={setData} setProccess={setProccess} setIndex={setIndex} />

    return <MockCallEditor data={data} setData={setData} index={index} />

}

import { Props } from "..";
import AddressAndNumbersControl from "../subcomponents/AddressAndNumbersControl";

export default function AdressAndNumbers({getResponseFromAI} :Props ) {
    return (
        <div>
            <AddressAndNumbersControl
                title="Practice Phone (9 Digits)"
                requestTextBtn='New'
                inputttype="number"
                onRequestAnswer={ async () => {
                    return await getResponseFromAI(
                        'QA_Numbers',
                        'Story',
                    )
                }}
            />

            <AddressAndNumbersControl
                title="Practice US Address"
                requestTextBtn='New'
                inputttype="text"
                onRequestAnswer={ async () => {
                    const i = await getResponseFromAI(
                        'QA_Address',
                        'Story',
                    )
                    return JSON.stringify({
                        value: i,
                        read: i
                    });
                }}
            />
        </div>
    )
}

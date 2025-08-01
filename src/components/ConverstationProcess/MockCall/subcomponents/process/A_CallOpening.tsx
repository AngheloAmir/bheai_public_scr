import { Button }       from "@nextui-org/react";
import { useEffect }    from "react";
import useMockCallState from "../../context";

export default function A_CallOpening() {
    const isCustomerCalling    = useMockCallState.use.isCustomerCalling();
    const setIsCustomerCalling = useMockCallState.use.setIsCustomerCalling();
    const createAudio          = useMockCallState.use.createAudio();
    const playAudio            = useMockCallState.use.playAudio();
    const setCallPickup        = useMockCallState.use.setCallPickup();
    const startCallTimer       = useMockCallState.use.startCallTimer();
    const setCallflow          = useMockCallState.use.setCallflow();

    useEffect(() => {
        createAudio('/mockcall/ring.mp3');
        setTimeout(() => {
            playAudio();
            setIsCustomerCalling( true );
        }, 1000);
    }, []);

    function onPickUpCall() {
        createAudio('/mockcall/pickup.mp3');
        playAudio();
        setCallPickup(true);
        startCallTimer();
        setCallflow('Opening Spiel');
    }

    return (
        <div className="w-11/12 mx-auto">
            { !isCustomerCalling && <Button className="w-full">  Waiting For Incoming Call... </Button> }
            {  isCustomerCalling && <Button color="primary" className="w-full" onClick={onPickUpCall}> Answer </Button> }
        </div>
    )
}

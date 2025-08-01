import React from "react";
import {Tabs, Tab} from "@nextui-org/react";
import {Home, MessagesSquare, Activity, Speech, Ear, Users, PhoneCall, NotebookTabs } from "lucide-react";
import useRouteState        from "../appcontext/route";
import useConversationState from "../appcontext/conversation";
import useExtraFeature from "../appcontext/extrafeatures";

export default function App() {
    const setRoute = useRouteState.use.setRoute();
    const setIsOnConversation = useConversationState.use.setIsOnConversation();
    const isRecording  = useConversationState.use.isRecording();
    const clear        = useConversationState.use.clear();

    const setWhatFeatureToShow = useExtraFeature.use.setWhatFeatureToShow();
    const whaFeatureToShow     = useExtraFeature.use.whaFeatureToShow();
    const [selectedKey, setSelectedKey] = React.useState('/home');

    return (
    <div className="w-full max-w-3xl mx-auto">
    <Tabs 
        style={{ backgroundColor: '#273339'}}
        fullWidth={true}
        variant="light" 
        isDisabled={isRecording}
        selectedKey={whaFeatureToShow != 'none' ? '..' : selectedKey}

        onSelectionChange={(r :any) => {
            clear();
            setRoute(r);
            setIsOnConversation(false);
            setSelectedKey(r);

            //Stop the music or let it play in the background
            // if( window.oscillator )
            //     window.oscillator.stop();
            // if( window.musicplayer ) {
            //     window.musicplayer.pause();
            //     window.musicplayer = null;
            // }

            if(window.tts)
                window.tts.shutUp();
            if(window.audio) {
                window.audio.pause();
                window.audio = null;
            }
        }}>

        {/* <Tab
            key="/home"
            title={ <Home/> }
        /> */}

        <Tab
            key="/learning"
            title={<NotebookTabs onClick={() => {
                setSelectedKey('/learning');
                setRoute('/learning');
                setWhatFeatureToShow('none');
            }} />}
        />

        <Tab
            key="/recording"   //it is called the mimic tab
            title={ <Users onClick={() => {
                setSelectedKey('/recording');
                setRoute('/recording');
                setWhatFeatureToShow('none');
            }} />}
        />

        <Tab
            key="/chat"
            title={ <MessagesSquare onClick={() => {
                setSelectedKey('/chat');
                setRoute('/chat');
                setWhatFeatureToShow('none');
            }} />}
        />

        <Tab
            key="/listening"
            title={ <Ear onClick={() => {
                setSelectedKey('/listening');
                setRoute('/listening');
                setWhatFeatureToShow('none');
            }} />}
        />

        <Tab
            key="/speech"
            title={ <Speech onClick={() => {
                setSelectedKey('/speech');
                setRoute('/speech');
                setWhatFeatureToShow('none');
            }} />}
        />

        < Tab
            key="/mockcall"
            title={ <PhoneCall onClick={() => {
                setSelectedKey('/mockcall');
                setRoute('/mockcall');
                setWhatFeatureToShow('none');
            }} />}
        />
    </Tabs>
    </div>
    );
}

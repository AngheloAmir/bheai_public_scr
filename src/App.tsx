import './_style/main_desktop.css';
import './_style/main_mobile.css';
import './_style/convoprocess.css';
import { Image } from "@nextui-org/react";

import { useEffect, useRef, useState } from "react";
import { useTheme }     from "next-themes";
import AppTheme         from "@/lib/theme";
import LoadingScreen    from '@/lib/ui/loading/Loading';
import MainApplication  from './MainApplication';
import useTTSState      from './appcontext/ttsspeaker';

import { SignInAnonymously } from './app/ai/supabase/_auth';
import useAuthState          from './app/ai/_state/authstate';
import useNewsState          from './appcontext/news';
import useConversationState  from './appcontext/conversation';
import useProgressState      from './appcontext/dailyprogression';
import Intro                 from './components/Intro';

export default function MainApp() {
    const setTimerBeforeNewAIRequest = useConversationState.use.setTimerBeforeNewAIRequest();
    const InitSpeakAWord            = useTTSState.use.InitSpeakAWord(); 
    const loadProgression           = useProgressState.use.loadProgression();
    const { setUser, setSession }   = useAuthState();
    const { setNews }               = useNewsState();
   
    const [apploaded, setloaded ]           = useState(false);
    const [supportSpeech, setSupportSpeech] = useState(true);
    const [showTermsAndConditions, setShow] = useState(false);

    const { setTheme }  = useTheme();
    const initializeTTS = useTTSState.use.initializeTTS();
    const signing       = useRef(false);

    useEffect(() => {
        if( !window.speechSynthesis ) {
            setSupportSpeech(false);
            return;
        }

    //prevent using this app on Desktop Device since it is not supported
    //and this prevent any third party checking the app
        // if( process.env.NODE_ENV != 'development' ) {
        //     const userAgent = navigator.userAgent;
        //     const isAndroid = userAgent.includes('Chrome') && userAgent.includes('Android');
        //     if( !isAndroid ) 
        //         setSupportSpeech(false);
        // }
        
    //prevent this function called twice during initialization
        if(signing.current) return; 
            signing.current = true;    

        setTheme( AppTheme.getTheme() );
        setloaded( true );
        initializeTTS();
        InitSpeakAWord();
        loadProgression();

    //Add locking mechanist that temporary prevent spamming AI request
        const isLock = window.localStorage.getItem("GoogleAPIActivationGuestUser")
        if(isLock == "true")
            setTimerBeforeNewAIRequest(3);

        const acceptedTerms = window.localStorage.getItem("acceptedTerms");
        if(acceptedTerms == null) {
            setShow( true );
            signin();
        }
    }, []);

    const signin = async () => {
        // const userdata = await SignInAnonymously();
        // if(userdata != 'error') {
        //     setUser( userdata.user );
        //     setSession( userdata.session );

        //     ///get the news (remove since it is for personal use)
        //     // try {
        //     //     const result = await fetch('/api/news/');
        //     //     const newsd  = await result.json();
        //     //     setNews( newsd.text, newsd.image, newsd.created );
        //     // }
        //     // catch(err) {
        //     //     setNews( 'Cannot get news', '', '' );
        //     // }
        // }
    }

    if(!supportSpeech)
        return (
            <div className='w-full h-full flex flex-col justify-center items-center'>
                <Image 
                    src="/notsupport.jpg" alt="not available"
                    width="500px"
                    height="500px"
                    className='object-cover mt-2'
                />
                <button className='mt-4 text-white px-4 py-2 rounded'
                    style={{
                        backgroundColor: 'blue',
                    }}
                    onClick={() => {
                        setSupportSpeech(true);
                    }} 
                >
                    Continue Anyway
                </button>
            </div>
        )
        
    if(!apploaded)
        return <LoadingScreen />;

    if(showTermsAndConditions)
        return <Intro 
            onAccept={() => {
                setShow(false);
                window.localStorage.setItem("acceptedTerms", "true");
            }}
        />

    return <MainApplication />
}

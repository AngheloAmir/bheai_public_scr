import { startRecording, stopRecording } from "@/lib/Recording";
import { useEffect, useRef, useState } from "react";
import GetConvo, { ConvosationSampleData } from "./BasicConvo/convos";
import { CardFooter, Button, Card } from "@nextui-org/react";
import { Mic, StopCircle }  from "lucide-react";
import useConversationState from "@/src/appcontext/conversation";

export default function BasicConvo() {
    const setTTSTalking  = useConversationState.use.setTTSTalking();
    const setIsRecording = useConversationState.use.setIsRecording();

    const [convo, setConvo]         = useState<ConvosationSampleData[]>( GetConvo() );
    const [isStarted, setIsStarted] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [theUserIs, setTheUserIs]       = useState<'Tom' | 'Ashley'>('Tom');
    const [theUserTalksNow, setTheUserTalksNow] = useState(false);

    const convoElementRef = useRef<HTMLDivElement | null>( null );
    const audioRef        = useRef<HTMLAudioElement | null>(null);
    const currentIndexRef = useRef( currentIndex );
    const theUserIsRef    = useRef( theUserIs );
    const userRecordedChunkRef = useRef<Array< Blob[]>>( [] );
    
    useEffect(() => {
        currentIndexRef.current = currentIndex;
        theUserIsRef.current    = theUserIs;
    }, [currentIndex, theUserIs ]);

    //===============================================================================================
    function StartPracticingAs(user: 'Tom' | 'Ashley') {
    //adjust global variables so the app knowns it
        setTTSTalking( true );
        
    //adjust the local variables
        setTheUserIs(user);
        setIsStarted(true);
        setCurrentIndex(0);
        currentIndexRef.current = 0;
        userRecordedChunkRef.current = [];

        setTimeout(() => {
            PlayLoop();
        }, 100 );
    }

    //===============================================================================================
    async function PlayLoop() {
    //end at reaching end or ended
        if( currentIndexRef.current >= convo.length ) {
            Stop();
            return;
        }

    //play audio if the current who talks is not the user
        if( convo[ currentIndexRef.current ].who != theUserIsRef.current ) {
            setTheUserTalksNow( false );
            audioRef.current = new Audio( convo[ currentIndexRef.current ].file );
            audioRef.current.play();

            audioRef.current.onended = () => {
                audioRef.current = null;
                setCurrentIndex( currentIndexRef.current + 1 );
                currentIndexRef.current = currentIndexRef.current + 1;
                setTimeout(() => PlayLoop(), 100 );
            }
        }
    
    //The user time to speak
        else {
            startRecording(() => {
                setTheUserTalksNow( true );
            }, () => {
                const copiedChunks = [...window.recordedChunks ];
                userRecordedChunkRef.current.push( copiedChunks );
            });
        }
    }

    function UserDoneSpeaking() {
        stopRecording();
        setCurrentIndex( currentIndexRef.current + 1 );
        currentIndexRef.current = currentIndexRef.current + 1;
        setTimeout(() => PlayLoop(), 100 );
    }

    //===============================================================================================
    function Stop() {
        stopRecording();

        if (audioRef.current) audioRef.current.pause();
        setTTSTalking(false);
        setIsRecording(false);
        setIsStarted(false);
        setTheUserTalksNow(false);
       
    //starts playing the recorded audio
        replayRefIndex.current       = 0;
        currentIndexRecorder.current = 0;
        stopReplay.current           = false;
        setTimeout(() => {
            setIsReplayPlaying( true );
            ReplayAudio()
        }, 1000 );
    }

    //===============================================================================================
    //Replay audio actually plays the mp3 audio and then the recording to appears like 
    //combined conversation output
    const [isReplayPlaying, setIsReplayPlaying] = useState(false);
    const replayRefIndex       = useRef(0);
    const currentIndexRecorder = useRef(0);
    const stopReplay           = useRef( false );
    const myReplayVoice        = useRef<HTMLAudioElement | null>( null)
    function ReplayAudio() {
        if( stopReplay.current || replayRefIndex.current >= convo.length ) {
            setIsReplayPlaying( false );
            return;
        }

        const current = convo[replayRefIndex.current];
        if( current.who != theUserIsRef.current ) {
            audioRef.current = new Audio( current.file );
            audioRef.current.play();
            
            audioRef.current.onended = () => {
                audioRef.current = null;
                replayRefIndex.current = replayRefIndex.current + 1;
                ReplayAudio();
            }
        }
        else {
            if( currentIndexRecorder.current > userRecordedChunkRef.current.length ||
                !userRecordedChunkRef.current[currentIndexRecorder.current]
            ) {
                setIsReplayPlaying( false );
                return;
            }

            myReplayVoice.current = new Audio();
            const blob = new Blob(userRecordedChunkRef.current[currentIndexRecorder.current], { type: 'audio/ogg; codecs=opus' });
            const url  = URL.createObjectURL(blob);
            myReplayVoice.current.src = url;
            myReplayVoice.current.play();
            myReplayVoice.current.onended = () => {
                currentIndexRecorder.current += 1;
                replayRefIndex.current += 1;
                ReplayAudio();
            };
        }
    }
    
    //===============================================================================================
    return (
        <div>
            <div style={{height: !isStarted ?
                    'calc(99vh - 64px - 64px - 50px - 58px)'
                    :
                    'calc(99vh - 64px - 64px - 50px)',
                    overflow: 'scroll', overflowX: 'hidden'
                }} className="p-1 mt-3 w-11/12 mx-auto" 
                ref={convoElementRef}
                >

                { convo.length == 0 && 'Loading' }
                { convo.map((message, index) => {
                    if(index == currentIndex && isStarted)
                        return (
                            <div key={index} className="p-1 mb-2 border rounded border-blue-800 text-blue-500">
                                <div className="text-yellow-500 font-bold"> { message.who } </div>
                                <div className="ml-5"> { message.text } </div>
                            </div>
                        )

                    return (
                        <div key={index} className="p-1 mb-2">
                            <div className="text-yellow-500 font-bold"> { message.who } </div>
                            <div className="ml-5"> { message.text } </div>
                        </div>
                    )
                })
                }
            </div>

            <Card className="w-11/12 mx-auto mt-3 pt-1">
                { isReplayPlaying ? 
                    <CardFooter className="-mt-2">
                        <h2 className="w-full p-1 text-center">
                            Listen to your recording and assess whether the conversation sounds natural
                        </h2>

                        <Button className="w-full h-9" color="danger" 
                        onClick={() => {
                            setIsReplayPlaying( false );
                            if(audioRef.current)
                                audioRef.current.pause();
                            if(myReplayVoice.current )
                                myReplayVoice.current.pause();
                        }}
                        >
                            <Mic /> Stop Replay
                        </Button>
                    </CardFooter>
                    :
                    <div>
                        { isStarted ?
                            <CardFooter className="-mt-2">
                                { !theUserTalksNow ?
                                    <Button className="w-full h-9" color="danger" onClick={Stop}>
                                        <StopCircle /> Please wait for your turn
                                    </Button>
                                    :
                                    <Button className="w-full h-9" color="success" onClick={UserDoneSpeaking}>
                                        <Mic /> Done Speaking
                                    </Button>
                                }
                            </CardFooter>
                        :
                            <div>
                                <h2 className="w-full p-1 text-center">Practice a speaking with a pre-generated scripted conversation. Press to start:  </h2>
                                <CardFooter className="-mt-2 flex gap-4">
                                    <Button className="w-full h-9" color="primary" 
                                    onClick={() => StartPracticingAs('Tom')}
                                    >
                                        As Tom
                                    </Button>
                                    <Button className="w-full h-9" color="secondary" 
                                        onClick={() => StartPracticingAs('Ashley')}
                                    >
                                        As Ashley
                                    </Button>
                                    <Button className="w-full h-9" color="warning" 
                                        onClick={() => setConvo( GetConvo() )}
                                    >
                                        Next
                                    </Button>
                                </CardFooter>
                            </div>
                        }
                    </div>
                }
            </Card>

        </div>
    )
}

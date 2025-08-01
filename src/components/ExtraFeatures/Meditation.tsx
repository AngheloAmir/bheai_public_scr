import useExtraFeature from "@/src/appcontext/extrafeatures";
import { Button, Card, CardBody, CardHeader } from "@nextui-org/react";
import { AudioWaveform, Music, StopCircle } from "lucide-react";

declare global {
    interface Window {
        oscillator  :any;
        musicplayer :HTMLAudioElement | null;
    }
}

export default function Meditation() {
    const musicPlaying = useExtraFeature.use.musicPlaying();
    const setMusicPlaying = useExtraFeature.use.setMusicPlaying();

    function playNote(frequency :number) {
        setMusicPlaying(true);
        var audioCtx = new(window.AudioContext)();
        window.oscillator = audioCtx.createOscillator();

        window.oscillator.type = 'sine';
        window.oscillator.frequency.value = frequency; // value in hertz
        window.oscillator.connect(audioCtx.destination);
        window.oscillator.start();
    }

    function stop() {
        setMusicPlaying(false);
        stopPlayback();
        if( window.oscillator )
            window.oscillator.stop();
    }

    function PlayMusic( source :string) {
        setMusicPlaying(true);
        window.musicplayer = new Audio( source );
        window.musicplayer.volume = 1.0;
        window.musicplayer.play();
        window.musicplayer.onended = () => {
            if(window.musicplayer)
                window.musicplayer.play();
        };
    }

    function stopPlayback() {
        if( window.musicplayer ) {
            window.musicplayer.pause();
            window.musicplayer = null;
        }
    }

    return(
        <div className="pb-10">
            <Card className="w-11/12 mx-auto">
                <CardBody>
                    <img src='/learning/medidate.jpg'/>
                </CardBody>

                <CardHeader>
                    { musicPlaying ?
                        <Button onClick={() =>  stop()} className="w-full" color="danger"> <StopCircle /> Stop </Button>
                        :
                        <div className="w-full">
                            <div className="flex flex-row w-full">
                                <Button className="w-full"  onClick={() =>  playNote(432)} color="primary"> <AudioWaveform /> Play 423 Hz (Relax) </Button>
                                <div className="w-1/12"></div>
                                <Button className="w-full" onClick={() =>  playNote(963)} color="primary"> <AudioWaveform /> Play 963 Hz (Focus) </Button>
                            </div>

                            <div className="flex flex-row w-full mt-3">
                                <Button className="w-full" onClick={() => PlayMusic('/learning/black-box-cozy-forest-122347.mp3')} color="success"> <Music /> Nature</Button>
                                <div className="w-1/12"></div>
                                <Button className="w-full" onClick={() => PlayMusic('/learning/inside-you-162760.mp3')} color="success"> <Music /> Mood </Button>

                                <div className="w-1/12"></div>
                                <Button className="w-full" onClick={() => PlayMusic('/learning/sunny-jamboree-204820.mp3')} color="success"> <Music /> Funk </Button>
                            </div>
                        </div>
                    }
                </CardHeader>
            </Card>

            <Card className="w-11/12 mx-auto mt-5">
                <CardBody >
                    <p className="text-yellow-500"> Meditation </p>
                    <p> Medidate by emptying your mind and listening to certain sound frequency or music</p>

                    <p className="text-yellow-500 mt-3"> The 432 Hz and 963 Hz Tone </p>
                    <p> {`
                        Play the sine wave sound frequency of 432 and 963 Hz if you want to relax or focus. 
                        The 963 Hz is ideal if you are nervious and want to calm down. 
                        Dont forget to tone down the volume since it may DAMAGE YOUR HEARING.
                    `}
                    </p>

                    <p className="text-yellow-500 mt-3"> Benefits </p>
                    <p> {`
                        Meditation has many benefits for both the mind and body.
                        Some of the benefits include reducing stress, improving focus and concentration,
                        promoting emotional well-being, and enhancing self-awareness.
                        For example, if you practice meditation regularly,
                        you may find that you are able to stay calm and focused during challenging situations,
                        leading to better overall mental health. `}
                    </p>

                    <p className="text-yellow-500 mt-3"> Music Source </p>
                    <p>
                        <a href="https://pixabay.com/music/meditationspiritual-black-box-cozy-forest-122347/" className="text-blue-800 underline">
                        Pixabay.com BLACK BOX 
                        </a>

                        {/* <br />
                        <a href="https://pixabay.com/music/price-of-freedom-33106/" className="text-blue-800 underline">
                            PRICE OF FREEDOM
                        </a> */}

                        <br />
                        <a href="https://pixabay.com/music/acoustic-group-inside-you-162760/" className="text-blue-800 underline">
                            Pixabay.com INSIDE YOU
                        </a>

                        {/* <br />
                        <a href="https://pixabay.com/music/summer-adventures-115949/" className="text-blue-800 underline">
                            SUMMER ADVENTURES
                        </a> */}

                        <br />
                        <a href="https://pixabay.com/music/funk-sunny-jamboree-204820/" className="text-blue-800 underline">
                            Pixabay.com SUNNY JAMBOREE
                        </a>
                    </p>
                </CardBody>
            </Card> 

            <audio id="music1" controls style={{ display: 'none'}}></audio>
        </div>
    )
} 

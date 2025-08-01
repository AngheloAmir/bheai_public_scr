import { create } from 'zustand';
import { createSelectors } from './_selector';
import Artyom from '@/lib/Artyom';

/*
language code is ​"de-DE" for language ​" Deutsch"
language code is ​"en-US" for language ​" US English"
language code is ​"en-GB" for language ​" UK English Female"​
language code is ​"en-GB" for language ​" UK English Male"​
language code is ​"es-ES" for language ​" español"
language code is ​"es-US" for language ​" español de Estados Unidos"
language code is ​"fr-FR" for language ​" français"​
language code is ​"hi-IN" for language ​" हिन्दी Hindi"
language code is ​"id-ID" for language ​" Bahasa Indonesia"
language code is ​"it-IT" for language ​" italiano"
language code is ​"ja-JP" for language ​" 日本語"
language code is ​"ko-KR" for language ​" 한국의"
language code is ​"nl-NL" for language ​" Nederlands"
language code is ​"pl-PL" for language ​" polski"
language code is ​"pt-BR" for language ​" português do Brasil"
language code is ​"ru-RU" for language ​" русский"
language code is ​"zh-CN" for language ​" ​普通话（中国大陆）"
language code is ​"zh-HK" for language ​" ​粤語（香港）"
language code is ​"zh-TW" for language ​" 國語（臺灣）"
*/

declare global {
    interface Window {
        tts         :any;
        ttsSlow     :any;
        ttsSlowRead :any; //for reading a sentence but slower
    }
}

const LSName = 'TTS_Speaker';
export type SPEAKERLANG = 'en-US' | 'en-GB';
export type TALKSPEED   = 'veryslow' | 'slow'  | 'normal' | 'fast' | 'veryfast';
const VSLOW    = 0.5;
const SLOW     = 0.6;
const NORMAL   = 0.8;
const FAST     = 1.0;
const VFAST    = 1.1;

const SLOWTEXTREAD = 0.5;
const SLOWESTREAD  = 0.45;

interface TTSSpeakerInterface {
    speaker :SPEAKERLANG;
    speed   :TALKSPEED;

    initializeTTS: () => void;
    onUpdateTTS:   (speaker :SPEAKERLANG | undefined, speed :TALKSPEED | undefined) => void;
    setSpeaker:    (speaker :SPEAKERLANG) => void;
    setSpeed:      (speed :TALKSPEED) => void;

    speak:         (text :string, onStart?: () => void | undefined, onEnd?: () => void | undefined) => void;
    speakDelayed:  (text :string, delay: number, onStart?: () => void | undefined, onEnd?: () => void | undefined) => void;

    SpeakAWord:     (text :string, onStart?: () => void | undefined, onEnd?: () => void | undefined) => void;
    SpeakASentence: (text :string, onStart?: () => void | undefined, onEnd?: () => void | undefined) => void;
    InitSpeakAWord :() => void;
}

function SpeedToNumber(speed: TALKSPEED) {
    let speedvalue  = 0.8;
    if(speed == 'veryslow')     speedvalue = VSLOW;
    else if(speed == 'slow')    speedvalue = SLOW;
    else if(speed == 'fast')    speedvalue = FAST;
    else if(speed == 'normal')  speedvalue = NORMAL;
    else if(speed == 'veryfast')speedvalue = VFAST;
    return speedvalue;
}

const ttsState = create<TTSSpeakerInterface>()((set) => ({
    speaker:    'en-US',
    speed:      'slow',

    initializeTTS() {
        try {
            const st = window.localStorage.getItem(LSName);
            if(!st) {
                window.localStorage.setItem(LSName, 
                    JSON.stringify( { speaker: 'en-US', speed: 'slow' } ));
                window.tts = new Artyom();
                window.tts.initialize({
                    debug:      false,
                    continuous: false,
                    listen:     false,
                    soundex:    true,
                    lang:       'en-US',  
                    speed:      SLOW,
                });
            }
            else {
                const { speaker, speed } = JSON.parse(st);
                set({ speaker, speed });
                window.tts = new Artyom();
                window.tts.initialize({
                    debug:      false,
                    continuous: false,
                    listen:     false,
                    soundex:    true,
                    lang:       speaker,  
                    speed:      SpeedToNumber(speed),
                });
            }
        }
        catch(err) {
        }
    },

    onUpdateTTS(speaker: SPEAKERLANG | undefined, speed: TALKSPEED | undefined) {
        set((state) => {
            try {
                let tempSpeaker = speaker || state.speaker;
                let tempSpeed   = speed   || state.speed;

                window.localStorage.setItem(LSName, 
                    JSON.stringify( { speaker: tempSpeaker, speed: tempSpeed } ));

            //reset TTS
                window.tts = new Artyom();
                window.tts.initialize({
                    debug:      false,
                    continuous: false,
                    listen:     false,
                    soundex:    true,
                    lang:       speaker,  
                    speed:      SpeedToNumber(tempSpeed),
                });
                return {
                    speaker: tempSpeaker,
                    speed: tempSpeed
                };
            }
            catch(err) {
                return state;
            }
        })
    },

    setSpeaker(speaker) {
        set((state) => {
            try {
                window.tts = new Artyom();
                window.tts.initialize({
                    debug:      false,
                    continuous: false,
                    listen:     false,
                    soundex:    true,
                    lang:       speaker,  
                    speed:      SpeedToNumber(state.speed),
                });

                window.localStorage.setItem(LSName, 
                    JSON.stringify({
                        speaker: speaker,
                        speed:   state.speed
                }));

                return {
                    speaker: speaker || state.speaker
                }
            }
            catch(err) {
                return state;
            }
        });
    },

    setSpeed(speed) {
        set((state) => {
            try {
                window.tts = new Artyom();
                window.tts.initialize({
                    debug:      false,
                    continuous: false,
                    listen:     false,
                    soundex:    true,
                    lang:       state.speaker,  
                    speed:      SpeedToNumber(speed),
                });

                window.localStorage.setItem(LSName, 
                    JSON.stringify({
                        speaker: state.speaker,
                        speed:   speed 
                }));

                return {
                    speed: speed || state.speed
                }
            }
            catch(err) {
                return state;
            }
        });
    },

    speak(text, onStart, onEnd) {
        try {
            window.tts.shutUp();
            window.tts.say( text , {
                onStart: () => {
                    if(onStart)onStart();
                },
                onEnd: () => {
                    if(onEnd) onEnd();
                }
            });
        }
        catch(err) {
        }
    },

    speakDelayed(text, delay, onStart, onEnd) {
        setTimeout(() => {
            try {
                window.tts.shutUp();
                window.tts.say( text , {
                    onStart: () => {
                        if(onStart)onStart();
                    },
                    onEnd: () => {
                        if(onEnd) onEnd();
                    }
                });
            }
            catch(err) {
            }
        }, delay);
    },

    SpeakAWord(text, onStart, onEnd) {
    //check if word is The or the so the TTS pronouce it as "Da"
        if(text == 'The' || text == 'the')
            text = 'duh';

        window.ttsSlow.shutUp();
        window.ttsSlow.say( text , {
            onStart: () => {
                if(onStart)onStart();
            },
            onEnd: () => {
                if(onEnd) onEnd();
            }
        });
    },

    SpeakASentence(text, onStart, onEnd) {
        window.ttsSlowRead.shutUp();
        window.ttsSlowRead.say( text , {
            onStart: () => {
                if(onStart)onStart();
            },
            onEnd: () => {
                if(onEnd) onEnd();
            }
        });
    },

    InitSpeakAWord() {
        set((state) => {
            try {
            //per word reader speed
                window.ttsSlow = new Artyom();
                window.ttsSlow.initialize({
                    debug:      false,
                    continuous: false,
                    listen:     false,
                    soundex:    true,
                    lang:       state.speaker,  
                    speed:      SLOWESTREAD,
                });

            //per paragraph reader speed
                window.ttsSlowRead = new Artyom();
                window.ttsSlowRead.initialize({
                    debug:      false,
                    continuous: false,
                    listen:     false,
                    soundex:    true,
                    lang:       state.speaker,  
                    speed:      SLOWTEXTREAD,
                });
            }
            catch(err) {
                return state;
            }
            return state;
        })
    },
}));

const useTTSState = createSelectors(ttsState);
export default useTTSState;

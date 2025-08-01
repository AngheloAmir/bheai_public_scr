declare global {
    interface Window {
        webkitSpeechRecognition: any
        SpeechTranscription:     string;
        SpeechRecognizing:       boolean;
        SpeechIgnore_onend:      boolean;
        SpeechStart_timestamp:   number;
    }
}

/**
 * Recognize speech from the microphone
 * @param onStart function will be trigger on start
 * @param onEnd  function will be trigger on end after it receive all of the text
 * @param onReciveTranscript function that is important as it needs to store somewhere the receive text
 * @param onError error function
 * 
 * @example
 *  const setTextToSend     = useConversationState.use.setTextToSend();
    const textToSend        = useConversationState.use.textToSend();
    const textToSendRef     = useRef(textToSend);
    const currentTranscript = useRef('');
    useEffect(() => { textToSendRef.current = textToSend }, [textToSend]);
 * 
 * SpeechRecognition(
        () => {
            setIsRecording(true);  
            currentTranscript.current   = '';
            textToSendRef.current       = textToSend;
        },
        () => {
            setIsRecording(false);
            setTextToSend( textToSendRef.current + " " + currentTranscript.current + " ");
        },
        (transcript :string) => {
            currentTranscript.current = transcript;
            setTextToSend( textToSendRef.current + " " + transcript);
        },
        (info :string) => {
            console.log( info );
        }
    )
 */
export default function SpeechRecognition(
    onStart: () => void,
    onEnd: () => void,
    onReciveTranscript: (transcript :string) => void,
    onError: (info :string) => void,

) {
    if (!('webkitSpeechRecognition' in window)) {
        onError('unsupported');

    } else {
        
        const recognition :any     = new window.webkitSpeechRecognition();
        recognition.continuous     = true;
        recognition.interimResults = true;

        recognition.onstart = function() {
            window.SpeechRecognizing = true;
            onStart();
        };
   
        recognition.onerror = function(event :any) {
            if (event.error == 'no-speech')
                onError('no-speech');
            if (event.error == 'audio-capture')
                onError('audio-capture');

            if (event.error == 'not-allowed') {
                if (event.timeStamp - window.SpeechStart_timestamp < 100) 
                    onError('info_blocked');
                 else 
                    onError('info_denied');
                window.SpeechIgnore_onend = true;
            }
        };
   
        recognition.onend = function() {
            onEnd();
            window.SpeechRecognizing = false;
            if (window.SpeechIgnore_onend) 
                return;
            if (!window.SpeechTranscription) 
                return;  
        };
   
        recognition.onresult = function(event :any) {
            window.SpeechTranscription = '';
            for (var i = recognition.lastResultIndex || event.resultIndex; i < event.results.length; ++i) {
                if (event.results[i].isFinal) 
                    window.SpeechTranscription = event.results[i][0].transcript;
            }
            onReciveTranscript(window.SpeechTranscription);
        };

        window.SpeechTranscription   = '';
        window.SpeechRecognizing     = false;
        window.SpeechIgnore_onend    = false;
        window.SpeechStart_timestamp = 0;
   
        recognition.lang = ['en-US', 'United States'];
        recognition.start();
   }
}
   
declare global {
    interface Window {
        mediaRecorder   :MediaRecorder;
        recordedChunks  :Array<Blob>;
        audioPlayback   :any;
    }
}

/** Starts recording, the data will be save internally */
export function startRecording( onStart: () => void, onStop: () => void ) {
    window.recordedChunks = [];
    navigator.mediaDevices.getUserMedia({ audio: true })
    .then(stream => {
        window.mediaRecorder = new MediaRecorder(stream);
        window.mediaRecorder.onstart = function() {
            onStart();
        }
        window.mediaRecorder.onstop = function() {
            stream.getTracks().forEach(track => {
                track.stop();
            });
            onStop();
        };
        window.mediaRecorder.ondataavailable = event => {
            window.recordedChunks.push(event.data);
        };
        window.mediaRecorder.start();
    })
    .catch(console.error);
}

export function stopRecording() {
    if(window.mediaRecorder)
        window.mediaRecorder.stop();
}

export function playRecording() {
    try {
        window.audioPlayback = document.getElementById('audioPlayback');
        if(!window.audioPlayback) return;

        stopPlayback();
        const blob = new Blob(window.recordedChunks, { type: 'audio/ogg; codecs=opus' });
        const url  = URL.createObjectURL(blob);
        window.audioPlayback.src = url;
        window.audioPlayback.play();
    }
    catch(err) {
        console.log( err );
    }
}

export function stopPlayback() {
    if(window.audioPlayback) {
        window.audioPlayback.pause();
        window.audioPlayback.currentTime = 0;
    }
}

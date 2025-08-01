import { create } from 'zustand';
import { createSelectors } from './_selector';

interface ProgressionInterface {
    resetProgression: () => void;
    loadProgression: () => void;
    saveProgression: () => void;
    date: string;

    learning: {
        usabbr            :number;
        usabbrmax         :5;
        usgeo             :number;
        usgeomax          :5;
        partofspeech      :number;
        partofspeechmax   :5;
        tense             :number;
        tensemax          :3;
        preposition       :number;
        prepositionmax    :5;

        subjectverbagger    :number;
        subjectverbaggermax:5;
    }
    setLearning: (learning: ProgressionInterface['learning']) => void;

    mimic: {
        totalDuration: 300;
        duration     : number;
    }
    addMimicProgress: () => void;

    conversation: {
        testTaken     :number;
        maxTestTaken: 5;
    }
    addConversationTaken: () => void;

    listening: {
        testTaken     :number;
        maxTestTaken: 5;
    }
    addListeningTaken: () => void;

    freespeech: {
        testTaken     :number;
        maxTestTaken  :1;
    },
    addFreespeechTaken: () => void;
}

export const DEFPROGRESS :any = {
    learning: {
        usabbr            :0,
        usabbrmax         :5, //5
        usgeo             :0,
        usgeomax          :5, //10
        partofspeech      :0,
        partofspeechmax   :5, //15
        tense             :0,
        tensemax          :3, //17
        preposition       :0,
        prepositionmax    :5, //23
        subjectverbagger    :0,
        subjectverbaggermax: 5, //28

        total             :28
    },
    mimic: {
        totalDuration: 300,
        duration     : 0,
    },
    conversation: {
        testTaken     :0,
        maxTestTaken: 5,
    },
    listening: {
        testTaken     :0,
        maxTestTaken: 5,
    },
    freespeech: {
        testTaken     :0,
        maxTestTaken  :1,
    },
}

const OLDLSNAME = 'progress';
const LSNAME    = "bhea-progression-v1.0.0";

const progressState = create<ProgressionInterface>()((set) => ({
    date: new Date().toISOString().split('T')[0],
    ...DEFPROGRESS,

    resetProgression() {
        localStorage.setItem(LSNAME, JSON.stringify({
            date: new Date().toISOString().split('T')[0],
            DEFPROGRESS
        }));
        set(() => ({
            date: new Date().toISOString().split('T')[0],
            ...DEFPROGRESS
        }));
    },

    loadProgression() {
        localStorage.setItem( OLDLSNAME, "" );

        const progress :any = localStorage.getItem(LSNAME);
        const today    = new Date().toISOString().split('T')[0];
    
        if(progress != null) {
            const { date } = JSON.parse(progress);

        //is reset required
            if (date !== today) {
                localStorage.setItem(LSNAME, JSON.stringify({
                    date: today,
                    DEFPROGRESS
                }));
                set(() => ({ date: today }));
            } 
            
        //load the save data
            else {
                const { learning, mimic, conversation, listening, freespeech } = JSON.parse(progress);
                set(() => ({
                    date:           date,
                    learning:       learning     ?? DEFPROGRESS.learning,
                    mimic:          mimic        ?? DEFPROGRESS.mimic,
                    conversation:   conversation ?? DEFPROGRESS.conversation,
                    listening:      listening    ?? DEFPROGRESS.listening,
                    freespeech:     freespeech   ?? DEFPROGRESS.freespeech
                }))
            }
        }

    //new content and progress
        else {
            localStorage.setItem(LSNAME, JSON.stringify({
                date: today,
                ...DEFPROGRESS,
            }));
            set(() => ({ date: today }));
        }
    },

    saveProgression() {
        setTimeout(() => {
            set( (state) => {
                localStorage.setItem(LSNAME, JSON.stringify({
                    date:           state.date,
                    learning:       state.learning,
                    mimic:          state.mimic,
                    conversation:   state.conversation,
                    listening:      state.listening,
                    freespeech:     state.freespeech
                }))
                return state;
            })
        }, 0); 
    },

    setLearning: (learning) => {
        set((state) => ({learning: {...state.learning, ...learning}}))
    },
    addMimicProgress: () => {
        set((state) => ({
            mimic: {
                ...state.mimic,
                duration: state.mimic.duration + 1
        }}))
    },
    addConversationTaken: () => {
        set((state) => ({
            conversation: {
                ...state.conversation, testTaken: state.conversation.testTaken + 1
        }}));
    },
    addListeningTaken: () => {
        set((state) => ({
            listening: {
                ...state.listening, testTaken: state.listening.testTaken + 1
        }}));
    },
    addFreespeechTaken: () => {
        set((state) => ({
            freespeech: {
                ...state.freespeech, testTaken: state.freespeech.testTaken + 1
        }}));
    }

}));
const useProgressState = createSelectors(progressState);
export default useProgressState;

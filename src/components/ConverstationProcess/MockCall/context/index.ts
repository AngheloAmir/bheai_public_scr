import Artyom from '@/lib/Artyom';
import { AccountType, Callflow } from '@/src/app/api/bheai/mockcall/route';
import { createSelectors }       from '@/src/appcontext/_selector';
import { create }                from 'zustand';

declare global {
    interface Window {
        audio:           HTMLAudioElement | null;
        Artyom_mockcall: Artyom
    }
}

interface MockCallInterface {
    //Account
    accountType :AccountType;
    setAccountType: (accountType: AccountType) => void;

    //timer
    calltimer: number;
    calltimerid: any;
    callflow   :Callflow;
    callsummary: string;

    //opening spiel
    isCustomerCalling   :boolean;       //
    isCallPickup        :boolean;       //the phone is answered by the CS
    setIsCustomerCalling: (isCustomerCalling: boolean) => void
    setCallPickup: (isCallPickup: boolean) => void

    //CS Response
    csname            :string;
    openingSpeil:     string;
    EmpathyStatement: string;
    enteredNumber     :string;
    enteredPetsName   :string;
    setCsname:        (csname: string) => void;
    setOpeningSpeil:     (openingSpeil: string) => void;
    setEmpathyStatement: (EmpathyStatement: string) => void;
    setEnteredNumber:    (enteredNumber :string) => void;
    setEnteredPetsName : (enteredPetsName :string) => void;

    //AI Response
    AICallDriver:     string;
    AICreditNumner:   string;
    AIReservations:   string;
    AIPetsName:       string;
    setAICallDriver:     (AICallDriver: string) => void;
    setAICreditNumner:   (AICreditNumner: string) => void;
    setAIReservations:   (AIReservations: string) => void;
    setAIPetsName:       (AIPetsName: string) => void;

    //==================================================
    clear: () => void;
    createAudio: (src: string) => void;
    playAudio:      () => void;
    startCallTimer: () => void;
    closeTimer:     () => void;
    setCallflow:    (callflow: Callflow) => void;
    setCallSummary: (callsummary: string) => void;
}

const mockcallState = create<MockCallInterface>()((set) => ({
    accountType: 'none',
    isCustomerCalling: false,
    isCallPickup: false,
    calltimer: 0,
    calltimerid: 0,
    callflow: 'none',
    callsummary:      '',

    csname: '',
    openingSpeil:     '',
    EmpathyStatement: '',
    enteredNumber:    '',
    enteredPetsName:  '',

    AICallDriver:     '',
    AICreditNumner:   '',
    AIReservations:   '',
    AIPetsName:       '',
    
    startCallTimer() {
        set((state) => {
            clearInterval(state.calltimerid);
            return {
                calltimerid: setInterval(() => {
                    set((state) => ({ calltimer: state.calltimer + 1 }))
                }, 1000)
            }
        })
    },
    closeTimer() {
        set((state) => ({ calltimerid: clearInterval(state.calltimerid) }));
    },

    clear() {
        set((state) => {
            if (window.audio) {
                window.audio.pause();
                window.audio = null;
            }

            clearInterval(state.calltimerid);

            return {
                accountType: 'none',
                isCallPickup: false,
                isCustomerCalling: false,
                calltimer: 0,
                callflow: 'none',
                callsummary: '',

                csname: '',
                openingSpeil:     '',
                EmpathyStatement: '',
                enteredNumber:    '',
                enteredPetsName:  '',
                
                AICallDriver:     '',
                AICreditNumner:   '',
                AIReservations:   '',
                AIPetsName:       '',
            }
        })
    },

    createAudio(src) {
        if (window.audio) {
            window.audio.pause();
            window.audio = null;
        
        }
        window.audio = new Audio(src);
    },

    playAudio() {
        if(window.audio) {
            window.audio.play();
        }
    },

    setAccountType(accountType) {
        set(() => ({ accountType }));
    },
    setCallflow(callflow) {
        set(() => ({ callflow }));
    },
    setIsCustomerCalling(isCustomerCalling) {
        set(() => ({ isCustomerCalling }));
    },
    setCallPickup(isCallPickup) {
        set(() => ({ isCallPickup }));
    },
    setAICallDriver(AICallDriver) {
        set(() => ({ AICallDriver }));
    },
    setAICreditNumner(AICreditNumner) {
        set(() => ({ AICreditNumner }));
    },
    setAIReservations(AIReservations) {
        set(() => ({ AIReservations }));
    },
    setAIPetsName(AIPetsName) {
        set(() => ({ AIPetsName }));
    },
    setEmpathyStatement(EmpathyStatement) {
        set(() => ({ EmpathyStatement }));
    },
    setOpeningSpeil(openingSpeil) {
        set(() => ({ openingSpeil }));
    },

    setEnteredNumber(enteredNumber) {
        set(() => ({ enteredNumber }));
    },
    setEnteredPetsName(enteredPetsName) {
        set(() => ({ enteredPetsName }));
    },
    setCsname(csname) {
        set(() => ({ csname }));
    },
    setCallSummary(callsummary) {
        set(() => ({ callsummary }));
    },
}));
const useMockCallState = createSelectors(mockcallState);
export default useMockCallState;

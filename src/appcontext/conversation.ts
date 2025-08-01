import { create } from 'zustand';
import { createSelectors } from './_selector';
import { Message } from '../app/ai/type';

declare global {
    interface Window {
        temp  :any;
        timer :any;
    }
}

/**
 * @example
 *  word  :string;
    border: 'none' | 'highlighted' | 'wrong';
 */
export interface WordDetails {
    word  :string;
    border: 'none' | 'highlighted' | 'wrong';
}

export type ConverstationType = 'introductory' | 'chat' | 'listening' | 'speech' | 'recording' | 'mockcall' | 'learning';

interface ConversationInterface {
    isOnConversation :boolean;
    convoState       :ConverstationType;
    conversationHistory: Message[];
    setIsOnConversation: (isOnConversation: boolean) => void;
    setConvoState:       (convoState :ConverstationType ) => void;
    setConvoHistory:     (conversationHistory: Message[]) => void;
    addConvoHistory:     (conversationHistory: Message) => void;
    modifyLastAddedConvo:(messsage :string) => void;
    clear:               () => void;

    //==================================
    started         :boolean;       //Tells if show the main interface for the function. True after the Instruction/notice is done
    onstarted       :() => void;    //Tells if started the main UI
    onEnded         :() => void;    //Use to tell if ended

    isRecording     :boolean;       //True if the user is recording his voice or talking
    isTTSTalking    :boolean;       //True if the TTS is still talking
    setIsRecording  :(isRecording:boolean) => void;
    setTTSTalking   :(isTTSTalking:boolean) => void;

    isUsingFavoriteSentence :boolean;   //True if the user is using a favorite sentence
    aiChatSuggestion    :string;        //AI generated response to the question indicated
    textToSend          :string;        //text to be send to the AI
    conversationEnded   :boolean;       //the conversation ended an it needed to be restarted
    hadSpeak            :boolean;       //Is the user has spoken or not
    showTextInputInModal:boolean;       //Used in Chat feature, display text input in the modal window
    convoHasEnded       :boolean;       //used to know if the conversation has ended and needs to be restarted
    restartconvo        :number;        //This value is not important, it is used to trigger a useEffect to restart the conversation
    wordsInAISentences  :WordDetails[]  //The array of words generated in  the "Mimic"/"pronouciation" feature
    hasPronouceError    :boolean;       //Is there an error in the pronouciation
    alwaysShowSuggestion: boolean;      //Show the suggestion in a mock call

    readWordSlowlyEventStart: number;
    readWordSlowlyEventEnd:   number;
    eventReadWordSlowlyStart: () => void;
    eventReadWordSlowlyEnd:   () => void; 

    setIsUsingFavoriteSentence :(isUsingFavoriteSentence: boolean) => void;
    setAiChatSuggestion     :(aiChatSuggestion: string) => void;
    setTextToSend           :(textToSend: string) => void;
    setConversationEnded    :(conversationEnded: boolean) => void;
    setHadSpeak             :(hadSpeak: boolean) => void;
    setShowTextInputInModal :(showTextInputInModal: boolean) => void;
    setConvoHasEnded        :(convoHasEnded: boolean) => void;
    restartConvoEvent       :() => void;
    setWordsInAISentences   :(wordsInAISentences: WordDetails[]) => void;
    setWordBorderAt         :(index :number) => void;
    setHasPronouceError     :(hasPronouceError: boolean) => void;
    setAlwaysShowSuggestion :(alwaysShowSuggestion: boolean) => void;

    activeListeningStory    :string;
    activeListeningQuestion :string;
    activeListeningAnswer   :string;
    setActiveListeningStory    :(activeListeningStory: string) => void;
    setActiveListeningQuestion :(activeListeningQuestion: string) => void;
    setActiveListeningAnswer   :(activeListeningAnswer: string) => void;

    timerBeforeNewAIRequest    :number;
    setTimerBeforeNewAIRequest :(timerBeforeNewAIRequest: number) => void;
}

const convorsationState = create<ConversationInterface>()((set) => ({
    isOnConversation: false,
    convoState:       'introductory',
    conversationHistory: [],
    started         :false,
    isRecording     :false,
    isTTSTalking    :false,
    aiChatSuggestion: '',
    textToSend: '',
    conversationEnded: false,
    hadSpeak: false,
    showTextInputInModal: false,
    restartconvo: 0,
    convoHasEnded: false,
    activeListeningStory: '',
    activeListeningQuestion: '',
    activeListeningAnswer: '',
    isUsingFavoriteSentence: false,
    wordsInAISentences: [],
    hasPronouceError: false,
    alwaysShowSuggestion: true,

    readWordSlowlyEventStart: 0,
    readWordSlowlyEventEnd:   0,
    timerBeforeNewAIRequest:  0,

    clear() {
        set(() => ({
            conversationHistory: [],
            started         :false,
            isRecording     :false,
            isTTSTalking    :false,
            aiChatSuggestion: '',
            textToSend: '',
            conversationEnded: false,
            hadSpeak: false,
            showTextInputInModal: false,
            convoHasEnded: false,
            activeListeningStory: '',
            activeListeningQuestion: '',
            activeListeningAnswer: '',
            isUsingFavoriteSentence: false,
            wordsInAISentences: [],
            hasPronouceError: false,
        }));
    },
    setIsOnConversation(isOnConversation) {
        set(() => ({ isOnConversation }));
    },
    setConvoState(convoState) {
        set(() => ({ convoState }));
    },
    setConvoHistory(conversationHistory) {
        set(() => ({ conversationHistory }));
    },

    addConvoHistory(conversationHistory) {
        set((state) => ({ conversationHistory: [...state.conversationHistory, conversationHistory] }));
    },

    modifyLastAddedConvo(messsage) {
        set((state) => {
            const copy = state.conversationHistory;
                  copy[ copy.length - 1].content = messsage;

            return {
                conversationHistory: copy,
            }
        });
    },

    setIsRecording(isRecording) {
        set(() => ({ isRecording }));
    },
    onstarted() {
        set(() => ({ started: true }));
    },
    onEnded() {
        set(() => ({ started: false }));
    },
    setTTSTalking(isTTSTalking) {
        set(() => ({ isTTSTalking }));
    },
    setAiChatSuggestion(aiChatSuggestion) {
        set(() => ({ aiChatSuggestion }));
    },
    setConversationEnded(conversationEnded) {
        set(() => ({ conversationEnded }));
    },
    setTextToSend(textToSend) {
        set(() => ({ textToSend }));
    },
    setHadSpeak(hadSpeak) {
        set(() => ({ hadSpeak }));
    },
    setShowTextInputInModal(showTextInputInModal) {
        set(() => ({ showTextInputInModal }));
    },
    restartConvoEvent() {
        set((state) => ({ restartconvo: state.restartconvo + 1 }));
    },
    setConvoHasEnded(convoHasEnded) {
        set(() => ({ convoHasEnded }));
    },
    
    setActiveListeningQuestion(activeListeningQuestion) {
        set(() => ({ activeListeningQuestion }));
    },
    setActiveListeningStory(activeListeningStory) {
        set(() => ({ activeListeningStory }));
    },
    setActiveListeningAnswer(activeListeningAnswer) {
        set(() => ({ activeListeningAnswer }));
    },

    setIsUsingFavoriteSentence(isUsingFavoriteSentence) {
        set(() => ({ isUsingFavoriteSentence }));
    },

    setWordsInAISentences(wordsInAISentences) {
        set(() => ({ wordsInAISentences }));
    },

    eventReadWordSlowlyStart() {
        set((state) => ({ readWordSlowlyEventStart: state.readWordSlowlyEventStart + 1 }));
    },

    eventReadWordSlowlyEnd() {
        set((state) => ({ readWordSlowlyEventEnd: state.readWordSlowlyEventEnd + 1 }));
    },
    
    setWordBorderAt(index) {
        set((state) => {
            const temp = state.wordsInAISentences;
            for(let i = 0; i < temp.length; i++) {
                temp[i].border = 'none';
            }

            if(index > -1)
                temp[index].border = 'highlighted';
            return { wordsInAISentences: temp };
        });
    },

    setHasPronouceError(hasPronouceError) {
        set(() => ({ hasPronouceError }));
    },
    
    setAlwaysShowSuggestion(alwaysShowSuggestion) {
        set(() => ({ alwaysShowSuggestion }));
    },

    setTimerBeforeNewAIRequest(timerBeforeNewAIRequest) {
        if(timerBeforeNewAIRequest <= 1) return;
        if(window.timer)
            clearInterval(window.timer);

        window.localStorage.setItem('GoogleAPIActivationGuestUser', "true");
        window.temp  = timerBeforeNewAIRequest;
        window.timer = setInterval(() => {
            if(window.temp < 0) {
                clearInterval(window.timer);
                window.localStorage.setItem('GoogleAPIActivationGuestUser', "false");
            }
            else {
                window.temp = window.temp - 1;
                set(() => ({ timerBeforeNewAIRequest: window.temp }));
            }
        }, 1000);
    }
}));
const useConversationState = createSelectors(convorsationState);
export default useConversationState;

//=================================================================================================================
//=================================================================================================================
/**Used to compare two sentences and mark the incorrect words */
export function markIncorrectWords(wordsByAI :WordDetails[], responseSentence :string) :WordDetails[] {
    if(responseSentence.length < 1) return wordsByAI;
    const responseWords = responseSentence.split(' ');
    const tempWords     = wordsByAI;

    for(let i = 0; i < wordsByAI.length; i++) {
        if(isNotSame(wordsByAI[i].word, responseWords[i])) {
            
        //check if the word appear after it
            if ((i + 1 < wordsByAI.length) && isSame(wordsByAI[i + 1].word, responseWords[i])) {
                tempWords[i].border = 'wrong';
                responseWords.splice(i, 1);
                i++;
            }

        //otherwise, mark this word wrong
            else 
                tempWords[i].border = 'wrong';
        }
    //same
        else
            tempWords[i].border = 'none';
    }

    return tempWords;
}

function isNotSame(a :string, b:string) {
    try {
        const normalize = (str :string) => str.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
        const normalizedStr1   = normalize(a);
        const normalizedStr2   = normalize(b);
        return normalizedStr1 !== normalizedStr2;

        // if (a.toLowerCase().replace(/[^a-z0-9]/g, '') !== b.toLowerCase().replace(/[^a-z0-9]/g, '')) 
        //     return true;
        // return false;
    }
    catch(err) {
        return false;
    }
}

export function isSame(a :string, b:string) {
    try {
        const normalize = (str :string) => str.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
        const normalizedStr1 = normalize(a);
        const normalizedStr2 = normalize(b);
        return normalizedStr1 === normalizedStr2;

        // if (a.toLowerCase().replace(/[^a-z0-9]/g, '') == b.toLowerCase().replace(/[^a-z0-9]/g, '')) 
        //     return true;
        // return false;
    }
    catch(err) {
        return false;
    }
}

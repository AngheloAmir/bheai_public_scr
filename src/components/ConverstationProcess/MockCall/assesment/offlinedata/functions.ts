import { ShapeCanvas } from "../subcomponents/Canvas";

export interface ASSESMENTDATA {
    question           :string[];
    suggestion         :string[];
    isRepeat           :boolean[];
    isHideQuestion     :boolean[];
    isHideSuggestion   :boolean[];
    isAutoSpeak        :boolean[];
}

export interface ASSESMENTWITHCANVAS extends ASSESMENTDATA {
    isUsingRandomCanvas:CanvasQuestions[];
    answer             :string[];
}

export interface CanvasQuestions {
    useCanvas: boolean;
    shapes:    Array<ShapeCanvas>;
}

export const DEF = {
    question: [], suggestion: [], isRepeat: [], isHideQuestion: [], isHideSuggestion: [], isAutoSpeak : []
}

export function shuffleArray(array :string[]) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }

    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }

    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }

    return array;
}

export function selectRandomElements(array :string[], numElements :number) {
    if (numElements > array.length) {
        throw new Error("Number of elements requested exceeds array length");
    }
    
    const shuffledArray = shuffleArray(array);
    return shuffledArray.slice(0, numElements);
}

export function addPeriodAfterTwoWords(sentence :string) {
    var words = sentence.split(" ");
    var modifiedWords = [];
    for (var i = 0; i < words.length; i++) {
        modifiedWords.push(words[i]);
        if ((i + 1) % 2 === 0) {
            modifiedWords.push(".");
        }
    }
    var modifiedSentence = modifiedWords.join(" ");
    return modifiedSentence;
}

export function randomize(sentence :string) {
    var words = sentence.split(".");
    for (var i = words.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var temp = words[i];
        words[i] = words[j];
        words[j] = temp;
    }
    var modifiedSentence = words.join(".");
    return modifiedSentence;
}

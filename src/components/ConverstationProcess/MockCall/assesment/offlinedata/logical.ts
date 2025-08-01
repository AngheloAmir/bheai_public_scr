import { ASSESMENTWITHCANVAS } from "./functions";

export function createLogicalQuestion() :ASSESMENTWITHCANVAS {
    const AssestmentData :ASSESMENTWITHCANVAS = {
        question           :[],
        suggestion         :[],
        isRepeat           :[],
        isHideQuestion     :[],
        isHideSuggestion   :[],
        isAutoSpeak        :[],
        isUsingRandomCanvas:[],
        answer:             [],
    }

    // AssestmentData.question.        push("Part One: Say the correct number of shape based on the question. Hit Button when you are ready ");
    // AssestmentData.suggestion.      push("Say anything when you are ready");
    // AssestmentData.isRepeat.        push(false);
    // AssestmentData.isHideQuestion.  push(false);
    // AssestmentData.isHideSuggestion.push(false);
    // AssestmentData.isAutoSpeak.     push(false);
    // //@ts-ignore
    // AssestmentData.answer.          push(undefined);
    // AssestmentData.isUsingRandomCanvas.push({ useCanvas: false, shapes: []})

    //####################################################################################################################
    const NUMBER_OF_ASSESMENT_FOR_PART_A = 5;
    const NUMBER_OF_SHAPES_FOR_PART_A    = 7;
    const MAX_SPEED_FACTOR_FOR_PART_A    = 3;
    ADD_SHAPEASSESMENT(
        AssestmentData,
        NUMBER_OF_ASSESMENT_FOR_PART_A,
        NUMBER_OF_SHAPES_FOR_PART_A,
        MAX_SPEED_FACTOR_FOR_PART_A,
    );

    const NUMBER_OF_ASSESMENT_FOR_PART_B = 3;
    const NUMBER_OF_SHAPES_FOR_PART_B    = 10;
    const MAX_SPEED_FACTOR_FOR_PART_B    = 5;
    ADD_SHAPEASSESMENT(
        AssestmentData,
        NUMBER_OF_ASSESMENT_FOR_PART_B,
        NUMBER_OF_SHAPES_FOR_PART_B,
        MAX_SPEED_FACTOR_FOR_PART_B,
    );

    //####################################################################################################################
    // AssestmentData.question.        push("Part Two: Say the correct answer. Hit Button when you are ready ");
    // AssestmentData.suggestion.      push("Say anything when you are ready");
    // AssestmentData.isRepeat.        push(false);
    // AssestmentData.isHideQuestion.  push(false);
    // AssestmentData.isHideSuggestion.push(false);
    // AssestmentData.isAutoSpeak.     push(false);
    // AssestmentData.isUsingRandomCanvas.push({ useCanvas: false, shapes: []})
    // //@ts-ignore
    // AssestmentData.answer.          push(undefined);

    ADD_MATHASSESMENT(AssestmentData, 8);

    return AssestmentData;
}


//####################################################################################################################
//####################################################################################################################
const SHAPETYPE = ['square', 'circle', 'triangle', 'pentagon', 'octagon'];
const COLORTYPE = ['red', 'orange', 'green', 'blue', 'black', 'brown', 'pink', 'teal'];
const MAXCOUNTLESS  = 0.6; //60 percent of the max count
const MINSIZE       = 15;
const MAXSIZE       = 50;

function ADD_SHAPEASSESMENT(AssestmentData :any, NUMBER_OF_ASSESMENT :number, NUMBER_OF_SHAPES :number, MAXSPEED :number) {
    for(let i = 0; i < NUMBER_OF_ASSESMENT; i++) {
        const shapeToAsk  = SHAPETYPE[ Math.floor(Math.random() * SHAPETYPE.length)];
        const colorToAsk  = COLORTYPE[ Math.floor(Math.random() * COLORTYPE.length)];
        const numberToAsk = Math.floor(Math.random() * (NUMBER_OF_SHAPES * MAXCOUNTLESS) + 1);
        
        let   remaining      = NUMBER_OF_SHAPES - numberToAsk;
        const shapeData :any = [];

    //Add the shapes first for the question
        for(let j = 0; j < numberToAsk; j++) {
            shapeData.push({
                shape: shapeToAsk,
                size:  Math.random() * MAXSIZE + MINSIZE,
                color: colorToAsk,
                speed: MAXSPEED,
            });
        }

    //Add the other shapes for the suggestion
    //and make sure the color is not same as the question but allowing same shape
        for(let j = 0; j < remaining; j++) {
            const shapeType  = SHAPETYPE[ Math.floor(Math.random() * SHAPETYPE.length)];
            const colorType  = COLORTYPE[ Math.floor(Math.random() * COLORTYPE.length)]; 
            if( colorType !== colorToAsk ) {
                shapeData.push({
                    shape: shapeType,
                    size:  Math.random() * MAXSIZE + MINSIZE,
                    color: colorType,
                    speed: MAXSPEED,
                });
            }
            else 
                j--;
        }

    //add the question
        AssestmentData.question.        push(`How many ${colorToAsk} ${shapeToAsk} do you see?`);
        AssestmentData.suggestion.      push("Count the asked shapes, provide only the number");
        AssestmentData.isRepeat.        push(false);
        AssestmentData.isHideQuestion.  push(false);
        AssestmentData.isHideSuggestion.push(false);
        AssestmentData.isAutoSpeak.     push(false);
        AssestmentData.answer.          push(`${numberToAsk}`);
        AssestmentData.isUsingRandomCanvas.push({
            useCanvas: true,
            shapes: [
                ...shapeData
            ], 
        })
    }
}

//####################################################################################################################
//####################################################################################################################
const MATH_QUESTION_TYPE = ['add', 'minus', 'multiply', 'divide'];

function ADD_MATHASSESMENT(AssestmentData :any, NUMBER_OF_ASSESMENT :number) {
    for(let i = 0; i < NUMBER_OF_ASSESMENT; i++) {
        const operation = MATH_QUESTION_TYPE[ Math.floor(Math.random() * MATH_QUESTION_TYPE.length)];
        let firstnumber  = Math.floor(Math.random() * 100);
        let secondnumber = Math.floor(Math.random() * 100);
        let answer       = 0;

        switch( operation ) {
            case 'add':
                firstnumber  = Math.floor(Math.random() * 100 + 10);
                secondnumber = Math.floor(Math.random() * 100 + 10);
                answer       = firstnumber + secondnumber;
                break;

            case 'minus':
                firstnumber  = Math.floor(Math.random() * 200 + 100);
                secondnumber = Math.floor(Math.random() * 100 + 10);
                answer       = firstnumber - secondnumber;
                break;

            case 'multiply':
                firstnumber  = Math.floor(Math.random() * 10 + 1);
                secondnumber = Math.floor(Math.random() * 10 + 1);
                answer       = firstnumber * secondnumber;
                break;

            case 'divide':
                answer       = Math.floor(Math.random() * 10 + 1);
                secondnumber = Math.floor(Math.random() * 10 + 1);
                firstnumber  = secondnumber * answer;
                break;
        }

        AssestmentData.question.        push(`What is ${firstnumber} ${operation} by ${secondnumber}?`);
        AssestmentData.suggestion.      push("");
        AssestmentData.isRepeat.        push(false);
        AssestmentData.isHideQuestion.  push(false);
        AssestmentData.isHideSuggestion.push(false);
        AssestmentData.isAutoSpeak.     push(false);
        AssestmentData.answer.          push(`${answer}`);
        AssestmentData.isUsingRandomCanvas.push({ useCanvas: false, shapes: [] })
    }
}

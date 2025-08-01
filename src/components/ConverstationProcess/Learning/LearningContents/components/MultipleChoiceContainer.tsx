import AI_Do from "@/src/app/ai";
import { AIRespondResult } from "@/src/app/ai/type";
import { QuestionProp, BODY_LEARNING, LearningType } from "@/src/app/api/bheai/learning/route";
import useConversationState from "@/src/appcontext/conversation";
import useUserPrefState from "@/src/appcontext/userpreferences";
import { useState } from "react";
import { TextData } from "../../Data/textdata";
import MultipleChoices from "./MultipleChoices";

interface Props {
    intro?: TextData;
    onSaveProgression: () => void;
    
    linkPath: string;
    dataSubmit: any;
}

export default function MultipleChoiceContainer(props : Props) {
    const { inivitationCode }        = useUserPrefState();
    const setTimerBeforeNewAIRequest = useConversationState.use.setTimerBeforeNewAIRequest();
    const [started, setStarted]      = useState(false);
    const [loading, setLoading]      = useState(false);
    const [hasMadeAnswer, setHasMadeAnswer] = useState(false);
    const [isCorrect, setIsCorrect]         = useState(false);
    const [choiceindex, setChoiceIndex]     = useState(-1);
    const [questions, setQuestion]   = useState<QuestionProp>({
        question: '',
        answer:   '',
        reason:   '',
        choices: {
            a: '',
            b: '',
            c: '',
            d: ''
        }
    });

    async function getResponseFromAI() {
        setLoading(true);
        setHasMadeAnswer(false);
        setChoiceIndex(-1);
        setQuestion({
            question: '',
            answer:   '',
            reason:   '',
            choices: {
                a: '',
                b: '',
                c: '',
                d: ''
            }
        });

        const response :AIRespondResult = 
            await AI_Do(
                'chat_completion',
                'default',
                [],
                props.linkPath,
                {
                    ...props.dataSubmit,
                    invitationname: inivitationCode.name,
                    invitationkey:  inivitationCode.key
                } as BODY_LEARNING,
            );

        let wait = 10;
        try {
            const i = JSON.parse(response.data.trim()) as any;
            wait    = i.waitbefore;
        } catch(err) {
            alert( err )
            return;
        }
        setTimerBeforeNewAIRequest(wait);
        
        if(!response.error) {
            try {
                const d = JSON.parse(response.result.trim()) as QuestionProp;
                setQuestion(d);
            }
            catch(err) {
            }
        }
        else {
            alert('Error occurred. Please try again. ' + response.result);
        }

        setLoading(false);
    }

    return (
        <MultipleChoices
            isStarted={started}
            intro={props.intro}
            question={questions.question}
            choices={questions.choices}
            answer={questions.answer}
            reason={questions.reason}
            isLoading={loading}
            onSaveProgression={props.onSaveProgression}
            getResponseFromAI={getResponseFromAI}
            setStarted={(started : boolean) => setStarted(started)}
            hasMadeAnswer={hasMadeAnswer}
            setHasMadeAnswer={setHasMadeAnswer}
            isCorrect={isCorrect}
            setIsCorrect={setIsCorrect}
            choiceindex={choiceindex}
            setChoiceIndex={setChoiceIndex}
        />
    );
}

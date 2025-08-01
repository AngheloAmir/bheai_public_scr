import { useState } from "react";
import SelectWhatToLearn from "./SelectWhatToLearn";
import USStateAbbr from "./LearningContents/USStateAbbr";
import LearnGeo    from "./LearningContents/LearnGeo";
import GrammarPartOfSpeech  from "./LearningContents/GrammarPartOfSpeech";
import GrammarTense         from "./LearningContents/GrammarTense";
import GrammarPreposition   from "./LearningContents/GrammarPreposition";
import GrammarEngles from "./LearningContents/GrammarEngles";
import GrammarSVA from "./LearningContents/GrammarSVA";

export default function Learning() {
    const [whatToLearn, setWhatToLearn] = useState(0);

    return (
        <div>
           { whatToLearn == 0 && <SelectWhatToLearn  setWhatToLearn={setWhatToLearn} /> }
           { whatToLearn == 1 && <USStateAbbr/> }
           { whatToLearn == 2 && <LearnGeo /> }
           { whatToLearn == 3 && <GrammarPartOfSpeech /> }
           { whatToLearn == 4 && <GrammarTense /> }
           { whatToLearn == 5 && <GrammarPreposition /> }
           { whatToLearn == 6 && <GrammarEngles /> }
           { whatToLearn == 7 && <GrammarSVA /> }
        </div>
    );
}

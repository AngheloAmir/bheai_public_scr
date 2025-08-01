import TextDataRenderer from "../ConverstationProcess/Learning/Data/TextDataRenderer";

const TIPS = {
    title: `Versat Tips`,
    document: [
        {
            title: `Introduction`,
            text: `The Versant Spoken Language Test is a special exam designed to check how well you speak English, especially for jobs where you talk to customers`
        },
        {
            title: `Format: The test has different parts`,
            text: `A (Reading): You read some sentences out loud.
            B (Repeat): You say the same sentences after hearing them.
            C (Short Answer Questions): You answer some questions.
            D (Sentence Builds): You make sentences.
            E (Story Retelling): You tell a story.
            F (Open Questions): You answer questions in your own words.`
        },
        {
            title: `Tip# 1`,
            text: `Avoid silence at all costs. While ideally, you'd answer every question perfectly, if you panic, saying anything in English is better than silence. Even if it's unrelated to the question, keep speaking. Also, try to match Versant's intonation—ask questions like questions, and exclaim like Versant does.`
        },
        {
            title: `Tip #2`,
            text: `Talk Slow. Not only does this help meet the 30-40 seconds requirement for each response, but it also aids in clear pronunciation. Enunciating each word clearly improves overall communication.`
        },
        {
            title: `Tips #3`,
            text: `Fillers are a no-no. Words like "um," "uh," and equivalents in other languages detract from your speech. Practice speaking without these unnecessary pauses and sounds to enhance your English fluency. With consistent practice, exposure to English media, and reading, you'll find it easier to speak without fillers over time.`
        },
    ]
}


export default function VersatTips() {
    return(
        <div className="mb-10 pb-10">
            <TextDataRenderer data={TIPS} />
        </div>
    )
} 

import ListOfNotes from "./MyNotes/ListOfNotes";
import { useEffect, useState } from "react";
import NoteViewer from "./MyNotes/NoteViewer";

export const LOCALSTORAGENAME = 'BHEAI_MyNotes';
export interface NOTESINTERFACE {
    notes: Notes[];
}

export interface Notes {
    name: string;
    text:string
}

export default function MyNotes() {
    const [selectedNotes, setSelectedNotes] = useState(-1);
    const [notes, setnotes] = useState<NOTESINTERFACE>({notes: []});

    useEffect(() => {
        const storedNotes = localStorage.getItem(LOCALSTORAGENAME);
        if(storedNotes) {
            setnotes(JSON.parse(storedNotes));
        }
    }, []);

    function updateNotes() {
        const storedNotes = localStorage.getItem(LOCALSTORAGENAME);
        if(storedNotes) {
            setnotes(JSON.parse(storedNotes));
        }
    }

    if(selectedNotes == -1)
        return <ListOfNotes
            setSelectedNotes={setSelectedNotes}
            notes={notes}
            setnotes={setnotes}
        />

    return <NoteViewer 
        setSelectedNotes={setSelectedNotes}
        notes={notes}
        setnotes={setnotes}
        index={selectedNotes}
        updateNotes={updateNotes}
    />
} 

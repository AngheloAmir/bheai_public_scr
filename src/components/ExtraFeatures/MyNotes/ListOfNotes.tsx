import { Button, Card, CardBody, CardHeader } from "@nextui-org/react";
import { LOCALSTORAGENAME, Notes } from "../MyNotes";
import { NotebookPen } from "lucide-react";

export default function ListOfNotes({setSelectedNotes, notes, setnotes} : any) {
    function addNote() {
        const newNote = prompt('Enter new note name');
        if(!newNote) return;
        const newNotes = [...notes.notes, {name: newNote, text: ''}];
        setnotes({notes: newNotes});
        localStorage.setItem(LOCALSTORAGENAME, JSON.stringify({notes: newNotes}));
    }

    return(
        <div>
        <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            columnGap: '10px',
            rowGap:    '10px',
            width:     '95%',
            margin:    '16px auto',
            }}>
            
            { notes.notes.map((note :Notes, index :number) => {
                return (
                    <Card key={index}>
                        <CardHeader>
                            { note.name }
                        </CardHeader>
                        <CardBody>
                            <Button color="primary" onClick={() => setSelectedNotes(index)}>  Open </Button>
                        </CardBody>
                    </Card>
                );
            })}
        </div>

        <Button color="success" onClick={addNote} className="ml-5 mb-5"> <NotebookPen /> Add New Note </Button>
        </div>
    )
} 

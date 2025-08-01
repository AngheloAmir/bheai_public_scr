import { Button, Card, CardBody, CardHeader, Textarea } from "@nextui-org/react";
import { Edit, Save, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { LOCALSTORAGENAME } from "../MyNotes";

export default function NoteViewer({setSelectedNotes, updateNotes, notes, setnotes, index} : any) {
    const [text, setText] = useState('');
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        setText(notes.notes[index].text);    
    }, []);

    function deleteNote() {
        const isdelete = confirm('Delete this note?');
        if(isdelete) {
            const newNotes = [...notes.notes];
            newNotes.splice(index, 1);
            setnotes({notes: newNotes});
            localStorage.setItem(LOCALSTORAGENAME, JSON.stringify({notes: newNotes}));
            updateNotes();
            setSelectedNotes(-1);
        }
    }

    function RenameNote() {
        const newname = prompt('Enter new name', notes.notes[index].name);
        if(newname) {
            const newNotes = [...notes.notes];
            newNotes[index].name = newname;
            setnotes({notes: newNotes});
            localStorage.setItem(LOCALSTORAGENAME, JSON.stringify({notes: newNotes}));
            updateNotes();
            setSelectedNotes(index);
        }
    }

    function SaveNote() {
        const newNotes = [...notes.notes];
        newNotes[index].text = text;
        setnotes({notes: newNotes});
        localStorage.setItem(LOCALSTORAGENAME, JSON.stringify({notes: newNotes}));
        setIsEditing(false);
    }

    return ( 
        <div className="w-11/12 mx-auto mt-3">
            <Card>
                <CardHeader>
                    <h1 className="w-full w-9/12"> { notes.notes[index].name } </h1>
                    <div className="flex flex-row w-full">
                        <Button className="w-full" color="primary" onClick={RenameNote}>
                           <Edit />
                        </Button>
                        <div className="w-3/12"></div>
                        <Button className="w-full" color="danger" onClick={deleteNote}>
                            <Trash2 />
                        </Button>
                    </div>
                </CardHeader>

                { isEditing ?
                    <CardBody>
                        <Textarea 
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            maxRows={16}
                            autoComplete="off"
                        />
                        <Button color="success" className="mt-5" onClick={SaveNote}> <Save /> Save</Button>
                    </CardBody>
                    :
                    <CardBody>
                        <p> { text } </p>

                        <div className="mt-5">
                            <Button color="success" className="w-3/12 mt-5" onClick={() => setIsEditing(true)}> Edit</Button>
                            <Button className="ml-5 w-3/12 mt-5" variant="light" onClick={() => setSelectedNotes(-1)}> Close</Button>
                        </div>
                    </CardBody>
                }
            </Card>
        </div>
    );
}

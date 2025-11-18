import CreateNote from "./CreateNote"
import Note from "./Note"
import { useState, useEffect } from "react"
import { v4 as uuid } from 'uuid';
import "../css/Note.css";

const Notes = () => {
    const [notes, setNotes] = useState([])
    const [loading, setLoading] = useState(true);
    const [inputText, setInputText] = useState("")

    const textHandler = (e) => {
        setInputText(e.target.value)
    }

    const saveHandler = () => {
        setNotes((prevState) => [
            ...prevState,
            {
                id: uuid(),
                text: inputText
            }
        ]);
        setInputText('')
    }

    const deleteNote = (id) => {
        const filteredNotes = notes.filter((note) => note.id !== id);
        setNotes(filteredNotes)
    }

    useEffect(() => {
        const data = JSON.parse(localStorage.getItem("Notes"));
        if (Array.isArray(data) && data.length > 0) {
            setNotes(data)
        }
        setLoading(false)
    }, [])

    useEffect(() => {
        if (!loading) {
            localStorage.setItem('Notes', JSON.stringify(notes))
        }
    }, [notes, loading])

    if (loading) {
        return <div>Loading...</div>
    }
    return (
        <div className="notes">
            {
                notes.map(note => (
                    <Note key={note.id} id={note.id} text={note.text} deleteNote={deleteNote} />
                ))
            }
            <CreateNote
                textHandler={textHandler}
                saveHandler={saveHandler}
                inputText={inputText}
            />
        </div>
    )
}
export default Notes
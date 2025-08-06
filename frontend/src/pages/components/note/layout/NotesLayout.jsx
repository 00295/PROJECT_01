import {useState, useEffect} from 'react';
import { Card, Space } from 'antd';

import useUser from '../../../../hooks/useUser';
import useError from '../../../../hooks/useError';
import api from '../../../../api';

import NotesSaveButton from '../button/NotesSaveButton';
import NotesDeleteButton from '../button/NotesDeleteButton';
import InputTitle from '../input/InputTitle';
import InputNotes from '../input/InputNotes';
import EditNoteButton from '../../auth/button/EditNoteButton';


const errorStyle = {
    color: "#ff4040",
    cursor: 'default',
}

const CardStyle = {
    marginTop: '5%',
    marginRight: 'auto',
    marginLeft: 'auto',
    width: '60%',
    padding: "15px 15px",
    backgroundColor: '#161626',
    borderRadius: '10px',
    display: 'flex' 
}

const InputDivStyle = {
    marginTop: '2%',
    marginRight: 'auto',
    marginLeft: 'auto',
    width: '60%',
    padding: "15px 15px",
    backgroundColor: '#161626',
    borderRadius: '10px',
}


const InlineButtonDiv = {
    display: "flex",
    justifyContent: "space-around"
}

export default function NotesLayout(){
    const[title, setTitle] = useState("")
    const[note, setNote] = useState("")
    const[start_note, setStartNote] = useState([])
    const[editNoteId, setEditNoteId] = useState(null);
    const[editTitle, setEditTitle] = useState("")
    const[editNote, setEditNote] = useState("")
    const{error, setError} = useError()

    const {user, loading} = useUser()


    const noteAdd = async () =>{
        setError(undefined)
        try{
            if (user){
            if (editNoteId !== null){
                await api.post("/update/note",{id: editNoteId, title: editTitle, note:editNote})
                setEditNoteId(null)
                setEditTitle("")
                setEditNote("")
            }else{
                console.log(title, note)
                await api.post("/write/note",{title, note})
                setNote("")
                setTitle("")
            }          
        }
        setTimeout(funcNotes, 100)
        }catch(err){
            setError(err)
        }
        
    }

    const funcEditNote = (itemId) =>{
        setEditNoteId(itemId)
    }


    useEffect(() =>{
        if(editNoteId !== null){
            const noteToEdit = start_note.find(note => note.id === editNoteId)
            if (noteToEdit){
                setEditNote(noteToEdit.note)
                setEditTitle(noteToEdit.title)
            }

        }

    }, [editNoteId, start_note])


    const deleteNote = async (itemId) =>{
        await api.post("/delete/note",{id: itemId})
        setStartNote(new_note => new_note.filter((el => el.id !== itemId)))
    }

    const funcNotes = async() => {
            const response = await api.get("/user_note")
            setStartNote(response.data)
        }

    useEffect(() =>{
        funcNotes()
    },[])

    return(
        <div>
            {start_note.length > 0 ?(
                <Space direction="vertical" size="middle" style={CardStyle}>
                {start_note.map((item) =>(
                    <div key={item.id}>
                        {editNoteId === item.id ?(
                            <div>
                                <InputTitle onChange={(event) => setEditTitle(event.target.value)} value={editTitle} status={error?.title && "error"}></InputTitle>
                                { error?.title && <p style={errorStyle}>{error.title}</p>}
                                <InputNotes  onChange={(event) => setEditNote(event.target.value)} value={editNote} status={error?.note && "error"}></InputNotes>
                                {error?.note && <p style={errorStyle}>{error.note}</p>}
                                <div style={InlineButtonDiv}>
                                    <NotesSaveButton onClick={noteAdd}></NotesSaveButton>
                                    <NotesDeleteButton onClick={() => setEditNoteId(null)}></NotesDeleteButton>
                                </div>
                            </div>
                        ):(
                            <div>
                                <Card title={item.title} size="small">
                                    <p>{item.note}</p>
                                </Card>
                                <div style={InlineButtonDiv}>
                                    <EditNoteButton onClick={() => funcEditNote(item.id)}></EditNoteButton>
                                    <NotesDeleteButton onClick={() => deleteNote(item.id)}></NotesDeleteButton>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
                </Space>
            ):(
                <p>ssjsj</p>
            )}
            <div style={InputDivStyle}>
                <InputTitle  onChange={(event) => setTitle(event.target.value)} value={title} status={error?.title && "error"}></InputTitle>
                { error?.title && <p style={errorStyle}>{error.title}</p>}
                <InputNotes  onChange={(event) => setNote(event.target.value)} value={note} status={error?.note && "error"}></InputNotes>
                { error?.note && <p style={errorStyle}>{error.note}</p>}
                <div style={InlineButtonDiv}>
                    <NotesSaveButton onClick={noteAdd}></NotesSaveButton>
                    <NotesDeleteButton></NotesDeleteButton>
                </div>
            </div>
        </div>
    )
}
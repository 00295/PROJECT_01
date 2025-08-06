import { Button} from 'antd';


export default function EditNoteButton({onClick}){
    return(
        <Button color='cyan' variant="solid" onClick={onClick}>Edit</Button>
    )
}
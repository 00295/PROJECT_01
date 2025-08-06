import { Button} from 'antd';


export default function NotesDeleteButton({onClick}){
    return(
        <Button color='danger' variant="solid" onClick={onClick}>DELETE</Button>
    )
}
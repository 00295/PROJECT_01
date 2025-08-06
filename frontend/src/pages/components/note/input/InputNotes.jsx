import { Input} from 'antd';

const MarginTop ={
    marginTop: "1%"
}

export default function InputNotes({onChange,value, status}){
    return(
        <Input.TextArea rows={4} style={MarginTop} placeholder='Input Notes' onChange={onChange} value={value} status={status}/>
    )
}
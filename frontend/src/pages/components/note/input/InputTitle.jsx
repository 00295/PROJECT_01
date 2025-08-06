import {Input} from 'antd';

export default function InputTitle({onChange, value, status}){
    return(
        <Input placeholder="title" onChange={onChange} value={value} status={status}/> 
    )
}
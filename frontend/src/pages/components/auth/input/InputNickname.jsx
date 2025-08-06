import {Input} from 'antd';

const marginTopText = {
    color: 'white',
    marginTop: "3%",
    cursor: 'default',
    fontFamily: 'Arial',
    fontSize: '14px'
}

const marginTop = {
    marginTop: "3%"
}

export default function InputNickname({onChange, placeholder, status}){
    return(
        <div>
            <p style={marginTopText}>Nickname</p>
            <Input placeholder={placeholder} style={marginTop} onChange={onChange} maxLength={25} status={status}/>
        </div>
    )
}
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

export default function InputPassword({onChange, placeholder, status, pText}){
    return(
        <div>
            <p style={marginTopText}>{pText? (pText):("Password")}</p>
            <Input.Password placeholder={placeholder} style={marginTop} onChange={onChange} maxLength={25} status={status}/>
        </div>
    )
}
import { Button } from 'antd';

const buttonStyle = {
    marginTop: "5%",
    width: '100%',
    borderRadius: '0.4em',
    marginRight: 'auto',
    marginLeft: 'auto',
}

export default function LoginButton({onClick, text}){
    return(
        <Button type="primary" style={buttonStyle} onClick={onClick}>{text? (text):("Sign In")}</Button>
    )
}


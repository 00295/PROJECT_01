import { useEffect, useState } from 'react';

import api from '../api';
import useError from '../hooks/useError';

import ErrorAlert from './components/auth/alert/errorAlert';
import CointeinerLoginLayout from "./components/auth/layout/ContainerLoginLayout";
import InputEmail from './components/auth/input/InputEmail';
import InputNickname from './components/auth/input/InputNickname';
import InputPassword from './components/auth/input/InputPassword';
import LoginButton from './components/auth/button/LoginButton';
import DownLoginLayout from './components/auth/layout/DownLoginLayout';
import ValidationEmailLayout from './components/auth/layout/ValidationEmailLayoit';


const errorStyle = {
    color: "#ff4040",
    cursor: 'default',
}

const ValidationEmailStyle = {
    textAlign: 'center',
    color: 'white',
}


const marginTopText = {
    color: 'white',
    marginLeft: '15%',
    marginTop: "5%",
    marginBottom: '5%',
    cursor: 'default',
    fontFamily: 'Arial',
    fontSize: '14px'
}

const h1style = {
    color: "white",
    cursor: 'default',
    marginLeft: '29%',
}

const DivStyle = {
    marginRight: 'auto',
    marginLeft: 'auto',
    padding: "15px 15px",
  };

export default function RegisterPage(){

    const[email, setEmail] = useState('')
    const[nickname, setNickname] = useState('')
    const[password, setPassword] = useState('')
    const[rPassword, setRPassword] = useState('')
    const{error, setError} = useError()
    const[message, setMessage] = useState(false)

    const registerSubmit = async () =>{
        setError(undefined)
        try{
            const response = await api.post("/register", {email, password, nickname, repeat_password: rPassword})
            setMessage(true)
        }catch(err){
            setError(err)
        }
    }


    return(
        <div style={DivStyle}>
            {message === false ? 
            (   
                <div>    
                    <CointeinerLoginLayout>
                        <h1 style={h1style}>Register</h1>
                        {error?.email && <ErrorAlert errorText={error.email}></ErrorAlert>}
                        {error?.nickname && <ErrorAlert errorText={error.nickname}></ErrorAlert>}
                        {error?.password && <ErrorAlert errorText={error.password}></ErrorAlert>}
                        {error?.repeat_password && <ErrorAlert errorText={error.repeat_password}></ErrorAlert>}
                        <InputEmail placeholder="email" onChange={(event) => setEmail(event.target.value)} status={error?.email && "error"}></InputEmail>
                        <InputNickname placeholder="nickname" onChange={(event) => setNickname(event.target.value)} status={error?.nickname && "error"}></InputNickname>
                        <InputPassword placeholder="Пароль" onChange={(event) => setPassword(event.target.value)} status={error?.password && "error"}></InputPassword>
                        <InputPassword placeholder="Повторите Пароль" onChange={(event) => setRPassword(event.target.value)} status={error?.repeat_password && "error"}></InputPassword>
                        <LoginButton onClick={registerSubmit}text={"Register"}></LoginButton>
                    </CointeinerLoginLayout>
                    <DownLoginLayout>
                        <p style={marginTopText}>Already have an account?
                        <a href="/login"> Sign in</a>
                        </p>
                    </DownLoginLayout>
                </div>
            ): (
                <ValidationEmailLayout>
                    <p style={ValidationEmailStyle}>A confirmation email has been sent to your email address</p>
                </ValidationEmailLayout>
            )}
        </div>
    )
}
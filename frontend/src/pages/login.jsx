import { useState } from 'react';

import api from '../api';
import useError from '../hooks/useError';


import ErrorAlert from './components/auth/alert/errorAlert';
import LoginButton from "./components/auth/button/LoginButton";
import InputEmail from "./components/auth/input/InputEmail";
import InputPassword from "./components/auth/input/InputPassword";
import CointeinerLoginLayout from "./components/auth/layout/ContainerLoginLayout";
import DownLoginLayout from "./components/auth/layout/DownLoginLayout";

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
    marginLeft: '36%',
}

const DivStyle = {
    marginRight: 'auto',
    marginLeft: 'auto',
    padding: "15px 15px",
  };


export default function LoginPage({children}){

    const[email, setEmail] = useState('')
    const[password, setPassword] = useState('')
    const[user, setUser] = useState(null)
    const{error, setError} = useError()

    const loginSubmit = async () =>{
        setError(undefined)
        try{
            await api.post("/login", { email, password }, { withCredentials: true })
            window.location.assign('/notes')
        }catch(err){
            setError(err)
        }
    }

    return(
        <div style={DivStyle}>
            <CointeinerLoginLayout> 
                <h1 style={h1style}>Login</h1>
                { error?.email && <ErrorAlert errorText={error.email}></ErrorAlert>}
                { error?.password && <ErrorAlert errorText={error.password}></ErrorAlert>}
                <InputEmail onChange={(event) => setEmail(event.target.value)} status={error?.email && "error"}></InputEmail>
                <InputPassword onChange={(event) => setPassword(event.target.value)} status={(error?.email || error?.password) && "error"}></InputPassword>
                <LoginButton onClick={loginSubmit}></LoginButton>
            </CointeinerLoginLayout>
            <DownLoginLayout>
                <p style={marginTopText}>New to project01?
                <a href="/register"> Create an account</a>
                </p>
            </DownLoginLayout>
        </div>
    )
}
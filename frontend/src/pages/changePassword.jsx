import { useState } from 'react';

import api from '../api';
import useError from '../hooks/useError';

import ErrorAlert from './components/auth/alert/errorAlert';
import HeaderLayout from "./components/note/layout/HeaderLayout";
import CointeinerLoginLayout from "./components/auth/layout/ContainerLoginLayout"
import InputPassword from "./components/auth/input/InputPassword"
import LoginButton from "./components/auth/button/LoginButton"


const errorStyle = {
    color: "#ff4040",
    cursor: 'default',
}


export default function ChangePassword(){
    const [password, setPassword] = useState(' ')
    const [newPassword, setNewPassword] = useState(' ')
    const [repeatNewPassword, setRepeatNewPassword] = useState(' ')
    const {error, setError} = useError()



    const changePasswordSubmit = async () => {
        setError(undefined)
        try{
            await api.post("/change/password", {password, new_password: newPassword, repeat_new_password: repeatNewPassword})
            window.location.assign('/')
        }catch(err){
            setError(err)
        }
        
    }


    return(
        <div>
            <HeaderLayout></HeaderLayout>
            <CointeinerLoginLayout>  
                { error?.password && <ErrorAlert errorText={error.password}></ErrorAlert>}
                {error?.new_password && <ErrorAlert errorText={error.new_password}></ErrorAlert>}
                {error?.repeat_new_password && <ErrorAlert errorText={error.repeat_new_password}></ErrorAlert>} 
                <InputPassword pText={"Input old password"} onChange={(event) => setPassword(event.target.value)} status={error?.password && "error"}></InputPassword>
                <InputPassword pText={"Input new password"} onChange={(event) => setNewPassword(event.target.value)} status={error?.password && "error"}></InputPassword>
                <InputPassword pText={"Repeat new password"} onChange={(event) => setRepeatNewPassword(event.target.value)} status={error?.password && "error"}></InputPassword>
                <LoginButton text={"Change password"} onClick={changePasswordSubmit}></LoginButton>
            </CointeinerLoginLayout>
        </div>
        
    )
}
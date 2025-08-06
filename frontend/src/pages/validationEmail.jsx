import { useEffect, useState } from 'react';
import { useSearchParams } from "react-router-dom";

import api from '../api';


const divStyle = {
    marginTop: '10%',
    marginRight: 'auto',
    marginLeft: 'auto',
    width: '20%',
    padding: "15px 15px",
    backgroundColor: '#161626',
    borderRadius: '10px'
}

const h1style = {
    marginTop: "3%",
    color: "white",
    cursor: 'default',
    textAlign: 'center',
}

export default function ValidationEmail(){
    const [searchParams] = useSearchParams();
    const token = searchParams.get("token");

    useEffect(() =>{
        if (token){
            api.get(`/create/user?token=${token}`)
                .then(res => {
                    console.log("Account created")
                })
        }
    },[token])


    return(
        <div style={divStyle}>
            <h1 style={h1style}>Вы успешно зарегестрировались</h1>
            <a href="/notes" style={h1style}>Нажмите сюда что бы перейти на главную</a>
        </div>
    )

}
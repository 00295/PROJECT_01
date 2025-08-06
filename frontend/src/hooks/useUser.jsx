import { useState, useEffect } from "react";

import api from "../api";

export default function useUser(){
    const [user, setUser] = useState()
    const [loading, setLoading] = useState(true)
    const [authorized, setaAuthorized] = useState(false)

    async function getUser(){
        try{
            const responce = await api.get('/user/me')
            setUser(responce.data)
            setLoading(false)
            setaAuthorized(true)
        }catch(error){
            setaAuthorized(false)
            await refresh()
            console.error(error, "EAMIAFJAIFJ")
        }
    }

    async function refresh(){
        try{
            const responce = await api.post('/refresh')
            await getUser()
        }catch(error){
            setaAuthorized(false)
            console.error(error)
            setLoading(false)
        }
    } 

    useEffect(() =>{
        getUser()

    }, [])
    
    return {user, loading, authorized}
}
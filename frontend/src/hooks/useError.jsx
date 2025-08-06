import { useState, useEffect } from "react";

export default function useError(){
    const [error, setErr] = useState({});  //state ошибок
    const setError = (err) =>       // создаемф функцию
    {
        if (!err) {
            setErr(null); // сброс ошибки
            return;
        }
        const errorResponse = err.response  
        const data = errorResponse.data
        if (typeof data.detail === "object"){
            setErr({[data.detail.type]: data.detail.detail}) // тут мы задаем тип ошибки и описание ошибки которое прописаное в беке
        }
    }

    return {error, setError} // возращаем ошибку и функцию которая задает ошибку

}
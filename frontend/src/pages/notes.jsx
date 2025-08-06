import { useState, useEffect } from "react";

import useUser from "../hooks/useUser";

import HeaderLayout from "./components/note/layout/HeaderLayout";
import NotesLayout from "./components/note/layout/NotesLayout";
import SpinLayout from "./components/note/layout/SpinLayout";


import api from '../api';

const h1Style = {
    color: "white"
};
screen
const GODStyle = {
    padding: "5px",
    paddingLeft: 0,
    width: 62,
    height: 62
}

export default function NotesPage(){
    const {user, loading} = useUser()
    return(
        <div>
            {loading ? (
                    <div>
                        <p>loading</p>
                        <SpinLayout></SpinLayout>
                    </div>
                ) : user ? (
                    <div>
                        <HeaderLayout>
                        </HeaderLayout>
                        <NotesLayout>
                        </NotesLayout>
                    </div>
                ) : (
                    <div>
                        <p style={h1Style}>Unable to fetch user data. Please try again.</p>
                        <SpinLayout></SpinLayout>
                    </div>
                    
                )}
        </div>
    )
}
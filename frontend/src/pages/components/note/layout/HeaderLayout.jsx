import {useState, useEffect} from 'react';
import { Layout } from 'antd';

import useUser from '../../../../hooks/useUser';

import SettingsUserMenu from './SettingsUserMenu';

const GODStyle = {
    padding: "5px",
    paddingLeft: 0,
    width: 62,
    height: 62
}

const headerStyle = {
    color: '#fff',
    paddingLeft: 10,
    height: 64,
    borderBottom: "1px solid #d1d3e3",
    backgroundColor: '#0c0c14',
    display: "flex",
    alignItems: "center",       // выравнивание по вертикали
    justifyContent: "space-between" // распределить элементы
  };

const aStyle = {
    color: "white"
}


const divNar = {
    marginLeft: "auto"
}


export default function HeaderLayout({ children }){

    const {user, loading, authorized} = useUser()
    const[settingsUser, setSettingsUser] = useState(false)

    const openMenu = () =>{
        window.location.assign('/')
    }


    
    if (!authorized) {
        return (
            <Layout.Header style={headerStyle}>
                <img src="src/pages/components/note/layout/gaben.jpg" alt="sgsg" style={GODStyle} />
                <h2>PROJECT_01</h2>
                <div style={divNar}>
                    <a href="/login">login </a>
                    <a href="/register">register</a>
                </div>
            </Layout.Header>
        );
    }

    return(
        <div>
            <Layout.Header style={headerStyle}>
                <img src="src/pages/components/note/layout/gaben.jpg" alt="sgsg" style={GODStyle} onClick={openMenu}/>
                <h2>PROJECT_01</h2>
                <div style={divNar}>
                    <SettingsUserMenu userName={user.nickname}></SettingsUserMenu>
                </div>
                
            </Layout.Header>
            {settingsUser ? (
                <SettingsUserMenu userName={user.nickname}></SettingsUserMenu>
            ):(
               <div></div>
            )}
            
        </div>
    )
}
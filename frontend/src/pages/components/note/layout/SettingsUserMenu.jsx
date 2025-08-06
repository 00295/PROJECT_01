import { useState } from "react";
import { SettingOutlined,HomeOutlined, PoweroffOutlined, LogoutOutlined, MenuOutlined } from '@ant-design/icons';
import { Menu } from 'antd';

import api from "../../../../api";

const menuStyle = {
    width: 126,
    background: "none",
    textColor: 'white'
}

export default function SettingsUserMenu({userName}){

    const logout = async () => {
        await api.get('/delete/cookies')
        window.location.href = "/login"
    }

    const items = [
    {
        key: '1',
        icon: <MenuOutlined />,
        label: userName,
        children: [
            { key: '11', icon: <HomeOutlined />, label: (<a href="/notes">Profile</a>) },
            { key: '12', icon: <SettingOutlined/>, label: (<a href="/changepassword">Change password</a>) },
            { key: '13', icon: <LogoutOutlined />, label: (<a onClick={logout}>Log out</a>) },
        ]
    }
]
    return(
        <Menu mode="horizontal" items={items} style={menuStyle} theme="dark"></Menu>
    )
}
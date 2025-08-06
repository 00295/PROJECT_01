import React from 'react';
import { Alert } from 'antd';
import { CloseOutlined } from "@ant-design/icons";

const errorDivStyle = {
    backgroundColor: 'rgba(255, 0, 0, 0.1)',
    borderStyle: 'solid',
    borderWidth: '1px',
    borderRadius: '8px',
    borderColor: 'red',
    color: "white"
}


export default function ErrorAlert({errorText}){
    return(
         <Alert message={errorText} type="error" showIcon closable closeIcon={<CloseOutlined style={{ color: "white" }} />} style={errorDivStyle}>{errorText}</Alert>
    )
   
}
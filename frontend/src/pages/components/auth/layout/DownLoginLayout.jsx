import { useState, useEffect } from 'react';
import { Layout} from 'antd';

const DownContainerStyle = {
    marginTop: '2%',
    marginRight: 'auto',
    marginLeft: 'auto',
    width: '20%',
    border: '1px solid #c2c2c2',
    borderRadius: '10px',
}

const ModileDownContainerStyle = {
    marginTop: '2%',
    marginRight: 'auto',
    marginLeft: 'auto',
    width: '80%',
    border: '1px solid #c2c2c2',
    borderRadius: '10px',
}


export default function DownLoginLayout({children}){
    const[isMobile, setIsMobile] = useState(window.innerWidth <= 700)

    useEffect(() =>{
        const handleResize = () => setIsMobile(window.innerWidth <= 700);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [])

    return(
    <Layout.Content style={isMobile? ModileDownContainerStyle: DownContainerStyle}>
        {children}
    </Layout.Content>
    )
}
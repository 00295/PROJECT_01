import { Layout} from 'antd';
import { Children, useState, useEffect } from 'react';

const ContainerStyle = {
    marginTop: '10%',
    marginRight: 'auto',
    marginLeft: 'auto',
    width: '20%',
    padding: "15px 15px",
    backgroundColor: '#161626',
    borderRadius: '10px'
  };


const ContainerStyleMobile = {
    marginTop: '10%',
    marginRight: 'auto',
    marginLeft: 'auto',
    width: '80%',
    padding: "15px 15px",
    backgroundColor: '#161626',
    borderRadius: '10px'
  };


export default function CointeinerLoginLayout({ children }){
    const[isMobile, setIsMobile] = useState(window.innerWidth <= 700)

    useEffect(() =>{
        const handleResize = () => setIsMobile(window.innerWidth <= 700);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [])

    // const isMobile = window.innerWidth <= 700
    return(
        <Layout.Content style={isMobile? ContainerStyleMobile: ContainerStyle}>
            {children}
        </Layout.Content>
    )
}

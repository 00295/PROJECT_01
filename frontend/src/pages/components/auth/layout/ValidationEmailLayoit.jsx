import { Layout} from 'antd';
import { Children } from 'react';

const ContainerStyle = {
    marginTop: '10%',
    marginRight: 'auto',
    marginLeft: 'auto',
    width: '22%',
    padding: "25px 0px",
    backgroundColor: '#161626',
    borderRadius: '10px'
  };


export default function ValidationEmailLayout({ children }){
    return(
        <Layout.Content style={ContainerStyle}>
            {children}
        </Layout.Content>
    )
}

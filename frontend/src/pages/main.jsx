import useUser from "../hooks/useUser";

import HeaderLayout from "./components/note/layout/HeaderLayout";

const wrapperStyle = {
  display: "flex",           
  alignItems: "center",
  justifyContent: "center",
  gap: "30px",               
  marginTop: "5%",
};

const pStyle = {
    color: "white",
    marginTop: "1%",
}

const divNar = {
    width: "30%",
}

const imgStyle = {
    height: "auto",
    borderRadius: "10px"
}

export default function MainPage(){
    const {user, loading, authorized} = useUser()

    return(
        <div>
            <HeaderLayout>
                {authorized ?(
                    <a href="/notes">{user.nickname}</a>
                ):(
                     <div>
                        <a href="/login">login </a>
                        <a href="/register">register</a>
                    </div>
                )}
            </HeaderLayout>
            <div style={wrapperStyle}>
                <div style={divNar}>
                    <p style={pStyle}>PROJECT_01 is a site where you can create your notes.</p>
                    <p style={pStyle}>This is one of my very first projects, during the project.</p>
                    <p style={pStyle}>I learned to use jwt tokens, fast api react and much more.</p>
                </div>
                <img src="src/pages/components/note/img/1.jpeg" style={imgStyle}></img>
            </div>
            
        </div>
        
    )
}
import { Route, Router, Routes, BrowserRouter} from 'react-router-dom';



//импорты с директории 
import LoginPage from './pages/login';
import RegisterPage from './pages/register';
import MainPage from './pages/main';
import NotesPage from './pages/notes';
import ValidationEmail from './pages/validationEmail';
import ChangePassword from './pages/changePassword';


export default function App(){


  return (// ниже мы прописываем html страници
    <BrowserRouter>
      <Routes>
        <Route path = '/' element={<MainPage/>}/>
        <Route path = '/login' element={<LoginPage/>}/>
        <Route path = '/register' element={<RegisterPage/>}/>
        <Route path = '/notes' element={<NotesPage/>}/>
        <Route path = '/validation/email' element={<ValidationEmail/>}/>
        <Route path ='/changepassword'element={<ChangePassword></ChangePassword>}/>
      </Routes>
    </BrowserRouter>
  );
}





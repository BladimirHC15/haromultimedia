import logo from './logo.svg';
import './App.css';
//import components
import Map from './resources/map';
import { BsFacebook, BsWhatsapp, BsArrowUp } from "react-icons/bs";
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { LoginAdmin } from './admin/Login';
import { Home } from './resources/Home';
import { Reserva } from './user/reserva';
import { Resumen } from './user/resumen';
import ProtectedRoute from './ProtectedRoute';
import { DashboardAdmin } from './admin/Dashboard';

function App() {
  return (
    <div className='App'>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />}></Route>
          <Route path='/admin' element={<LoginAdmin />}></Route>
          <Route path='/reserva' element={<Reserva />}></Route>
          <Route path='/reserva/:folio' element={<Resumen />}></Route>
          <Route element={<ProtectedRoute redirectPath="/" />}>
            <Route path='/admin/inicio' element={<DashboardAdmin />} />
          </Route>
        </Routes>
    </BrowserRouter>
    </div >
  );
}

export default App;

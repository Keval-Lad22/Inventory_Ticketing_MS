import React from 'react'
import SignupPage from "./pages/SignupPage";
import EmployeePage from "./pages/EmployeePage";
import LoginPage from './pages/LoginPage';
import ForgetPassword from './pages/ForgetPassword';
import OtpPage from './pages/OtpPage';
import NewPassword from './pages/NewPassword';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { BrowserRouter,Routes,Route } from 'react-router-dom';

function App() {

  return (
    <>
     <BrowserRouter>
      <Routes>
        <Route path="/" element={<SignupPage />}/>
        <Route path="/employee" element={<EmployeePage />} />
        <Route path="/loginPage" element={<LoginPage />} />
        <Route path="/ForgetPassword" element={<ForgetPassword />} />
        <Route path="/OtpPage" element={<OtpPage />} />
        <Route path="/NewPassword" element={<NewPassword />} />
        
      </Routes>
     </BrowserRouter>
    </>
  )
}

export default App;

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";

import HomePage from "./Page/HomePage";
import PesanAdminPage from "./Page/PesanAdmin";
import AdminPage from "./Page/AdminPage";



function App() {


  return (
    <>
       <BrowserRouter>
          <Routes>
            <Route path="/" element={<AdminPage/>} />
               <Route path="/admin/pesan" element={<PesanAdminPage/>} />
               <Route path="/:nama" element={<HomePage/>} />
             
          </Routes>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="dark"
      />
    </BrowserRouter>
    </>
  )
}

export default App

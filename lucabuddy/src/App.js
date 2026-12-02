import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Adopt from "./pages/Adopt";
import Home from "./pages/Home";
import Pets from "./pages/Pets";
import Login from "./components/Login";
import Register from "./components/Register";
import Addpet from "./components/Addpet";
import Profile from "./pages/Profile";
import Navbar from "./components/Navbar";
import Footer from "./components/footer";

function App() {

  const[user, setUser] = useState(null);
  useEffect(() => {
    const active = localStorage.getItem("activeUser")
    if(active){
      setUser(JSON.parse(active));
    }
  }, []);

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("activeUser");
  };

  return (
    <BrowserRouter>
      <Navbar user={user} onLogout={handleLogout} />
    <div className="app-container">
     <main className="content">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register setUser={setUser} />} />
        <Route path="/add-pet" element={<Addpet />} />
        <Route path="/profile" element={<Profile user={user} />} />
        <Route path="/pets" element={<Pets/>} />
        <Route path="/adopt" element={<Adopt />} />
      </Routes>
    </main>
      <Footer/>
    </div>
    </BrowserRouter>
  );
}

export default App;

import { useState } from "react";
import "../style/Login.css";
import { useNavigate } from "react-router-dom";

function Login({setUser}){
    const[email, setEmail] = useState("");
    const[password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();

    if(!email || !password){
        alert("enter all details")
        return;
    }

    const savedUser = JSON.parse(localStorage.getItem("users")) || [];

    const foundUser = savedUser.find(
        (u) => u.email === email && u.password === password
    );

    if(foundUser) {
        setUser(foundUser)
        localStorage.setItem("activeUser",JSON.stringify(foundUser));
        alert("Login Succesfull");
        navigate("/")
    }else {
        alert("invalid email or password")
    }

    if(!savedUser) {
        alert("No registered User found.please check again");
        return;
    }

    };

    return(
       <div className="box"> 
        <div className="container">
            <form className="login-form" onSubmit={handleLogin}>
                <input
                 name="email"
                 type="email"
                 placeholder="Enter Your Email"
                 value={email}
                 onChange={(e) => setEmail(e.target.value)}
                />

                <input
                 name="password"
                 type="password"
                 placeholder="Enter Your password"
                 value={password}
                 onChange={(e) => setPassword(e.target.value)}
                />

                <button type="submit">Login</button>
            </form>
        </div>
       </div> 
    );
}

export default Login;
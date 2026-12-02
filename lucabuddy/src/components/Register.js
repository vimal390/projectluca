import { useState } from "react";
import "../style/Register.css";
import { useNavigate } from "react-router-dom";

function Register({setUser}){
    const[name,setName] = useState("");
    const[email,setEmail] = useState("");
    const[password,setPassword] = useState("");
    const[confirmpassword, setConfirmpassword] = useState("");
    const navigate = useNavigate();

    const handleRegister = (e) => {
        e.preventDefault();


    if(!name || !password || !email || !confirmpassword ){
        alert("please fill all the details");
        return;
    }

    if(!/\S+@\S+\.\S+/.test(email)){
        alert("check your email");
        return;
    }

    if (password.length < 6){
        alert("password must be atleast 6 characters.");
        return;
    }

    if (password !== confirmpassword) {
        alert("passwords do not match.");
        return;
    }
    
    const newUser = { name, email, password, joinDate: new Date().toLocaleDateString() };
    const users = JSON.parse(localStorage.getItem("users")) || [];
    users.push(newUser)
    localStorage.setItem("users" ,JSON.stringify(users));
    
    console.log("Register:", newUser);
    alert("Registered successfully! Now please Login");
    navigate("/login")        
    };

    return(
        <div className="register-form">
            <form onSubmit={handleRegister}>
                <input
                 name="name"
                 type="text"
                 placeholder="Enter Your Name"
                 value={name}
                 onChange={(e)=> setName(e.target.value)}
                />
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

                <input
                 name="confirmpassword"
                 type="password"
                 placeholder="confirm password"
                 value={confirmpassword}
                 onChange={(e) => setConfirmpassword(e.target.value)}
                />

                <button type="submit">Register</button>
            </form>
        </div>
    );    
} 

export default Register;
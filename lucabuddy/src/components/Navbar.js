import { Link } from "react-router-dom";
import "../style/Navbar.css"

function Navbar({user, onLogout}){

    const handleLogoutClick = () => {
        const confirmLogout = window.confirm("are you sure you want to logout?");
        if(confirmLogout){
            onLogout();
        }
    };
    return(
        <nav className="navbar">
         <div className="nav-logo">
           <Link to="/">🐾 LUCA BUDDY</Link>
         </div>            
           <div className="nav-left">
            <Link to={"/"}>Home</Link>
            <Link to={"/add-pet"}>Add pet</Link>
            <Link to={"/profile"}>Profile</Link>
            <Link to={"/pets"}>Pets</Link>
           </div>
            {!user ?(
                <div className="nav-right">
                 <Link to={"/login"}>Login</Link>
                 <Link to={"/register"}>Register</Link>
                </div>
            ) : (
             <div>
               <button className="logout-btn" onClick={handleLogoutClick}>Logout</button>
             </div>
                 
            )}
                       
        </nav>
    );
}

export default Navbar;
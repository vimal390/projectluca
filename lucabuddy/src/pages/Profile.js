

import "../style/Profile.css"
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

function Profile({user, adoptedpets = [], postedpets = [], }){
    const navigate = useNavigate();

    const savedUser = user || JSON.parse(localStorage.getItem("user"));

      useEffect(() => {
       if (!savedUser) {
        navigate("/login");
       }
      }, [savedUser, navigate]);

       if (!savedUser) {
        return null; // nothing renders while redirect happens
       }
    return(
        <div className="profile">
            <h2>Welcome, {savedUser.email}</h2>
            <div className="profile-info">
                <p><strong>Name:</strong> {savedUser.name || "Anonymous User"}</p>
                <p><strong>Email:</strong> {savedUser.email}</p>
                <p><strong>Member Since:</strong> {savedUser.joinDate || "2026"}</p>
            </div>
            <div className="profile-stats">
                <div className="stat-card">
                    <h3>{adoptedpets.length}</h3>
                    <p>Pets Adopted</p>
                </div>
                <div className="stat-card">
                    <h3>{postedpets.length}</h3>
                    <p> Pets Posted for adoption</p>
                </div>
            </div>
            <h3>🐾 Adopted pets</h3>
            {adoptedpets.length === 0 ? (
                <p>You havent Adopted Any Pets yet</p>
            ) : (
              <div className="profile-pets">
                {adoptedpets.map((pet, index) => (
                    <div key={index} className="profile-pet-card">
                     <img src={pet.photos?.[0]?.medium || pet.url} alt={pet.name} />
                     <h4>{pet.name}</h4>
                     <p>{pet.breeds?.primary || "Unknown Breed"}</p>
                    </div>
                ))}
              </div>
            )}

            <h3>📢 Pets You Posted</h3>
            {postedpets.length === 0 ? (
                <p>You Havent Posted Any Pets Yet</p>
            ) : (
                <div className="profile-pets">
                 {postedpets.map((pet, index) => (
                 <div key={index} className="profile-pet-card">
                  <img src={pet.photos?.[0]?.medium || pet.url} alt={pet.name} />
                  <h4>{pet.name}</h4>
                  <p>{pet.breeds?.primary || "Unknown Breed"}</p>
                </div>
                 ))}
                <button onClick={() => {
                 localStorage.removeItem("user");
                 window.location.href = "/login"; // redirect to login
                }}>
                 Logout
                </button>                      
        </div>
      )}
    </div>
   );
 }


export default Profile;
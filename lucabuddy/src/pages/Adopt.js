import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

import "../style/Adopt.css"

function Adopt({user}) {
    const {state} = useLocation();
    const navigate = useNavigate();
    const pet = state?.pet;

    const[contact, setContact] = useState("");
    const[address, setAddress] = useState("");
    const[notes, setNotes] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        const type = pet.id.startsWith("dog") ? "dogs" : "cats";
        const pets = JSON.parse(localStorage.getItem(type)) || [];

        const updatedPets = pets.map(p => 
            p.id === pet.id
             ? {...p, adoptedBy: user?.email, contact, address, notes,
                 photo:pet.photo, name:pet.name, breed:pet.breed, age:pet.age}
             :p
            );
            localStorage.setItem(type, JSON.stringify(updatedPets));

            localStorage.setItem(type, JSON.stringify(updatedPets));
            alert(`you adopted ${pet.name}!`);
            navigate("/profile");
            };
   return (
    <div className="adopt-page">
      <h2>Adopt {pet?.name}</h2>
      <img src={pet?.photo} alt={pet?.name} className="adopt-img" />

      <form onSubmit={handleSubmit} className="adopt-form">
        <input
          type="text"
          placeholder="Your Contact Number"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Your Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
        />
        <textarea
          placeholder="Any notes..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
        <button type="submit">Confirm Adoption</button>
      </form>
    </div>
  );
}

export default Adopt;            

    

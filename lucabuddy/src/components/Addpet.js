import { useState } from "react";
import "../style/Addpets.css"
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

function Addpet(user){

    const navigate = useNavigate();
    const[name, setName] = useState("");
    const[age, setAge] = useState("");
    const[type, setType] = useState("");
    const[photo, setPhoto] = useState(null);
    const[description, setDescription] = useState("");
    const[breed, setBreed] = useState("");

    const savedUser = user || JSON.parse(localStorage.getItem("user"));
    useEffect(() => {
       if (!savedUser) {
        navigate("/login");
       }
      }, [savedUser, navigate]);

       if (!savedUser) {
        return null; // nothing renders while redirect happens
       }


    const handlePhotochange = (e) => {
        const file = e.target.files[0];
        if (file){
            const reader = new FileReader();
            reader.onloadend = () => {
                setPhoto(reader.result);
            };
            reader.readAsDataURL(file);
        }
    }

    const handlesubmit = (e) => {
        e.preventDefault();

        const newPet = {
         id: Date.now(),
         name,
         breed,
         age,
         photo,
         description,
        };

        const pets = JSON.parse(localStorage.getItem("userPets")) || [];
         pets.push(newPet);
         localStorage.setItem("userPets", JSON.stringify(pets));

         alert("Pet added successfully!");
         setName("");
         setBreed("");
         setAge("");
         setPhoto(null);
         setDescription("");
        };

    return(
        <form className="addpet-form" onSubmit={handlesubmit}>
            <h2>Add pet</h2>
            <input
             placeholder="Pet Name"
             value={name}
             onChange={(e) => setName(e.target.value)}
            />

            <input
             placeholder="Breed name"
             value={breed}
             onChange={(e) => setBreed(e.target.value)}
            />            
            <input
             placeholder="Age of Pet"
             value={age}
             onChange={(e) => setAge(e.target.value)}
            />

            <input
             placeholder="Pet Type"
             value={type}
             onChange={(e) => setType(e.target.value)}
            />

            <input
             type="file"
             accept="image/*"
             ononChange={handlePhotochange}
            />

            <textarea
             placeholder="add any details here"
             value={description}
             onChange={(e) => setDescription(e.target.value)}
            />
            {photo && <img src={photo} alt="Preview" className="preview-img" />}

            <button type="submit">Post Pet</button>
        </form>
    );
}

export default Addpet;
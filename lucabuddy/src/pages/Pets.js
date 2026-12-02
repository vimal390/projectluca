import { useState, useEffect } from "react";
import axios from "axios";
import Petcard from "../components/Petcard";
import "../style/pets.css"
import { useNavigate } from "react-router-dom";


function Pets(){
    const[dogs, setDogs] = useState([]);
    const[cats, setCats] = useState([]);
    const navigate = useNavigate();
    
    const user = JSON.parse(localStorage.getItem("currentUser"));

    useEffect(() =>{
        const savedDogs = JSON.parse(localStorage.getItem("dogs"));
        const savedCats = JSON.parse(localStorage.getItem("cats"));

        if(savedCats && savedDogs){
            setDogs(savedDogs);
            setCats(savedCats);
        }else {
        const fetchPets = async () => {
            try {
            const dogRes = await axios.get("https://api.thedogapi.com/v1/images/search?limit=10");
            setDogs(dogRes.data);
            localStorage.setItem("dogs", JSON.stringify(dogRes.data));

            const catRes = await axios.get("https://api.thecatapi.com/v1/images/search?limit=10");
            setCats(catRes.data);
            localStorage.setItem("cats", JSON.stringify(catRes.data));
            
         } catch (err) {
            console.error("Error fetching pets:", err);
         }               
        };
        fetchPets();
      }
    }, []);

    const handleAdopt = (petId, type) => {
        if (type === "dogs") {
            const updatedDogs = dogs.map(d => 
                d.id === petId ? { ...d, adoptedBy: user?.email } : d
            );
            setDogs(updatedDogs);
            localStorage.setItem("dogs", JSON.stringify(updatedDogs));
        } else {
            const updatedCats = cats.map(c =>
                c.id ===petId ? { ...c, adoptedBy: user?.email } : c
            );
            setCats(updatedCats);
            localStorage.setItem("cats", JSON.stringify(updatedCats));
        }
    }

    return(
        <div className="contast">
            <h2>Dogs Available for Adoption</h2>
            <div className="pet-grid">
                {dogs.map((dog, index) => (
                    <Petcard
                     key={`dog-${index}`}
                     pet={{
                        name: `Dog #${index +1}`,
                        photos: [{ medium: dog.url }],
                        breeds: { primary: "unknown Breed" },
                        age: "N/A",                       
                     }}
                     onAdopt={() => navigate("/adopt", { state: { pet: {
                     id: `dog-${index}`,
                     name: `Dog #${index + 1}`,
                     photo: dog.url,
                     breed: "unknown Breed",
                     age: "N/A"
                     } } })}
                    />
                ))}
            </div>

            <h2>Cats Available For Adoption</h2>
            <div className="pet-grid">
                {cats.map((cat, index) => (
                    <Petcard
                     key={`cat-${index}`}
                     pet={{
                        name: `Cat #${index +1}`,
                        photos: [{ medium: cat.url }],
                        breeds: { primary: "unknown Breed" },
                        age: "N/A",
                     }}
                    />
                ))}
            </div>
        </div>
    );
}

export default Pets;
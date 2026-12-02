
function Petcard({pet, onAdopt}){
    return(
        <div className="pet-card">
            <img src={pet.photos?.[0]?.medium || "https://via.placeholder.com/150"} alt={pet.name} />
            <h3>{pet.name}</h3>
            <p>{pet.breeds?.primary}</p>
            <p>Age: {pet.age}</p>
            <button onClick={onAdopt}>Adopt</button>
        </div>
    );
}

export default Petcard;
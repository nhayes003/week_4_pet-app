import React from "react";
import pets from "../data";

export default function PetList({ filter }) {
  const filteredPets = pets.filter((pet) =>
    pet.animal.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="row">
  {filteredPets.map((pet, index) => (
    <div key={pet.id} className="col-md-3 mb-4">
      <div
        className={`card shadow-sm h-100 ${
          index % 2 === 0 ? "bg-light" : "bg-white"
        }`}
      >
        <img
          src={pet.image}
          alt={pet.name}
          className="card-img-top"
          style={{ height: "180px", objectFit: "cover", width: "100%" }}
        />
        <div className="card-body">
          <h5 className="card-title">{pet.name}</h5>
          <p className="card-text">
            <strong>Animal:</strong> {pet.animal}
            <br />
            <strong>Specialty:</strong> {pet.specialty}
          </p>
            </div>
          </div>
        </div>
      ))}
      {filteredPets.length === 0 && (
        <p className="text-center text-muted">No pets match your search.</p>
      )}
    </div>
  );
}
import React, { useState } from "react";
import PetList from "./components/PetList";

function App() {
  const [filter, setFilter] = useState("");

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container">
        <h1 className="text-center mb-5">Pet Search</h1>
        <input
          type="text"
          className="form-control mb-4"
          placeholder="Filter by animal..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
        <PetList filter={filter} />
      </div>
    </div>
  );
}

export default App;
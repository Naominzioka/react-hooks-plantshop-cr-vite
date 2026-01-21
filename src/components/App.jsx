import React, { useState } from "react";
import Header from "./Header";
import PlantPage from "./PlantPage";
import PlantList from "./PlantList";
import NewPlantForm from "./NewPlantForm";

function App() {  
  return (
    <div className="app">
      <Header />
      <PlantPage />
    </div>
  );
}

export default App;

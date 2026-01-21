import  { useEffect, useState } from "react";
import NewPlantForm from "./NewPlantForm";
import PlantList from "./PlantList";
import Search from "./Search";

function PlantPage() {

  //State for storing plant data and loading status
  const [plants, setPlants] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const filteredPlants = plants.filter((plant) => 
    plant.name.toLowerCase().includes(searchTerm.toLowerCase())); 
  
  function getPlants() {
    setLoading(true)

    fetch("http://localhost:6001/plants")
    .then(response => response.json())
    .then(data => {setPlants(data)
    setLoading(false)
    })
    .catch(error => console.error("Error fetching plants", error))
  }

  //runs once only when component mounts
  useEffect(() => {
    getPlants();
  }, [])

  //pass callback to NewPlantForm to add a new plant
  //spread all existing plants and append the new plant
  return (
    <main>
      <NewPlantForm onAddPlant={(newPlant) => setPlants([...plants, newPlant])}/>
      <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>
      {loading ? <p>Loading plants...</p> : 
      <PlantList plants={filteredPlants} /> }
    </main>
  );
}

export default PlantPage;

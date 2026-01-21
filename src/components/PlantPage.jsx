import  { useEffect, useState } from "react";
import NewPlantForm from "./NewPlantForm";
import PlantList from "./PlantList";
import Search from "./Search";

function PlantPage() {

  const [plants, setPlants] = useState([])
  const [loading, setLoading] = useState(true)
  
  function getPlants() {
    setLoading(true)

    fetch("http://localhost:6001/plants")
    .then(response => response.json())
    .then(data => {setPlants(data)
    setLoading(false)
    })
    .catch(error => console.error("Error fetching plants", error))
    setLoading(false)
  }

  useEffect(() => {
    getPlants();
  }, [])
  return (
    <main>
      <NewPlantForm />
      <Search />
      {loading ? <p>Loading plants...</p> : 
      <PlantList plants={plants}/> }
    </main>
  );
}

export default PlantPage;

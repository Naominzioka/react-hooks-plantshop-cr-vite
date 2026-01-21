import { useState } from "react";

function NewPlantForm({ onAddPlant }) {
  const [name, setName] = useState("")
  const [imageUrl, setImageUrl] = useState("")
  const [price, setPrice] = useState("")
  const [error, setError] = useState(null)


//prevent page reload
  function handleSubmit(event) {
    event.preventDefault();

    const newPlant = {
      name,
      image: imageUrl,
      price: parseFloat(price)  //convert string to number
    };

    //send POST request to backend
    fetch("http://localhost:6001/plants", {
    //create new plant
      method: "POST",
      //sending json
      headers: { "Content-Type": "application/json" },
      //convert newplant object to json
      body: JSON.stringify(newPlant),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to add plant");
        }
        return response.json();
      })
      .then((savedPlant) => {
        onAddPlant(savedPlant); 
        setName(""); //resets form inputs
        setImageUrl("");
        setPrice("");
      })
      .catch((err) => setError(err.message));
  }



  return (
    <div className="new-plant-form">
    
      <h2>New Plant</h2>
      {/* if error show message, if error is null nothing is rendered */}
       {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Plant name" value={name} onChange={(event) => setName(event.target.value)}/>  {/* plant name input*/}
        <input type="text" name="image" placeholder="Image URL" value={imageUrl} onChange={(event) => setImageUrl(event.target.value)}/>
        <input type="number" name="price" step="0.01" placeholder="Price" value={price} onChange={(event) => setPrice(event.target.value)}/>
        <button type="submit">Add Plant</button>
      </form>
    </div>
  );
}

export default NewPlantForm;

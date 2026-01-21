import React from "react";
import { useState } from "react";


function Search({searchTerm, setSearchTerm}) {

function handleSearch(event) {
  setSearchTerm(event.target.value)
  
}

  return (
    <div className="searchbar">
      <label htmlFor="search">Search Plants:</label>
      <input
        type="text"
        id="search plants"
        value={searchTerm}
        placeholder="Type a name to search..."
        onChange={handleSearch}
      />
    </div>
  );
}

export default Search;

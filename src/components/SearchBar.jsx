import React, { useState } from "react";

function SearchBar({ onSearch, onClear }) {
  const [id, setId] = useState("");

  return (
    <div className="search-bar">
      <input
        type="number"
        placeholder="Enter Employee ID (e.g., 1)"
        value={id}
        onChange={(e) => setId(e.target.value)}
      />
      <button onClick={() => onSearch(id)}>Search</button>
      <button onClick={() => { setId(""); onClear && onClear(); }}>Clear</button>
    </div>
  );
}

export default SearchBar;

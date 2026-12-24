import { useState } from "react";

function LocalStorage() {
  const [name, setName] = useState(
    localStorage.getItem("username") || ""
  );

  function handleChange(e) {
    setName(e.target.value);
    localStorage.setItem("username", e.target.value);
  }

  return (
    <div className="card p-4 shadow">
      <h3>useLocalStorage</h3>

      <input
        className="form-control"
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={handleChange}
      />

      <h5 className="mt-3">Hello, {name}</h5>
    </div>
  );
}

export default LocalStorage;

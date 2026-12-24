import { useState, useEffect } from "react";

function Debounce() {
  const [search, setSearch] = useState("");
  const [result, setResult] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setResult(search);
    }, 1000);

    return () => clearTimeout(timer);
  }, [search]);

  return (
    <div className="card p-4 shadow">
      <h3>useDebounce</h3>

      <input
        className="form-control"
        type="text"
        placeholder="Search here..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <p className="mt-3">
        Typing: {search}
      </p>

      <p>
        Search Result: {result}
      </p>
    </div>
  );
}

export default Debounce;

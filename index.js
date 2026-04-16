import React, { useEffect, useState } from "react";

/* 🔹 Debounce Hook */
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

/* 🔹 LocalStorage Hook */
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const stored = localStorage.getItem(key);
    return stored !== null ? stored : initialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, value);
  }, [key, value]);

  return [value, setValue];
}

function App() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useLocalStorage("search", "");

  const debouncedSearch = useDebounce(search, 500);

  /* 🔹 Fetch JSON */
  useEffect(() => {
    fetch("/data.json")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load JSON");
        return res.json();
      })
      .then((data) => setData(data))
      .catch((err) => console.log(err));
  }, []);

  /* 🔹 Filter Data */
  const filteredData = data.filter((item) =>
    item.name.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>Product Search</h1>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "8px", width: "200px" }}
      />

      {/* Clear Button */}
      <button onClick={() => setSearch("")} style={{ marginLeft: "10px" }}>
        Clear
      </button>

      {/* Product Cards */}
      <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
        {filteredData.length > 0 ? (
          filteredData.map((item) => (
            <div
              key={item.id}
              style={{
                border: "1px solid #ccc",
                padding: "10px",
                borderRadius: "10px",
                width: "120px",
                textAlign: "center",
              }}
            >
              <h3>{item.name}</h3>
            </div>
          ))
        ) : (
          <p>No Results Found</p>
        )}
      </div>
    </div>
  );
}

export default App;
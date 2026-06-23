import React, { useEffect, useState } from "react";

const App = () => {
  const [data, setData] = useState([]);
  useEffect(() => {
    fetch("http://localhost:3000/products", { method: "GET" })
      .then((res) => res.json())
      .then((data) => setData(data));
  }, []);
  return (
    <div>
      {data.length > 0 &&
        data.map((product, index) => (
          <>
            <h1>{product.title}</h1>
          </>
        ))}
    </div>
  );
};

export default App;

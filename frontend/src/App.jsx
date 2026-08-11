import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("Loading...");
  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    fetch(`${API_URL}/api/health`)
      .then((response) => response.json())
      .then((data) => {
        setMessage(data.message);
      })
      .catch((error) => {
        console.error(error);
        setMessage("Backend connection failed");
      });
  }, [API_URL]);

  return (
    <div>
      <h1>MERN Task App</h1>

      <h2>Backend Status</h2>

      <p>{message}</p>
    </div>
  );
}

export default App;

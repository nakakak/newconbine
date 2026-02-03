import { useEffect, useState } from "react";
import "./App.css";

export default function App() {
  const [msg, setMsg] = useState("loading...");

  useEffect(() => {
    fetch("/api/ping")
      .then((r) => r.json())
      .then((d) => setMsg(d.message))
      .catch((e) => {
        console.error(e);
        setMsg("failed");
      });
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <h1>newconbine</h1>
      <p>backend says: {msg}</p>
    </div>
  );
}

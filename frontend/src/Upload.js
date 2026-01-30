import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Upload() {
  const [file, setFile] = useState(null);
  const navigate = useNavigate();

  const uploadCSV = async () => {
    if (!file) return;

    const text = await file.text();

    const res = await fetch("http://localhost:5000/upload", {
      method: "POST",
      headers: { "Content-Type": "text/plain" },
      body: text,
    });

    const data = await res.json();
    navigate("/users", { state: data.users });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Bulk User Upload</h2>

      <input
        type="file"
        accept=".csv"
        onChange={(e) => setFile(e.target.files[0])}
      />
      <br />
      <br />

      <button onClick={uploadCSV}>Upload</button>
    </div>
  );
}

export default Upload;

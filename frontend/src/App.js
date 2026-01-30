import { Routes, Route } from "react-router-dom";
import Upload from "./Upload";
import Users from "./Users";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Upload />} />
      <Route path="/users" element={<Users />} />
    </Routes>
  );
}

export default App;

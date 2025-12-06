import { Routes, Route } from "react-router-dom";
import Welcome from "./Welcome";
import Formpage from "./Formpage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route path="/form" element={<Formpage />} />
    </Routes>
  );
}

export default App;

import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MetroRouteFinder from "./components/MetroRouteFinder";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MetroRouteFinder />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;

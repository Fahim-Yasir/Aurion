import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./Dashboard.jsx";
import CHWEncounterForm from "./CHWEncounterForm.jsx";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/chw-form" element={<CHWEncounterForm />} />
      </Routes>
    </Router>
  );
}
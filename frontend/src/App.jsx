import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  const { user, token } = useContext(AuthContext);

  return (
    <Router>
      <Routes>
        <Route path="/login" element={!token ? <Login /> : <Navigate to="/" />} />
        <Route path="/register" element={!token ? <Register /> : <Navigate to="/" />} />
        
        {/* Protected Route: We will build the Dashboard next */}
        <Route 
          path="/" 
          element={token ? <h1 className="text-3xl text-center mt-10">Kanban Board Coming Soon...</h1> : <Navigate to="/login" />} 
        />
      </Routes>
    </Router>
  );
}

export default App;
import { createContext, useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import axios from "./pages/axiosConfig";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AskQuestion from "./pages/askQuestion";
import QuestionDetail from "./pages/questionDetail";

export const AppState = createContext();

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function checkUser() {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          setUser(null);
          return;
        }
        const { data } = await axios.get("/users/check", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(data.user);
      } catch {
        setUser(null);
      }
    }
    checkUser();
  }, []);

  return (
    <AppState.Provider value={{ user, setUser }}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/ask" element={<AskQuestion />} />
        <Route path="/question/:id" element={<QuestionDetail />} /> 
      </Routes>
    </AppState.Provider>
  );
}

export default App;


import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import AdminLayout from "./pages/Admin/AdminLayout";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import CreateEvent from "./pages/Admin/CreateEvent";
import AdminClubs from "./pages/Admin/Clubs";
import StudentLayout from "./pages/Student/StudentLayout";
import StudentDashboard from "./pages/Student/StudentDashboard";
import Events from "./pages/Student/Events";
import StudentClubs from "./pages/Student/Clubs";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                <Route path="/" element={<Register />} />
                <Route path="/login" element={<Login />} />

                <Route path="/admin" element={<AdminLayout />}>
                    <Route path="dashboard" element={<AdminDashboard />} />
                    <Route path="create-event" element={<CreateEvent />} />
                    <Route path="clubs" element={<AdminClubs />} />
                </Route>

                <Route path="/student" element={<StudentLayout />}>
                    <Route path="dashboard" element={<StudentDashboard />} />
                    <Route path="events" element={<Events />} />
                    <Route path="clubs" element={<StudentClubs />} />
                </Route>

            </Routes>
        </BrowserRouter>
    );
}

export default App;

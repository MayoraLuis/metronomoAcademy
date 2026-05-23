import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Levels from "./pages/Levels";
import ClassesByLevel from "./pages/ClassesByLevel";
import Schedule from "./pages/Schedule";
import Payment from "./pages/Payment";
import Confirmation from "./pages/Confirmation";
import MyBookings from "./pages/MyBookings";
import StudentMateriales from "./pages/StudentMateriales";

import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminUsuarios from "./pages/admin/AdminUsuarios";
import AdminAvisos from "./pages/admin/AdminAvisos";
import AdminMateriales from "./pages/admin/AdminMateriales";
import AdminClases from "./pages/admin/AdminClases";
import AdminHorarios from "./pages/admin/AdminHorarios";
import AdminRecordatorios from "./pages/admin/AdminRecordatorios";

import TeacherDashboard from "./pages/teacher/TeacherDashboard.jsx";
import TeacherMateriales from "./pages/teacher/TeacherMateriales";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import DashboardLayout from "./layouts/DashboardLayout";

function App() {
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "dark";
    document.body.classList.remove("dark-theme", "light-theme");
    document.body.classList.add(`${savedTheme}-theme`);
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<><Navbar /><Home /></>} />
        <Route path="/login" element={<><Navbar /><Login /></>} />
        <Route path="/registro" element={<><Navbar /><Register /></>} />

        <Route
          path="/niveles"
          element={
            <ProtectedRoute allowedRoles={["alumno", "admin", "profesor"]}>
              <><Navbar /><Levels /></>
            </ProtectedRoute>
          }
        />

        <Route
          path="/clases/:nivelId"
          element={
            <ProtectedRoute allowedRoles={["alumno", "admin", "profesor"]}>
              <><Navbar /><ClassesByLevel /></>
            </ProtectedRoute>
          }
        />

        <Route
          path="/horarios/:claseId"
          element={
            <ProtectedRoute allowedRoles={["alumno"]}>
              <><Navbar /><Schedule /></>
            </ProtectedRoute>
          }
        />

        <Route
          path="/pago/:reservaId"
          element={
            <ProtectedRoute allowedRoles={["alumno"]}>
              <><Navbar /><Payment /></>
            </ProtectedRoute>
          }
        />

        <Route
          path="/confirmacion/:reservaId"
          element={
            <ProtectedRoute allowedRoles={["alumno"]}>
              <><Navbar /><Confirmation /></>
            </ProtectedRoute>
          }
        />

        <Route
          path="/mis-reservas"
          element={
            <ProtectedRoute allowedRoles={["alumno"]}>
              <><Navbar /><MyBookings /></>
            </ProtectedRoute>
          }
        />

        <Route
          path="/materiales"
          element={
            <ProtectedRoute allowedRoles={["alumno", "admin", "profesor"]}>
              <><Navbar /><StudentMateriales /></>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <DashboardLayout>
                <AdminDashboard />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/usuarios"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <DashboardLayout>
                <AdminUsuarios />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/avisos"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <DashboardLayout>
                <AdminAvisos />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/materiales"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <DashboardLayout>
                <AdminMateriales />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/clases"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <DashboardLayout>
                <AdminClases />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/horarios"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <DashboardLayout>
                <AdminHorarios />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/recordatorios"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <DashboardLayout>
                <AdminRecordatorios />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/profesor/dashboard"
          element={
            <ProtectedRoute allowedRoles={["profesor"]}>
              <DashboardLayout>
                <TeacherDashboard />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/profesor/materiales"
          element={
            <ProtectedRoute allowedRoles={["profesor"]}>
              <DashboardLayout>
                <TeacherMateriales />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

import React from "react";
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
    Outlet
} from "react-router-dom";
import Signup from "./pages/Signup";
import AdminRoute from "./routes/AdminRoute";
import ParticipantRoute from "./routes/ParticipantRoute";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CreateEvent from "./pages/CreateEvent";
import EventList from "./pages/EventList";
import EventDetails from "./pages/EventDetails";
import EventRegistration from "./pages/EventRegistration";
import RegistrationList from "./pages/RegistrationList";
import Reports from "./pages/Reports";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

function ProtectedLayout() {
    const token = localStorage.getItem("token");

    if (!token) {
        return <Navigate to="/" replace />;
    }

    return (
        <>
            <Navbar />

            <div className="layout">
                <Sidebar />

                <main className="content">
                    <Outlet />
                </main>
            </div>
        </>
    );
}

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Login */}
                <Route path="/" element={<Login />} />
                
                <Route path="/signup" element={<Signup />} />

                {/* Protected application pages */}
                <Route element={<ProtectedLayout />}>

                    {/* Both admin and participant */}
                    <Route
                        path="/dashboard"
                        element={<Dashboard />}
                    />

                    <Route
                        path="/events"
                        element={<EventList />}
                    />

                    <Route
                        path="/event/:id"
                        element={<EventDetails />}
                    />

                    {/* Participant-only registration */}
                    <Route element={<ParticipantRoute />}>
                        <Route
                            path="/register/:id"
                            element={<EventRegistration />}
                        />

                        <Route
                            path="/my-registrations"
                            element={<RegistrationList />}
                        />
                    </Route>

                    {/* Admin-only pages */}
                    <Route element={<AdminRoute />}>
                        <Route
                            path="/create-event"
                            element={<CreateEvent />}
                        />

                        <Route
                            path="/registrations"
                            element={<RegistrationList />}
                        />

                        <Route
                            path="/reports"
                            element={<Reports />}
                        />
                    </Route>

                </Route>

                {/* Invalid routes */}
                <Route
                    path="*"
                    element={<Navigate to="/" replace />}
                />

            </Routes>
        </BrowserRouter>
    );
}

export default App;

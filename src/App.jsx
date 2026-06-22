// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import { Toaster } from 'sonner';
// import Login from './components/Login';
// import Register from './components/Register';
// import OpportunityList from './pages/OpportunityList';
// import CreateOpportunity from './pages/CreateOpportunity';
// import OpportunityDetails from './pages/OpportunityDetails';

// const App = () => {
//   return (
//     <Router>
//       <Toaster position="top-right" richColors />
//       <Routes>
//         <Route path="/" element={<Navigate to="/login" replace />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<Register />} />

//         <Route path="/opportunities" element={<OpportunityList />} />
//         <Route path="/opportunities/create" element={<CreateOpportunity />} />
//         <Route path="/opportunities/:id" element={<OpportunityDetails />} />
//       </Routes>
//     </Router>
//   );
// };

// export default App;

import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "sonner";

import Login from "./components/Login";
import Register from "./components/Register";

import OpportunityList from "./pages/OpportunityList";
import CreateOpportunity from "./pages/CreateOpportunity";
import OpportunityDetails from "./pages/OpportunityDetails";

import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/NavBar";

const App = () => {
  return (
    <Router>
      <Toaster position="top-right" richColors />
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/opportunities"
          element={
            <ProtectedRoute>
              <OpportunityList />
            </ProtectedRoute>
          }
        />

        <Route
          path="/opportunities/create"
          element={
            <ProtectedRoute>
              <CreateOpportunity />
            </ProtectedRoute>
          }
        />

        <Route
          path="/opportunities/:id"
          element={
            <ProtectedRoute>
              <OpportunityDetails />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
};

export default App;
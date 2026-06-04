// import React from 'react';
// import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// import { Toaster } from 'react-hot-toast';
// import { useAuth } from './context/AuthContext';


// import Landing from './pages/Landing';
// import Login from './pages/Login';
// import Register from './pages/Register';
// import Products from './pages/Products';
// import Dashboard from './pages/Dashboard';
// // import Users from './pages/Users';

// function Loader() {
//   return (
//     <div style={{
//       display: 'flex',
//       justifyContent: 'center',
//       alignItems: 'center',
//       height: '100vh'
//     }}>
//       Loading...
//     </div>
//   );
// }

// function PrivateRoute({ children }) {
//   const { token, loading } = useAuth();

//   if (loading) return <Loader />;
//   return token ? children : <Navigate to="/login" replace />;
// }

// function PublicRoute({ children }) {
//   const { token, loading } = useAuth();

//   if (loading) return <Loader />;
//   return !token ? children : <Navigate to="/dashboard" replace />;
// }

// export default function App() {
//   return (
//     <BrowserRouter>
//       <Toaster position="top-right" toastOptions={{ duration: 3000 }} />

//       <Routes>
//         <Route path="/" element={<Navigate to="/dashboard" replace />} />

//         <Route path="/login" element={
//           <PublicRoute>
//             <Login />
//           </PublicRoute>
//         } />

//         <Route path="/register" element={
//           <PublicRoute>
//             <Register />
//           </PublicRoute>
//         } />

//         <Route path="/dashboard" element={
//           <PrivateRoute>
//             <Dashboard />
//           </PrivateRoute>
//         } />

//         <Route path="/products" element={
//           <PrivateRoute>
//             <Products />
//           </PrivateRoute>
//         } />

//       </Routes>
//     </BrowserRouter>
//   );
// }


// // src/App.jsx
// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import Navbar from './components/Navbar';
// import Footer from './components/Footer';
// import { useAuth } from './context/AuthContext';

// // Pages
// import Landing from './pages/Landing';
// import Login from './pages/Login';
// import Register from './pages/Register';
// import Dashboard from './pages/Dashboard';
// import Products from './pages/Products';
// import Orders from './pages/Orders';

// // Protected Route Component
// const ProtectedRoute = ({ children }) => {
//   const { user } = React.useContext(useAuth);
  
//   if (!user) {
//     return <Navigate to="/login" replace />;
//   }
  
//   return children;
// };

// function App() {
//   return (
//     <Router>
//       <div className="app">
//         <Navbar />
        
//         <main className="main-content">
//           <Routes>
//             {/* Public Routes */}
//             <Route path="/" element={<Landing />} />
//             <Route path="/login" element={<Login />} />
//             <Route path="/register" element={<Register />} />

//             {/* Protected Routes */}
//             <Route
//               path="/dashboard"
//               element={
//                 <ProtectedRoute>
//                   <Dashboard />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/products"
//               element={
//                 <ProtectedRoute>
//                   <Products />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/orders"
//               element={
//                 <ProtectedRoute>
//                   <Orders />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Catch all - redirect to landing */}
//             <Route path="*" element={<Navigate to="/" replace />} />
//           </Routes>
//         </main>

//         <Footer />
//       </div>
//     </Router>
//   );
// }

// export default App;



// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { useAuth } from './context/AuthContext';

// Pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Orders from './pages/Orders';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return <div style={{ padding: '40px', textAlign: 'center' }}>Loading...</div>;
  }
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
};

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        
        <main className="main-content">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected Routes */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/products"
              element={
                <ProtectedRoute>
                  <Products />
                </ProtectedRoute>
              }
            />
            <Route
              path="/orders"
              element={
                <ProtectedRoute>
                  <Orders />
                </ProtectedRoute>
              }
            />

            {/* Catch all - redirect to landing */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
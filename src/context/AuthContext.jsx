// // import React, { createContext, useContext, useState, useEffect } from 'react';

// // const AuthContext = createContext(null);

// // export function AuthProvider({ children }) {
// //   const [user, setUser] = useState(null);
// //   const [token, setToken] = useState(null);
// //   const [loading, setLoading] = useState(true);

// //   // ✅ Load from localStorage on app start
// //   useEffect(() => {
// //     const storedToken = localStorage.getItem('access_token');
// //     const storedUser = localStorage.getItem('user');

// //     if (storedToken && storedUser) {
// //       setToken(storedToken);
// //       setUser(JSON.parse(storedUser));
// //     }

// //     setLoading(false);
// //   }, []);

// //   // ✅ Login (ONLY stores data, no API call here)
// //   function login(userData, accessToken, refreshToken) {
// //     localStorage.setItem('access_token', accessToken);
// //     localStorage.setItem('refresh_token', refreshToken);
// //     localStorage.setItem('user', JSON.stringify(userData));

// //     setToken(accessToken);
// //     setUser(userData);
// //   }

// //   // ✅ Logout
// //   function logout() {
// //     localStorage.removeItem('access_token');
// //     localStorage.removeItem('refresh_token');
// //     localStorage.removeItem('user');

// //     setToken(null);
// //     setUser(null);
// //   }

// //   const value = { user, token, login, logout, loading };

// //   return (
// //     <AuthContext.Provider value={value}>
// //       {children}
// //     </AuthContext.Provider>
// //   );
// // }

// // export function useAuth() {
// //   return useContext(AuthContext);
// // }


// // src/context/AuthContext.jsx
// import React, { createContext, useState, useEffect } from 'react';

// export const AuthContext = createContext();


// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     // Check if user is already logged in (from localStorage or token)
//     const token = localStorage.getItem('authToken');
//     const userData = localStorage.getItem('user');
    
//     if (token && userData) {
//       setUser(JSON.parse(userData));
//     }
//     setLoading(false);
//   }, []);

//   const login = (userData, token) => {
//     setUser(userData);
//     localStorage.setItem('authToken', token);
//     localStorage.setItem('user', JSON.stringify(userData));
//   };

//   const logout = () => {
//     setUser(null);
//     localStorage.removeItem('authToken');
//     localStorage.removeItem('user');
//   };

//   return (
//     <AuthContext.Provider value={{ user, login, logout, loading }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };



// import React, { createContext, useContext, useEffect, useState } from 'react';

// export const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const token = localStorage.getItem('authToken');
//     const userData = localStorage.getItem('user');

//     if (token && userData) {
//       setUser(JSON.parse(userData));
//     }

//     setLoading(false);
//   }, []);

//   const login = (userData, token) => {
//     setUser(userData);
//     localStorage.setItem('authToken', token);
//     localStorage.setItem('user', JSON.stringify(userData));
//   };

//   const logout = () => {
//     setUser(null);
//     localStorage.removeItem('authToken');
//     localStorage.removeItem('user');
//   };

//   return (
//     <AuthContext.Provider value={{ user, login, logout, loading }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// // custom hook
// export const useAuth = () => {
//   return useContext(AuthContext);
// };



// src/context/AuthContext.jsx
import React, { createContext, useState, useEffect, useContext } from 'react';

export const AuthContext = createContext();

// Custom hook to use the AuthContext
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in (from localStorage or token)
    const token = localStorage.getItem('authToken');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      try {
        setUser(JSON.parse(userData));
      } catch (error) {
        console.error('Error parsing user data:', error);
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');
        localStorage.removeItem('refreshToken');
      }
    }
    setLoading(false);
  }, []);

  const login = (userData, accessToken, refreshToken) => {
    setUser(userData);
    localStorage.setItem('authToken', accessToken);
    localStorage.setItem('user', JSON.stringify(userData));
    
    // Store refresh token if provided
    if (refreshToken) {
      localStorage.setItem('refreshToken', refreshToken);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('authToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
  };

  const value = {
    user,
    login,
    logout,
    loading,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
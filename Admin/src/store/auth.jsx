// import { createContext, useContext, useEffect, useState } from "react";

// export const AuthContext = createContext();

// export const AuthProvider = ({children}) =>{
//     const [token, setToken] = useState(localStorage.getItem("token"));
//     const [user, setUser] = useState("");
//     const [isloading, setIsLoading] = useState(true);
//     const authorizationToken = `Bearer ${token}`;


//     const storetokenInLS = (serverToken) =>{
//         setToken(serverToken)
//         return localStorage.setItem("token", serverToken);
//     };


//     let isLoggedIn = !!token;
//     console.log("isloggin", isLoggedIn);


//     const LogoutUser = ()=>{
//         setToken("");
//         setUser("");
//         return localStorage.removeItem("token");
//     };


//     // JWT Authentization

//     const userAuthentication = async ()=>{
//         try {
//             setIsLoading(true);
//             const response = await fetch("http://localhost:5000/api/auth/user",{
//                 method: "GET",
//                 headers:{
//                     Authorization: authorizationToken
//                 },
//             });

//             if(response.ok){
//                 const data = await response.json()
//                 setUser(data.userData);
//                 setIsLoading(false);
//             }
//             else{
//                 console.error("Error fetching user data");
//                 setIsLoading(false);
//             }
//         } catch (error) {
//              console.error("Error fetching user data");
//         }
//     }


//     useEffect(()=>{
//         userAuthentication();
//     },[])


//     return (
//         <AuthContext.Provider value={{storetokenInLS, LogoutUser, isLoggedIn, user, authorizationToken, isloading}}>
//         {children}</AuthContext.Provider>
//     )
// };




// export const useAuth = ()=> {

//     const authContextValue = useContext(AuthContext);

//     if(!authContextValue){
//         throw new Error("useAuth use outside of the Provider.")
//     }

//     return authContextValue;
// };




import { createContext, useContext, useEffect, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  // ✅ FIX 1: safer initialization (avoid null / bad value)
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [user, setUser] = useState("");
  const [isloading, setIsLoading] = useState(true);

  // ✅ FIX 2: avoid invalid header when token empty
  const authorizationToken = token ? `Bearer ${token}` : "";

  // ✅ FIX 3: validate token before storing
  const storetokenInLS = (serverToken) => {
    if (typeof serverToken !== "string") {
      console.error("Invalid token:", serverToken);
      return;
    }

    setToken(serverToken);
    localStorage.setItem("token", serverToken);
  };

  let isLoggedIn = !!token;
  console.log("isloggin", isLoggedIn);

  const LogoutUser = () => {
    setToken("");
    setUser("");
    localStorage.removeItem("token");
  };

  // ======================
  // JWT Authentization
  // ======================
  const userAuthentication = async () => {
    try {
      setIsLoading(true);

      // ✅ FIX 4: don't call API if no token
      if (!token) {
        setIsLoading(false);
        return;
      }

      const response = await fetch("http://localhost:5000/api/auth/user", {
        method: "GET",
        headers: {
          Authorization: authorizationToken,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setUser(data.userData);
      } else {
        console.error("Error fetching user data");
      }

      setIsLoading(false);

    } catch (error) {
      console.error("Error fetching user data");
      setIsLoading(false);
    }
  };

  // ✅ FIX 5: run when token changes
  useEffect(() => {
    userAuthentication();
  }, [token]);

  return (
    <AuthContext.Provider
      value={{
        storetokenInLS,
        LogoutUser,
        isLoggedIn,
        user,
        authorizationToken,
        isloading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const authContextValue = useContext(AuthContext);

  if (!authContextValue) {
    throw new Error("useAuth use outside of the Provider.");
  }

  return authContextValue;
};
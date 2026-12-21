import {createContext, useContext, useState} from "react";
import {loginUser, registerUser} from "../services/authService";



const AuthContext = createContext(null);

export function AuthProvider({ children }){
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem("user");
        return saved ? JSON.parse(saved) : null;
    });

    const login = async (email, password) => {
        const res = await loginUser({email, password});
        const {token, user} = res.data;

        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));
        setUser(user);

        return user;
    };

    const register = async(formData) => {
        await registerUser(formData);
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
    };

    const value = {
        user,
        isAuthenticated : !!user,
        login,
        register,
        logout,
    };


    return <AuthContext.Provider value = {value}>{children}</AuthContext.Provider>;

}   
export function useAuth(){
    return useContext(AuthContext);
    
}


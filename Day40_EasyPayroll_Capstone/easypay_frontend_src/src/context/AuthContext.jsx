import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {

    const [user, setUser] = useState(() => {

        const savedUser = localStorage.getItem("user");

        return savedUser ? JSON.parse(savedUser) : null;

    });
    const loginUser = (data) => {

        const userData = {
            token: data.token,
            username: data.username,
            role: data.role,
            employeeId: data.employeeId
        };

        localStorage.setItem("token", data.token);

        localStorage.setItem("user", JSON.stringify(userData));

        setUser(userData);

    };

    const logoutUser = () => {

        localStorage.removeItem("token");

        localStorage.removeItem("user");

        setUser(null);

    };

    return (

        <AuthContext.Provider
            value={{
                user,
                loginUser,
                logoutUser
            }}
        >

            {children}

        </AuthContext.Provider>

    );

}

export const useAuth = () => useContext(AuthContext);
import http from "../http-common";

const login = (username, password) => {
    return http.post("/users/login/authenticate", { username, password });
};

const register = (userInfo) => {
    return http.post("/users/registration/new", userInfo);
};

const changePassword = (data) => {
    return http.put("/users/change-password", data);
};

const forgotPassword = (email) => {
    return http.post("/users/forgot-password", { email });
};

const resetPassword = (token, newPassword) => {
    return http.post("/users/reset-password", { token, newPassword });
};

const AuthService = { login, register, changePassword, forgotPassword, resetPassword };

export default AuthService;

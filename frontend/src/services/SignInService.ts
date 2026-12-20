import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5044/api",
    withCredentials: true,
    headers: {
        "Content-Type": "application/json",
    },
});

export const userSigin = (email: string, password: string) => {
    return api.post("/log/signin", { email, password });
};

export const userSignUp = (fullName: string, email: string, password: string, role = "Customer") => {
    return api.post("/log/signup", { fullName, email, password, role });
};

export const userSignOut = () => {
    return api.post("/log/signout");
};

export default api;

export const isLoggedIn = () => {

    return localStorage.getItem("token") != null;
};

export const logout = () => {

    localStorage.clear();

    window.location.href="/login";
};

export const getUserRole = () => {

    return localStorage.getItem("role");
};

export const getUserId = () => {

    return localStorage.getItem("userId");
};
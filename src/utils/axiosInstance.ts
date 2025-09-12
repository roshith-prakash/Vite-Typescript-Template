import axios from "axios";

export const devURL = "http://localhost:4000/api/v1";
export const prodURL = "https://ace-r2-backend.onrender.com";

// Creating an instance of axios to make API calls to server
export const axiosInstance = axios.create({
  baseURL: prodURL,
});


// // No Docker*

// import axios from "axios";

// const API_BASE_URL = "http://127.0.0.1:8000";

// export const api = axios.create({
//     baseURL: API_BASE_URL,
//     headers: {
//         "Content-Type": "application/json",
//     },
//     withCredentials: true,
// });







// // Docker*
// import axios from "axios";
// export const api = axios.create({
//   baseURL: "http://localhost:8000",
//   withCredentials: true,
// });






// // lcl-srvr-Docker
// import axios from "axios";

// const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

// export const api = axios.create({
//   baseURL: API_BASE_URL,
//   withCredentials: true,
//   headers: { "Content-Type": "application/json" },
// });







// lcl-srvr-Docker
import axios from "axios";

export const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

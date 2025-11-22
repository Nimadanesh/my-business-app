import axios from "axios";
import toast from "react-hot-toast";
import { getAccessToken } from "../Auth";
import { deepTransformStrings as normalizeData } from "../utils";

export const axiosInstance = axios.create({
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.request.use(
  (request) => {
    const accessToken = getAccessToken();
    if (accessToken) request.headers["Authorization"] = `JWT ${accessToken}`;

    // Normalize JSON body
    if (request.data && request.headers["Content-Type"] === "application/json")
      request.data = normalizeData(request.data);

    return request;
  },
  (error) => Promise.reject(error),
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("Error:", error);
    const errorMessage =
      error.response?.data?.errors?.[0]?.message ||
      error.response?.data.message ||
      "خطایی رخ داده است";
    toast.error(errorMessage, { id: errorMessage });

    return Promise.reject(error);
  },
);

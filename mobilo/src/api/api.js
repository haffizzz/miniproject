import axios from 'axios';

const API_URL = 'http://localhost:5000';

export const registerUser = async (data) => {
    try {
        return await axios.post(`${API_URL}/user/register`, data);
    }catch (e) {
        throw e.response?.data || e.message;
    }
};

export const loginUser = async (data) => {
    try {
        return await axios.post(`${API_URL}/user/login`, data);
    }catch (e) {
        throw e.response?.data || e.message;
    }
}

// export const createRequest = async (data , id) => {
//     try {
//         return await axios.post(`${API_URL}/request/upload/${id}`, data,
//             {
//                 headers: {
//                     'Content-Type': 'multipart/form-data',
//                 },
//             }
//         );
//     } catch (e) {
//         throw e.response?.data || e.message;
//     }
// }

export const createRequest = async (data , id) => {
    try {
        return await axios.post(
            `${API_URL}/request/upload/${id}`,
            data
        );
    } catch (e) {
        throw e.response?.data || e.message;
    }
}

export const viewRequests = async () => {
  try {
    const response = await axios.get(`${API_URL}/request/view`);

    return response.data; // { success, count, data }

  } catch (error) {
    console.error("View Requests Error:", error);

    throw error.response?.data?.message || error.message || "Something went wrong";
  }
};

export const updateRequestCost = (id, data) => {
  return axios.put(`${API_URL}/request/update-cost/${id}`, data);
};
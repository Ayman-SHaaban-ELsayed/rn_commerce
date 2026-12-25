import axios from "axios";
import {getAuthToken} from "@/core/authToken.ts";

export const apiClient = axios.create({
    baseURL: 'https://ecommerce.routemisr.com/api/v1/',
    headers: {
        'Content-Type': 'application/json',

    }
})
apiClient.interceptors.request.use((config) => {
    const token = getAuthToken();
    if (token) {
        config.headers.set('token', token);
    }
    console.log(`=======================`)
    console.log(`request:\n method: ${config.method}|||| url : ${config.url}`)
    console.log(`headers request:\n ${config.headers}`);
    console.log(`Body request:\n ${JSON.stringify(config.data)}`);
    console.log(`=======================`)
    return config;
})
apiClient.interceptors.response.use((response) => {
    if (response.status == 401) {
        //refresh token
        // try {
        //     response = axios.post('refresh token')
        //     response.token
        // } catch (error) {
        //     // navigate to your login page
        // }
    }
    console.log(`=======================`)

    console.log(`status response:\n ${response.status}`)
    console.log(`request response:\n ${response.config.url}`)
    console.log(`headers response:\n ${response.headers}`);
    console.log(`Body response:\n ${JSON.stringify(response.data)}`);
    console.log(`=======================`)

    return response;
})
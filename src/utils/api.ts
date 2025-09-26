import axios, { type AxiosInstance } from "axios";

export class axiosApi{
    private static api: AxiosInstance = axios.create({
        baseURL: "http://localhost:3000/api",
        withCredentials: true,
    });
    async get<T>(endPoint: string): Promise<T> {
        console.log("get request", endPoint);
        const response = await axiosApi.api.get<T>(endPoint);
        console.log("get response");
        return response.data;
    }
    async post(url: string, data: any){
        const response = await axiosApi.api.post(url, data);
        return response.data;
    }
    async put(url: string, data: any){
        const response = await axiosApi.api.put(url, data);
        return response.data;
    }
    async delete(url: string){
        const response = await axiosApi.api.delete(url);
        return response.data;
    }
}
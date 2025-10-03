import axios, { type AxiosInstance } from "axios";

export class axiosApi {
  private static api: AxiosInstance = axios.create({
    baseURL: "http://localhost:3000/api",
    withCredentials: true,
  });

  async get<T>(endPoint: string): Promise<T> {
    try {
      const response = await axiosApi.api.get<T>(endPoint);
      return response.data;
    } catch (error) {
      this.handleError(error);
      // rethrow so caller (Redux thunk) can handle it
    }
  }

  async post<T>(url: string, data: any): Promise<T> {
    try {
      const response = await axiosApi.api.post<T>(url, data);
      return response.data;
    } catch (error) {
      this.handleError(error); // always throws standardized Error
    }
  }

  async put<T>(url: string, data: any): Promise<T> {
    try {
      const response = await axiosApi.api.put<T>(url, data);
      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async delete<T>(url: string): Promise<T> {
    try {
      const response = await axiosApi.api.delete<T>(url);
      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  private handleError(error: unknown): never {
    if (axios.isAxiosError(error)) {
      console.log("error", error.response?.data.error.message);
      const message =
        (error.response?.data.error.message as any) || // server message
        error.message || // axios message
        "Unexpected Axios error";

      console.error("Axios error:", {
        message,
        status: error.response?.status,
        data: error.response?.data,
      });

      throw new Error(message); // <-- standardize thrown error
    }

    console.error("Unexpected error:", error);
    throw new Error("Unexpected error");
  }
}

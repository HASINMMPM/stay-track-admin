  export interface User {
    _id: string;
    name: string;
    email: string;
    mobileNumber: string;
    role: "owner" | "admin" | "user";
    password: string;
    createdAt: string; 
    updatedAt: string; 
    __v: number;
  }
  
  export interface UserGetResponse {
    doc: User[];
    totalDocs: number;
    totalPages: number;
    limit: number;
    page: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  }
  
  export interface LoginInput {
    email: string;
    password: string;
  }
  
  export interface AuthResponse {
    user: User;
    token: string;
  }
  
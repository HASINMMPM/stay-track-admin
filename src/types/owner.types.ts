export interface Owner {
    _id: string; // ObjectId as string
    name: string;
    email: string;
    mobileNumber: string;
    role: 'user' | 'owner'; // restrict to known roles
    password: string;
    createdAt: string; // ISO date string
    updatedAt: string; // ISO date string
    __v: number;
  }
  
  export interface OwnerGetResponse {
    doc: Owner[];
    totalDocs: number;
    totalPages: number;
    limit: number;
    page: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  }
  
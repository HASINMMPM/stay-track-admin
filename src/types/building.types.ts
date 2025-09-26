
export interface Owner {
    _id: string;
    name: string;
    mobileNumber: string;
  }
  
  export interface Building {
    _id: string;
    name: string;
    ownerId: Owner; 
    local: string;
    city: string;
    thaluk: string;
    district: string;
    lat: string;
    long: string;
    state: string;
    createdAt: string; 
    updatedAt: string; 
    __v: number;
    status: string;
  }
  
  export interface PaginatedBuildings {
    doc: Building[];
    totalDocs: number;
    totalPages: number;
    limit: number;
    page: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  }
  
export interface LoginResponse {
    token: string;
    user: User
}

interface User {
    id: string;
    email: string;
    isVerified: boolean;
}
interface _User {
    _id: string;
    email: string;
    isVerified: boolean;
}


export interface signupResponse {
    token: string;
    user: User
}

export interface verifyResponse {
    success: boolean;
    user: User
}

export interface UserDetailsResponse {
    user: _User
}

export interface ApiError {
    message: string;
    statusCode?: number; 
    errors?: Record<string, string[]>; 
  }
  
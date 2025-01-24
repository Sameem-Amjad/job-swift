import axiosInterceptor from '@/config/axios';
import { LoginResponse, signupResponse, UserDetailsResponse, verifyResponse } from '@/types/Interfaces';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000';


export const login = async (credentials: { email: string; password: string }): Promise<LoginResponse> => {
  const response = await axiosInterceptor.post(`${API_BASE_URL}/api/v1/user/login`, credentials);
  return response.data; // Ensure this matches the structure of LoginResponse
};




export const register = async (data: { email: string; password: string }): Promise<signupResponse> => {
  const response = await axiosInterceptor.post(`${API_BASE_URL}/api/v1/user`, data);
  return response.data;
};



export const fetchCurrentUser = async (): Promise<UserDetailsResponse> => {
  const response = await axiosInterceptor.get(`${API_BASE_URL}/api/v1/user/me`);
  return response.data; 
};



export const verifyEmail = async (data: {email:string, code: string}): Promise<verifyResponse> => {

  const response = await axiosInterceptor.post(`${API_BASE_URL}/api/v1/user/verify-email`,data);
  return response.data; 
};

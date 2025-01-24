import { useQuery } from '@tanstack/react-query';
import { ApiError, UserDetailsResponse } from '@/types/Interfaces';
import { isApiError } from '@/types/errors';
import { fetchCurrentUser } from '@/api/authApi';
import { AxiosError } from 'axios';

interface UseGetUserDetailsResponse {
  data?: UserDetailsResponse;
  isLoading: boolean;
  isError: boolean;
  error?: ApiError;
  refetch: () => void;
}

const useGetUserDetails = (token: string): UseGetUserDetailsResponse => {
  const { data, isLoading, isError, error, refetch } = useQuery<UserDetailsResponse, Error>({
    queryKey: ['userDetails'],
    queryFn: () => fetchCurrentUser(),
    enabled: !!token, 
    retry: false,
  });

  const apiError: ApiError | undefined = isApiError(error)
    ? {
        message: error.response?.data?.message || error.message,
        statusCode: (error as AxiosError)?.response?.status || 500,
      }
    : {
        message: error?.message || 'An unknown error occurred',
        statusCode: 500,
      };

  return {
    data,
    isLoading,
    isError,
    error: apiError,
    
    refetch
  };
};

export default useGetUserDetails;
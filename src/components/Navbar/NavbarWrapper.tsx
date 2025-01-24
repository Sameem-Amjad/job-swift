"use client"
import { usePathname } from 'next/navigation';
import Navbar from '@/components/Navbar/Navbar';
import useGetUserDetails from '@/hooks/auth/useGetMyDetails';
import { getToken } from '@/config/toke';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function NavbarWrapper() {
  const pathname = usePathname();
  const router = useRouter();
  const token = getToken()
  const {data , refetch } = useGetUserDetails(token || "")

  useEffect(()=>{
    const refetchWrapper = async () =>{
      if(token && !data){
        await refetch()  
      }
    }

    refetchWrapper();
    
  },[data, token, refetch, pathname])

  useEffect(()=>{
    if(!data?.user.isVerified){
      router.push(`/verify/${data?.user._id}`)
    }
  },[data, router])


  const shouldHideNavbar = pathname === '/login' || pathname === '/signup' || pathname.includes("/verify");

  return (
    <>
      {!shouldHideNavbar && <Navbar />}
    </>
  );
}

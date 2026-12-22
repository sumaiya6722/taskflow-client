'use client';
import { useEffect } from 'react';
import {authClient} from '../../lib/auth-client';
import {useRouter} from 'next/navigation';
import type { ReactNode } from "react";


interface ProtectedRoutesProps {
  children: ReactNode
}


export default function ProtectedRoutes ({children}:ProtectedRoutesProps){

  const router = useRouter();
  const {data:session, isPending} = authClient.useSession();

  useEffect(()=>{
    if(!isPending && !session?.user){
      router.replace('/login');
      return
    }
  }, [session,isPending,router]);

  if(isPending){
    return <div className='p-10 text-center'>Checking Authentication......</div>
  }

  if(!session?.user){
    return null;
  }

  return children;

}
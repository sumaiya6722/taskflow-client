'use client';
import {authClient} from '../../lib/auth-client';



export default function ProtectedRoutes ({children}){
  const {data:session, isPending} = authClient.getSession()
}
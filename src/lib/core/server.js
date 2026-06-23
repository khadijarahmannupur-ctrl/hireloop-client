import { redirect } from "next/navigation";
import { getUserToken } from "./session";

const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL;

export const authHeader = async()=> {
    const token = await getUserToken();
    const headers = {
        authorization : `Bearer ${token}`
    }
    return token ? headers : {};
}

export const serverFetch = async(path)=>{
    const res = await fetch(`${serverUrl}${path}`);
    return handleStatusCode(res);
}

export const protectedFetch = async(path)=>{
    const res = await fetch(`${serverUrl}${path}`,
        {
            headers: await authHeader(),
        }
    );
    return handleStatusCode(res);
}

export const serverMutation = async (path, data, method = 'POST') => {
    const res = await fetch(`${serverUrl}${path}`, {
        method: method,
        headers: {
            'Content-Type': 'application/json',
            ... await authHeader(),
        },
        body: JSON.stringify(data),
    });

    return handleStatusCode(res);
}

// handle 401 403 404
const handleStatusCode = (res)=> {
    if(res.status === 401){
        redirect('/auth/signin')
    }
    else if(res.status === 403){
        redirect('unauthorized')
    }
    return res.json();
}
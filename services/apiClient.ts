interface RequestOption extends RequestInit {
    token?: string
}

const BASE_API_URL = process.env.NEXT_PUBLIC_API_URL
export async function request<T>(endpoint: string, {token, ...customConfig}:RequestOption):Promise<T>{
    const headers = {
        "Content-Type" : "application/json",
        ...(token ? {Authorization: `Bearer ${token}`} : {})
    }

    const config = {
        method: "GET",
        ...customConfig,
        headers: {
            ...headers,
            ...(customConfig.headers || {})
        }
    }

    const res = await fetch(`${BASE_API_URL}${endpoint}`, config)
    if(!res.ok){
        const error = await res.json()
        throw new Error(error.message || "API ERROR")
    }

    return res.json()
}

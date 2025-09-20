import { NextResponse } from "next/server";
import type { NextRequest } from "next/server"
import { jwtVerify } from "jose"

const protectedRoute = ["/profile", "/dashboard"]

export function checkAuthorization(req: NextRequest){
    const {pathname} = req.nextUrl
    
    const isProtected = protectedRoute.some((route)=> {
        pathname.startsWith(route)
    })
    
    if(!isProtected){
        return NextResponse.next()
    }
    
    const token = req.cookies.get("token")?.value

    if(!token){
        const loginUrl = new URL("/login", req.url)
        loginUrl.searchParams.set("from", pathname)
        return NextResponse.redirect(loginUrl)
    }

    try {
        const verified = jwtVerify()
    } catch (error) {
        
    }

    return NextResponse.next()
}


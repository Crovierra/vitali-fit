import { NextResponse } from "next/server";

type Handler = (req: Request) => Promise<Response>

export function withErrorHandler(handler: Handler): Handler{
    return async (req: Request) => {
        try {
            return await handler(req)
        } catch (error: any) {
            console.error("API ERROR :", error)

            return NextResponse.json({message: error.message || "Internal Server Error"}, {status: error.status})
        }
    }
}
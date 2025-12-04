import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { GetTokenParams } from "next-auth/jwt";


export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  let params: GetTokenParams = {
    req: request,
    secret: process.env.AUTH_SECRET ?? "secret"
  };

  if (process.env.NODE_ENV === "production") {
    params = {
      ...params,
      cookieName: "__Secure-authjs.session-token"
    };
  }



  return NextResponse.next();
}

export const config = {
  matcher: ["/ingredients", "/recipes/new", "/recipes/:path*"]
};

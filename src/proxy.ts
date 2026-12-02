

import { NextResponse } from 'next/server'
import { NextRequest } from 'next/server'

// This function can be marked `async` if using `await` inside
export function proxy(request: NextRequest) {
    console.log("--------> Proxy will render Here <-----------")

    const refreshToken = request.cookies.get('refresh_hakshop_token'); // value
  
    console.log(`----> Refresh Token in Proxy: ${refreshToken}`)



  if(!refreshToken && request.nextUrl.pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/login', request.url))
  }
  return NextResponse.next();
}

// Alternatively, you can use a default export:
// export default function proxy(request: NextRequest) { ... }

export const config = {
  matcher: ['/about/:path*', '/dashboard/:path*']
}
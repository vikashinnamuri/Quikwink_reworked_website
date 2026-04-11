import { NextResponse } from 'next/server';

export function middleware(request) {
  // Extract HttpOnly cookie
  const authToken = request.cookies.get('auth_token')?.value;
  
  // Protect all /admin routes except the login page itself
  if (request.nextUrl.pathname.startsWith('/admin') && !request.nextUrl.pathname.startsWith('/admin/login')) {
    if (!authToken) {
      // Intercept and bounce the user back to login natively
      console.log('Middleware Access Denied: Diverting to login natively.');
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
  }

  // If visiting login while already authenticated, skip silently to dashboard
  if (request.nextUrl.pathname.startsWith('/admin/login') && authToken) {
      return NextResponse.redirect(new URL('/admin', request.url));
  }

  return NextResponse.next();
}

// Ensure middleware only fires exclusively configured routes to save computation
export const config = {
  matcher: ['/admin/:path*'],
};

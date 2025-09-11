import { NextResponse } from 'next/server';

export function middleware(request) {
  const token = request.cookies.get('token')?.value;
  const { pathname } = request.nextUrl;
  //protected Routes 
  const protectedRoutes = ['/addSchool', '/showSchools'];
  const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route));

  if (isProtectedRoute) {
    if (!token) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  if (token && pathname.startsWith('/login')) {
    return NextResponse.redirect(new URL('/showSchools', request.url));
  }

  const res = NextResponse.next();
  // Prevent caching of protected routes so back button doesn't show stale auth views
  if (isProtectedRoute) {
    res.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
    res.headers.set('Pragma', 'no-cache');
    res.headers.set('Expires', '0');
  }
  return res;
}

export const config = {
  matcher: ['/addSchool/:path*', '/showSchools/:path*', '/login'],
};

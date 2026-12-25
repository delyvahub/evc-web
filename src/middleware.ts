import { NextResponse, type NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Block hidden dotfiles (e.g., /.env, /.git)
  if (pathname.split('/').some((seg) => seg.startsWith('.') && seg !== '.well-known')) {
    return new NextResponse('404 Not Found', { status: 404 });
  }

  // Support /en and /en/* locale routes (en-ZA parity with evcng.com)
  if (pathname === '/en' || pathname === '/en/') {
    const url = request.nextUrl.clone();
    url.pathname = '/';
    return NextResponse.rewrite(url);
  }
  if (pathname.startsWith('/en/')) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || '/';
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon\\.ico|images/|assets/).*)']
};

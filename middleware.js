import { NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { isAdminEmail } from './lib/admin-email';

export async function middleware(req) {
  let res = NextResponse.next({ request: req });
  const sb = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (list) => {
        list.forEach(({ name, value }) => req.cookies.set(name, value));
        res = NextResponse.next({ request: req });
        list.forEach(({ name, value, options }) => res.cookies.set(name, value, options));
      }
    }
  });
  const { data: { user } } = await sb.auth.getUser();
  const ok = user && isAdminEmail(user.email);
  const { pathname } = req.nextUrl;
  if (pathname.startsWith('/api/admin') && !ok) return NextResponse.json({ ok: false, message: 'Unauthorized' }, { status: 401 });
  if (pathname.startsWith('/admin/login')) return res;
  if (!ok) {
    const url = req.nextUrl.clone();
    url.pathname = '/admin/login';
    url.search = user ? '?denied=1' : '';
    return NextResponse.redirect(url);
  }
  return res;
}
export const config = { matcher: ['/admin/:path*', '/api/admin/:path*'] };

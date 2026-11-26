import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";
import { Pages, Routes } from "./lib/constants/emuns.constant";
import { cookiesName } from "./lib/constants/cookies.constant";

const protectedPages = new Set<string>([
  Routes.QUIZ_HISTORY,
  Routes.ROOT,
  Routes.SELECT_QIUZ,
  Routes.ADMIN,
]);

const authPages = new Set<string>([
  `${Routes.AUTH}/${Pages.FORGOT_PASSWORD}`,
  `${Routes.AUTH}/${Pages.LOGIN}`,
  `${Routes.AUTH}/${Pages.REGISTER}`,
  `${Routes.AUTH}/${Pages.RESET_PASSWORD}`,
  `${Routes.AUTH}/${Pages.VERIFY_PASSWORD}`,
]);

export default async function middleware(req: NextRequest) {
  const hasSessionCookie = req.cookies.has(cookiesName);

  try {
    const token = await getToken({
      req,
      secret: process.env.NEXTAUTH_SECRET,
      cookieName: cookiesName,
    });

    console.log("Has Session Cookie:", hasSessionCookie);
    console.log("Is Authenticated:", !!token);

    if (protectedPages.has(req.nextUrl.pathname)) {
      if (token) return NextResponse.next();

      return NextResponse.redirect(new URL(`${Routes.AUTH}/${Pages.LOGIN}`, req.nextUrl.origin));
    }

    if (authPages.has(req.nextUrl.pathname) && token) {
      return NextResponse.redirect(new URL("/", req.nextUrl.origin));
    }

    return NextResponse.next();
  } catch (error) {
    console.error("JWT Decode Error:", error);
    return NextResponse.next();
  }
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};

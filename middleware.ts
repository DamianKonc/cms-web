import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  const host = req.headers.get("host")!;
  const subdomain = host.split(".")[0];

  if (subdomain !== "www" && subdomain !== "cms") {
    return NextResponse.rewrite(
      new URL(`/${subdomain}${req.nextUrl.pathname}`, req.url)
    );
  }
}

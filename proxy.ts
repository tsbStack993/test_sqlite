// export { default } from "next-auth/middleware";

// export const config = {
//   matcher: ["/dashboard/:path*"],
// };

import { NextResponse, NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  // Add your proxy logic here
  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*'],
};
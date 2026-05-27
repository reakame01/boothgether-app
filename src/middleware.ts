import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

/**
 * Route protection will be implemented in a later phase.
 */
export function middleware(_request: NextRequest): NextResponse {
  return NextResponse.next();
}

export const config = {
  matcher: [],
};

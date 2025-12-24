import { NextResponse } from 'next/server';

export async function POST() {
  // NextAuth's signOut on client clears session; this route is optional
  return NextResponse.json({ message: 'Use client signOut() to log out' });
}

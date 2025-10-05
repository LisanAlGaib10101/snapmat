'use client';

import { useSession, signOut } from 'next-auth/react';
import Image from 'next/image';

export default function UserProfile() {
  const { data: session, status } = useSession();

  if (status === 'loading') {
    return <div className="animate-pulse">Loading...</div>;
  }

  if (!session) {
    return (
      <a 
        href="/auth/signin" 
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
      >
        Sign In
      </a>
    );
  }

  return (
    <div className="flex items-center space-x-4">
      <div className="text-right">
        <p className="font-semibold">{session.user?.name}</p>
        <p className="text-sm text-gray-600">
          Earnings: ₹{session.user?.earnings || 0}
        </p>
      </div>
      <div className="relative">
        <Image
          src={session.user?.image || '/default-avatar.png'}
          alt={session.user?.name || 'User'}
          width={40}
          height={40}
          className="rounded-full"
        />
      </div>
      <button
        onClick={() => signOut()}
        className="bg-gray-600 text-white px-3 py-1 rounded-lg hover:bg-gray-700 transition-colors text-sm"
      >
        Sign Out
      </button>
    </div>
  );
}
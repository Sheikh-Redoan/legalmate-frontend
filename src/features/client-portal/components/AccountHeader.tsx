import { Avatar } from '@/components/ui/Avatar';
import type { UserSession } from '@/types/auth.types';

export function AccountHeader({ user }: { user: UserSession }) {
  return (
    <header className="flex items-center gap-4">
      <Avatar
        name={user.name}
        initials={user.avatarInitials}
        size="lg"
        className="bg-legalBlue text-white font-serif"
      />
      <div>
        <h1 className="font-serif font-bold text-3xl">My Account</h1>
        <p className="text-sm text-slate-500">{[user.name, user.phone].filter(Boolean).join(' · ')}</p>
      </div>
    </header>
  );
}

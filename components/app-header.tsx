'use client';

import Image from 'next/image';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAppSelector } from '@/store/hooks';

export function AppHeader() {
  const user = useAppSelector((state) => state.user.profile);
  const notifications = useAppSelector((state) => state.user.notifications);

  return (
    <header className="sticky top-0 z-10 flex h-[73px] items-center justify-between border-b border-(--border-hover) bg-(--bg-white) px-5">
      <div className="flex items-center gap-4">
        <div className="relative w-[373px]">
          <Input
            type="search"
            placeholder="Search soludesk"
            className="h-11 rounded-[32px] border border-(--border-hover) pl-10 pr-4 text-body-md placeholder:text-(--text-secondary)"
          />
          <Image
            src="/assets/icons/search.svg"
            alt="Search"
            width={18}
            height={18}
            className="absolute left-4 top-1/2 -translate-y-1/2"
            style={{ filter: 'invert(40%) sepia(0%) saturate(0%)' }}
          />
        </div>
      </div>

      <div className="flex items-center gap-5">
        <button className="relative">
          <Image
            src="/assets/icons/notification.svg"
            alt="Notifications"
            width={22}
            height={22}
            style={{ filter: 'invert(29%) sepia(94%) saturate(2843%) hue-rotate(210deg)' }}
          />
          {notifications.unread && (
            <span className="absolute -right-1 -top-1 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#FF4444] text-caption text-white">
              {notifications.count}
            </span>
          )}
        </button>

        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center gap-3 outline-none">
            <Avatar className="h-12 w-12 border border-[#D5BFFD]">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col items-start">
              <span className="text-heading-md">{user.name}</span>
              <span className="text-body-md">{user.email}</span>
            </div>
            <Image
              src="/assets/icons/chevron-down.svg"
              alt=""
              width={17}
              height={9}
              style={{ filter: 'invert(40%) sepia(0%) saturate(0%)' }}
            />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Log out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';

const menuItems = [
  { name: 'Dashboard', path: '/dashboard', icon: '/assets/icons/home.svg' },
  { name: 'Courses/Materials', path: '/courses', icon: '/assets/icons/book.svg' },
  { name: 'Classes', path: '/classes', icon: '/assets/icons/board-math.svg' },
  { name: 'Assessments', path: '/assessments', icon: '/assets/icons/book-alt.svg' },
  { name: 'My Certification', path: '/certification', icon: '/assets/icons/award.svg' },
  { name: 'Settings', path: '/settings', icon: '/assets/icons/settings.svg' },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar className="border-r border-(--border-hover) bg-(--bg-white)">
      <SidebarHeader className="p-4">
        <Image
          src="/assets/logo.png"
          alt="Soludesks"
          width={136}
          height={35}
          priority
        />
      </SidebarHeader>
      <SidebarContent className="px-4">
        <SidebarMenu className="gap-5">
          {menuItems.map((item) => {
            const isActive = pathname === item.path || pathname?.startsWith(item.path + '/');
            return (
              <SidebarMenuItem key={item.path}>
                <SidebarMenuButton
                  asChild
                  isActive={isActive}
                  className={`gap-[7px] rounded-none border-l-[1.5px] px-[10px] py-2 ${
                    isActive
                      ? 'border-(--primary) bg-(--primary-light) text-(--primary) font-semibold'
                      : 'border-transparent text-body hover:bg-(--bg-page)'
                  }`}
                >
                  <Link href={item.path} className="flex items-center gap-[7px]">
                    <Image
                      src={item.icon}
                      alt=""
                      width={20}
                      height={20}
                      className={isActive ? 'brightness-0 saturate-100 hue-rotate-[210deg]' : ''}
                      style={{
                        filter: isActive ? 'invert(29%) sepia(94%) saturate(2843%) hue-rotate(210deg) brightness(96%) contrast(93%)' : 'invert(40%) sepia(0%) saturate(0%) hue-rotate(0deg)',
                      }}
                    />
                    <span className="text-sm">{item.name}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}
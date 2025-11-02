'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Bell,
  Home,
  Package,
  Package2,
  Settings,
  Star,
  Users,
  PlusCircle,
  ScrollText,
  LayoutGrid,
  Shield,
  BookUser,
  CreditCard,
} from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import UserNav from '@/components/dashboard/user-nav';
import Logo from '@/components/logo';

import { SidebarProvider, Sidebar, SidebarInset, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarHeader, SidebarTrigger, SidebarSeparator } from '@/components/ui/sidebar';
import { sampleUser } from '@/lib/data';
import { cn } from '@/lib/utils';

function UserSidebar() {
  const isAdmin = sampleUser.role === 'Admin' || sampleUser.role === 'Main Admin';

  return (
    <>
      <SidebarHeader>
        <div className="p-2 flex justify-center">
          <Logo />
        </div>
      </SidebarHeader>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton asChild>
            <Link href="/dashboard"><LayoutGrid /> Dashboard</Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton asChild>
            <Link href="/dashboard/feed"><ScrollText /> Donation Feed</Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton asChild>
            <Link href="/dashboard/post-donation"><PlusCircle /> Post a Donation</Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton asChild>
            <Link href="/dashboard/subscription"><Star/> Subscription</Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
        {isAdmin && (
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <Link href="/dashboard/admin"><Shield /> Admin</Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        )}
      </SidebarMenu>
    </>
  );
}

function AdminSidebar() {
  const isMainAdmin = sampleUser.role === 'Main Admin'; 

  return (
    <>
      <SidebarHeader>
        <div className="p-2 flex flex-col items-center">
          <Logo />
          <div className="text-xs mt-1 text-sidebar-foreground/70">Admin Panel</div>
        </div>
      </SidebarHeader>
      <SidebarMenu>
        {/* User Routes */}
        <SidebarMenuItem>
          <SidebarMenuButton asChild>
            <Link href="/dashboard"><LayoutGrid /> My Dashboard</Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton asChild>
            <Link href="/dashboard/feed"><ScrollText /> Donation Feed</Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton asChild>
            <Link href="/dashboard/post-donation"><PlusCircle /> Post a Donation</Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
        
        <SidebarSeparator />
        
        {/* Admin Routes */}
        <SidebarMenuItem>
          <SidebarMenuButton asChild>
            <Link href="/dashboard/admin?tab=users"><Users /> User Management</Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton asChild>
            <Link href="/dashboard/admin?tab=donations"><Package /> Donation Management</Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <Link href="/dashboard/admin?tab=subscriptions"><CreditCard /> Subscription Mgmt</Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        {isMainAdmin && (
           <SidebarMenuItem>
            <SidebarMenuButton asChild>
              {/* This link would go to a future page for managing other admins */}
              <Link href="/dashboard/admin?tab=users"><BookUser /> Manage Admins</Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        )}
         {isMainAdmin && (
           <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <Link href="/dashboard/admin?tab=settings"><Settings /> Platform Settings</Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        )}
      </SidebarMenu>
    </>
  );
}


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAdminPage = pathname.startsWith('/dashboard/admin');

  return (
    <SidebarProvider>
      <Sidebar>
        {isAdminPage ? <AdminSidebar /> : <UserSidebar />}
      </Sidebar>
      <SidebarInset>
        <div className="flex flex-col">
          <header className="flex h-14 items-center gap-4 border-b bg-background px-4 lg:h-[60px] lg:px-6 sticky top-0 z-30">
            <SidebarTrigger className="md:hidden" />
            <div className="w-full flex-1">
              {/* Can be used for search bar */}
            </div>
            <UserNav />
          </header>
          <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
            {children}
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

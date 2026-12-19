import React, { useState } from 'react';
import { Menu, Search, ShoppingCart, MessageSquare, Bell, Sun, Moon, ChevronDown } from 'lucide-react';
import { Button, Input, Switch, Avatar, AvatarFallback } from '../../ui';
import { useStateContext } from '../../context/ContextProvider';
import { useToast } from '../../context/ToastContext';
import NotificationsPanel from './NotificationsPanel';
import ProfileMenu from './ProfileMenu';

const Navbar = ({ globalSearch, setGlobalSearch }) => {
  const { setSidebarOpen, setMobileMenuOpen, darkMode, setDarkMode } = useStateContext();
  const { showToast } = useToast();
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 h-14 bg-[hsl(var(--background))]/85 backdrop-blur-md border-b border-[hsl(var(--border))] px-4 sm:px-6 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 flex-1 max-w-md">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => {
            if (window.innerWidth < 1024) setMobileMenuOpen((v) => !v);
            else setSidebarOpen((v) => !v);
          }}
        >
          <Menu className="h-4 w-4" />
        </Button>
        <div className="relative flex-1 hidden sm:block">
          <Search className="h-4 w-4 absolute left-2.5 top-2.5 text-[hsl(var(--muted-foreground))]" />
          <Input
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            placeholder="Search commands, orders... ⌘K"
            className="pl-8 bg-[hsl(var(--muted))]/50"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="hidden sm:flex items-center gap-2 mr-1">
          <Sun className="h-3.5 w-3.5 text-[hsl(var(--muted-foreground))]" />
          <Switch checked={darkMode} onCheckedChange={setDarkMode} />
          <Moon className="h-3.5 w-3.5 text-[hsl(var(--muted-foreground))]" />
        </div>

        <Button variant="ghost" size="icon" className="relative" onClick={() => showToast('Cart: 3 items pending')}>
          <ShoppingCart className="h-4 w-4" />
          <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] text-[10px] font-bold flex items-center justify-center">
            3
          </span>
        </Button>

        <Button variant="ghost" size="icon" onClick={() => showToast('Messages: 2 unread chats')}>
          <MessageSquare className="h-4 w-4" />
        </Button>

        <div className="relative">
          <Button
            variant="ghost"
            size="icon"
            className="relative"
            onClick={() => {
              setNotificationsOpen((v) => !v);
              setProfileOpen(false);
            }}
          >
            <Bell className="h-4 w-4" />
            <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-rose-500" />
          </Button>
          {notificationsOpen && <NotificationsPanel />}
        </div>

        <div className="relative">
          <button
            onClick={() => {
              setProfileOpen((v) => !v);
              setNotificationsOpen(false);
            }}
            className="flex items-center gap-2 rounded-md px-2 py-1 hover:bg-[hsl(var(--accent))] transition cursor-pointer"
          >
            <Avatar className="h-7 w-7">
              <AvatarFallback className="bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]">
                AA
              </AvatarFallback>
            </Avatar>
            <span className="hidden sm:inline text-sm font-medium">
              Hi, <strong>Aakash</strong>
            </span>
            <ChevronDown className="h-3.5 w-3.5 text-[hsl(var(--muted-foreground))] hidden sm:inline" />
          </button>
          {profileOpen && <ProfileMenu onClose={() => setProfileOpen(false)} />}
        </div>
      </div>
    </header>
  );
};

export default Navbar;

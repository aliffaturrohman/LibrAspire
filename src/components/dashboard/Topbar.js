'use client';

import React from 'react';
import { Bell, Search, Menu } from 'lucide-react';
import authService from '@/services/authService';
import { 
  TextField,
  Input, 
  Button, 
  Badge, 
  Dropdown, 
  Avatar,
  Label
} from '@heroui/react';

export default function Topbar({ onMenuClick }) {
  return (
    <header className="h-16 border-b border-border bg-surface/80 backdrop-blur-md sticky top-0 z-40 px-6 flex items-center justify-between">
      {/* Mobile Menu Toggle */}
      <div className="flex items-center gap-4 lg:hidden">
        <button 
          onClick={onMenuClick}
          className="p-2 rounded-lg text-secondary hover:bg-slate-50 transition-colors"
        >
          <Menu size={20} />
        </button>
        <span className="font-bold text-lg text-primary">LibraAspire</span>
      </div>

      {/* Desktop Search Bar */}
      <div className="hidden md:flex w-full max-w-md">
        <TextField fullWidth name="search">
          <Input
            placeholder="Search books, authors, or loans..."
            className="heroui-input-wrapper h-9"
          />
        </TextField>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-2 md:gap-4">
        <Badge variant="danger" shape="circle" size="sm">
          <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-danger text-[10px] text-white font-bold">3</span>
          <Button isIconOnly variant="ghost" size="sm" className="text-secondary border-none">
            <Bell size={20} />
          </Button>
        </Badge>

        <div className="h-6 w-px bg-border mx-2 hidden sm:block" />

        <Dropdown>
          <Dropdown.Trigger>
            <div className="flex items-center gap-2 p-1 rounded-full hover:bg-slate-50 transition-colors outline-none cursor-pointer">
              <Avatar 
                src="https://i.pravatar.cc/150?u=a042581f4e29026704d" 
                size="sm"
              />
              <div className="hidden sm:flex flex-col items-start mr-2 text-left">
                <span className="text-xs font-bold leading-none">Member User</span>
                <span className="text-[10px] text-secondary">Student</span>
              </div>
            </div>
          </Dropdown.Trigger>
          <Dropdown.Popover>
            <Dropdown.Menu 
              aria-label="Profile Actions"
              onAction={(key) => {
                if (key === 'logout') authService.logout();
              }}
            >
              <Dropdown.Item id="profile" textValue="My Profile">
                <Label>My Profile</Label>
              </Dropdown.Item>
              <Dropdown.Item id="settings" textValue="Account Settings">
                <Label>Account Settings</Label>
              </Dropdown.Item>
              <Dropdown.Item id="help" textValue="Help Center">
                <Label>Help Center</Label>
              </Dropdown.Item>
              <Dropdown.Item id="logout" textValue="Log Out" variant="danger">
                <Label>Log Out</Label>
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown.Popover>
        </Dropdown>
      </div>
    </header>
  );
}

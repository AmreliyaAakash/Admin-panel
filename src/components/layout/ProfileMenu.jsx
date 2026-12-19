import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Settings } from 'lucide-react';
import { Card, Separator } from '../../ui';
import { useToast } from '../../context/ToastContext';

const ProfileMenu = ({ onClose }) => {
  const navigate = useNavigate();
  const { showToast } = useToast();

  return (
    <Card className="absolute right-0 mt-2 w-44 p-1.5 z-50 shadow-lg text-sm">
      <button
        onClick={() => {
          navigate('/color-picker');
          onClose();
        }}
        className="w-full text-left px-2.5 py-1.5 rounded-md hover:bg-[hsl(var(--accent))] cursor-pointer flex items-center gap-2"
      >
        <Settings className="h-3.5 w-3.5" /> Theme Settings
      </button>
      <Separator className="my-1" />
      <button
        onClick={() => {
          showToast('Signed out (demo)');
          onClose();
        }}
        className="w-full text-left px-2.5 py-1.5 rounded-md text-rose-500 hover:bg-rose-500/10 cursor-pointer"
      >
        Log Out
      </button>
    </Card>
  );
};

export default ProfileMenu;

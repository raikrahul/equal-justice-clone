import { Home, Scale, FileText, Settings, Users } from 'lucide-react';

const SidebarItem = ({ icon: Icon, label }: { icon: any, label: string }) => (
  <div className="flex items-center space-x-3 p-3 hover:bg-gray-100 rounded-lg cursor-pointer">
    <Icon size={20} className="text-gray-500" />
    <span className="text-sm font-medium">{label}</span>
  </div>
);

export const Sidebar = () => (
  <aside className="w-64 h-full bg-white border-r border-gray-200 p-4 space-y-4">
    <SidebarItem icon={Home} label="Dashboard" />
    <SidebarItem icon={Scale} label="Legal Assistance" />
    <SidebarItem icon={FileText} label="Documents" />
    <SidebarItem icon={Users} label="Community" />
    <SidebarItem icon={Settings} label="Settings" />
  </aside>
);

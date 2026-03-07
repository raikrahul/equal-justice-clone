import { Search, Bell, User } from 'lucide-react';

const Logo = () => (
  <h1 className="text-xl font-bold text-blue-600">EqualJustice.ai</h1>
);

const SearchBar = () => (
  <div className="flex items-center bg-gray-100 p-2 rounded-lg w-96">
    <Search size={18} className="text-gray-400 mr-2" />
    <input className="bg-transparent border-none outline-none text-sm w-full" placeholder="Search..." />
  </div>
);

const UserActions = () => (
  <div className="flex items-center space-x-4 text-gray-500">
    <Bell size={20} /> <div className="p-1 bg-gray-200 rounded-full"><User size={20} /></div>
  </div>
);

export const Header = () => (
  <header className="h-16 bg-white border-b border-gray-200 px-6 flex items-center justify-between">
    <Logo /> <SearchBar /> <UserActions />
  </header>
);

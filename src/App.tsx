import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { DashboardCards } from './components/DashboardCards';
import { ChatInterface } from './components/ChatInterface';

const MainLayout = ({ children }: { children: React.ReactNode }) => (
  <div className="flex h-screen bg-gray-50 text-gray-900 font-sans">
    <Sidebar />
    <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
      <Header />
      <div className="flex flex-1 overflow-hidden">{children}</div>
    </div>
  </div>
);

export default () => (
  <MainLayout>
    <div className="flex-1 overflow-y-auto"><DashboardCards /></div>
    <div className="w-[400px] border-l border-gray-200"><ChatInterface /></div>
  </MainLayout>
);

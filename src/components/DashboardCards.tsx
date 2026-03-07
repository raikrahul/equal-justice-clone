import { Briefcase, CreditCard, Users, Plane } from 'lucide-react';

const Card = ({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) => (
  <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md cursor-pointer transition">
    <Icon className="text-blue-500 mb-4" size={24} />
    <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
    <p className="text-sm text-gray-500 line-clamp-2">{desc}</p>
  </div>
);

export const DashboardCards = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6 overflow-y-auto">
    <Card icon={CreditCard} title="Tax & Finance" desc="GST, tax residency, and financial disputes guidance." />
    <Card icon={Briefcase} title="Employment" desc="Workplace rights and contract management assistance." />
    <Card icon={Users} title="Family & Personal" desc="Wills, inheritance, and family-related legal matters." />
    <Card icon={Plane} title="Consumer Rights" desc="Airline and travel-related legal issues guidance." />
  </div>
);

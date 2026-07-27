import { Outlet } from 'react-router-dom';

export default function DashboardLayout() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1F1F1F]">
      <main className="p-6 lg:p-8">
        <Outlet />
      </main>
    </div>
  );
}

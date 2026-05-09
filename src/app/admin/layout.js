import DashboardLayout from '@/layouts/DashboardLayout';

export default function AdminLayout({ children }) {
  return <DashboardLayout role="admin">{children}</DashboardLayout>;
}

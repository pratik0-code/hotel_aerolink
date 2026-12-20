import type { Metadata } from 'next';
import { AdminDashboardClient } from '@/components/AdminDashboardClient';
import { AdminLoginForm } from '@/components/AdminLoginForm';
import { isAdminAuthenticated } from '@/lib/adminAuth';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin Dashboard — Hotel Aerolink Kathmandu',
  description: 'Manage room occupancy and guest bookings at Hotel Aerolink Kathmandu.',
};

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return <AdminLoginForm />;
  }

  return <AdminDashboardClient />;
}

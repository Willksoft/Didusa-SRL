import type { Metadata } from 'next';
import dynamic from 'next/dynamic';

export const metadata: Metadata = { title: 'Administración', robots: { index: false, follow: false } };

const AdminGate = dynamic(() => import('../../components/Admin/AdminGate'), { ssr: false });

export default function Page() {
  return <AdminGate />;
}

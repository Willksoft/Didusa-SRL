import { Navbar, Footer } from '../../components/Layout';
import { DuctRun } from '../../components/ui';
import { Motion } from '../../components/motion/Motion';

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative bg-galv text-ducto">
      <Navbar />
      <DuctRun id="contenido">{children}</DuctRun>
      <Footer />
      <Motion />
    </div>
  );
}

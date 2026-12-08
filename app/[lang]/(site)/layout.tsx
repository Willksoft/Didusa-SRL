import { Navbar, Footer } from '../../../components/Layout';
import { DuctRun } from '../../../components/ui';
import { Motion } from '../../../components/motion/Motion';
import { WhatsAppFloat } from '../../../components/WhatsAppFloat';

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="site-root relative bg-galv text-ducto">
      <Navbar />
      <DuctRun id="contenido">{children}</DuctRun>
      <Footer />
      <WhatsAppFloat />
      <Motion />
    </div>
  );
}

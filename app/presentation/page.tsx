import type { Metadata } from 'next';
import { CorporatePresentation } from '../../components/CorporatePresentation';

export const metadata: Metadata = {
  title: 'Presentación corporativa | Didusa SRL',
  description: 'Dossier corporativo de Didusa SRL: servicios, proyectos y capacidades en ductos, HVAC y construcción ligera.',
  alternates: { canonical: 'https://www.didusasrl.com/presentation' },
};

export default function Page() {
  return <CorporatePresentation />;
}

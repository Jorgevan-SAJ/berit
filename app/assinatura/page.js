// app/assinatura/page.js
import AssinaturaPlanos from '../../components/AssinaturaPlanos';

export const metadata = {
  title: 'Assinatura — Berit',
  description: 'Planos do Berit para gestão de igrejas.',
};

export default function AssinaturaPage() {
  return <AssinaturaPlanos />;
}

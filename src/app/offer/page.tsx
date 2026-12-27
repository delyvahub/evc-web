import type { Metadata } from 'next';
import { OfferDetails } from '@/components/site/OfferDetails';

export const metadata: Metadata = {
  title: 'Current Discount | EVC',
  description: 'The discount running on EVC plots right now. Terms and conditions apply.'
};

export default function OfferPage() {
  return <OfferDetails />;
}

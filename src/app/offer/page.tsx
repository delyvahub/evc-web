import type { Metadata } from 'next';
import { OfferDetails } from '@/components/site/OfferDetails';

export const metadata: Metadata = {
  title: '10% Special Discount | EVC',
  description: '10% off all new sales until 30 December 2026. Terms and conditions apply.'
};

export default function OfferPage() {
  return <OfferDetails />;
}

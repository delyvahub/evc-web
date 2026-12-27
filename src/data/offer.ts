/** The December 2026 offer. The bar and the offer details switch off by themselves after `endsAt`. */
export const OFFER = {
  endsAt: '2026-12-30T23:59:59+01:00',
  until: '30 December 2026',
  estates: [
    { name: 'The Providence, Moniya', place: 'Moniya, Ibadan', plots: [['300 SQM', '₦2.4M', '₦2.16M'], ['450 SQM', '₦3.6M', '₦3.24M']] },
    { name: 'Afonja Boulevard', place: 'Oke Oyi, Kwara', plots: [['300 SQM', '₦1.8M', '₦1.62M'], ['500 SQM', '₦3M', '₦2.7M']] },
    { name: 'Broadway Residentials', place: 'Malete, Kwara', plots: [['2 bedroom', '₦45M', '₦40.5M'], ['Room and parlour', '₦25M', '₦22.5M']] }
  ]
};
export const offerLive = () => Date.now() <= Date.parse(OFFER.endsAt);

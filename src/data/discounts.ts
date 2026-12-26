export type CardId =
  | 'all'
  | 'pioneer'
  | 'merdeka'
  | 'seniors'
  | 'chas_blue'
  | 'chas_orange'
  | 'none';

export type ChainId =
  | 'all'
  | 'fairprice'
  | 'sheng_siong'
  | 'giant'
  | 'cold_storage'
  | 'prime';

export type DayId = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';

export interface CardOption {
  id: CardId;
  label: string;
  shortLabel: string;
  detail: string;
}

export interface ChainOption {
  id: ChainId;
  label: string;
  shortLabel: string;
}

export interface DayOption {
  id: DayId;
  shortLabel: string;
  fullLabel: string;
}

export interface DiscountScheme {
  id: string;
  day: DayId;
  chain: Exclude<ChainId, 'all'>;
  chainLabel: string;
  eligibleCards: Exclude<CardId, 'all' | 'none'>[];
  cardGroupLabel: string;
  discountBadge: string;
  discountSortValue: number;
  capLabel: string;
  validityLabel?: string;
  note: string;
}

export interface StackingTip {
  id: string;
  title: string;
  detail: string;
  chains: Exclude<ChainId, 'all'>[];
}

export const CARD_OPTIONS: CardOption[] = [
  {
    id: 'all',
    label: 'All Cards',
    shortLabel: 'All Cards',
    detail: 'Compare every standing scheme',
  },
  {
    id: 'pioneer',
    label: 'Pioneer Generation',
    shortLabel: 'Pioneer Gen',
    detail: 'Mon & Wed at FairPrice',
  },
  {
    id: 'merdeka',
    label: 'Merdeka Generation',
    shortLabel: 'Merdeka Gen',
    detail: 'Wed at FairPrice',
  },
  {
    id: 'seniors',
    label: 'Seniors 60+',
    shortLabel: 'Seniors 60+',
    detail: 'SC / PR aged 60 and above',
  },
  {
    id: 'chas_blue',
    label: 'CHAS Blue',
    shortLabel: 'CHAS Blue',
    detail: 'Thu at FairPrice & Sheng Siong',
  },
  {
    id: 'chas_orange',
    label: 'CHAS Orange',
    shortLabel: 'CHAS Orange',
    detail: 'Fri at FairPrice & Sheng Siong',
  },
  {
    id: 'none',
    label: 'No Card',
    shortLabel: 'No Card',
    detail: 'Payment apps & vouchers still work',
  },
];

export const CHAIN_OPTIONS: ChainOption[] = [
  {id: 'all', label: 'All Supermarkets', shortLabel: 'All Supermarkets'},
  {id: 'fairprice', label: 'NTUC FairPrice', shortLabel: 'FairPrice'},
  {id: 'sheng_siong', label: 'Sheng Siong', shortLabel: 'Sheng Siong'},
  {id: 'giant', label: 'Giant', shortLabel: 'Giant'},
  {id: 'cold_storage', label: 'Cold Storage', shortLabel: 'Cold Storage'},
  {id: 'prime', label: 'Prime', shortLabel: 'Prime'},
];

export const DAY_OPTIONS: DayOption[] = [
  {id: 'mon', shortLabel: 'Mon', fullLabel: 'Monday'},
  {id: 'tue', shortLabel: 'Tue', fullLabel: 'Tuesday'},
  {id: 'wed', shortLabel: 'Wed', fullLabel: 'Wednesday'},
  {id: 'thu', shortLabel: 'Thu', fullLabel: 'Thursday'},
  {id: 'fri', shortLabel: 'Fri', fullLabel: 'Friday'},
  {id: 'sat', shortLabel: 'Sat', fullLabel: 'Saturday'},
  {id: 'sun', shortLabel: 'Sun', fullLabel: 'Sunday'},
];

export const DISCOUNT_SCHEMES: DiscountScheme[] = [
  // Monday
  {
    id: 'mon-fairprice-pg',
    day: 'mon',
    chain: 'fairprice',
    chainLabel: 'NTUC FairPrice',
    eligibleCards: ['pioneer'],
    cardGroupLabel: 'Pioneer Generation',
    discountBadge: '3%',
    discountSortValue: 3,
    capLabel: 'Cap S$200/day',
    note: 'Present physical PG card or Singpass app at checkout. Applies in-store.',
  },
  // Tuesday
  {
    id: 'tue-fairprice-seniors',
    day: 'tue',
    chain: 'fairprice',
    chainLabel: 'NTUC FairPrice',
    eligibleCards: ['seniors'],
    cardGroupLabel: 'Seniors 60+',
    discountBadge: '2%',
    discountSortValue: 2,
    capLabel: 'Cap S$200/day',
    note: 'For Singapore Citizens & PRs aged 60+. Bring physical or digital NRIC.',
  },
  {
    id: 'tue-shengsiong-seniors',
    day: 'tue',
    chain: 'sheng_siong',
    chainLabel: 'Sheng Siong',
    eligibleCards: ['seniors'],
    cardGroupLabel: 'Seniors 60+',
    discountBadge: '4%',
    discountSortValue: 4,
    capLabel: 'Cap S$200/day',
    note: 'For Singapore Citizens & PRs aged 60+. Flash NRIC before payment.',
  },
  {
    id: 'tue-giant-seniors',
    day: 'tue',
    chain: 'giant',
    chainLabel: 'Giant',
    eligibleCards: ['seniors'],
    cardGroupLabel: 'Seniors 60+',
    discountBadge: '4%',
    discountSortValue: 4,
    capLabel: 'No cap',
    note: 'In-store only for SC/PR aged 60+. Bring NRIC or PAssion Silver card.',
  },
  {
    id: 'tue-prime-seniors',
    day: 'tue',
    chain: 'prime',
    chainLabel: 'Prime',
    eligibleCards: ['seniors'],
    cardGroupLabel: 'Seniors 60+',
    discountBadge: '4%',
    discountSortValue: 4,
    capLabel: 'In-store',
    note: 'For SC/PR aged 60+. Show physical or digital NRIC at cashier.',
  },
  // Wednesday
  {
    id: 'wed-fairprice-pgmg',
    day: 'wed',
    chain: 'fairprice',
    chainLabel: 'NTUC FairPrice',
    eligibleCards: ['pioneer', 'merdeka'],
    cardGroupLabel: 'Pioneer & Merdeka Gen',
    discountBadge: '3%',
    discountSortValue: 3,
    capLabel: 'Cap S$200/day',
    note: 'Present PG or MG card (or Singpass) at checkout. Valid in-store.',
  },
  {
    id: 'wed-shengsiong-seniors',
    day: 'wed',
    chain: 'sheng_siong',
    chainLabel: 'Sheng Siong',
    eligibleCards: ['seniors'],
    cardGroupLabel: 'Seniors 60+',
    discountBadge: '4%',
    discountSortValue: 4,
    capLabel: 'Cap S$200/day',
    note: 'For Singapore Citizens & PRs aged 60+. Flash NRIC before payment.',
  },
  {
    id: 'wed-coldstorage-seniors',
    day: 'wed',
    chain: 'cold_storage',
    chainLabel: 'Cold Storage',
    eligibleCards: ['seniors'],
    cardGroupLabel: 'Seniors 60+',
    discountBadge: '3%',
    discountSortValue: 3,
    capLabel: 'In-store',
    note: 'For SC/PR aged 60+. Present NRIC or PAssion Silver card at checkout.',
  },
  // Thursday
  {
    id: 'thu-shengsiong-chas-blue',
    day: 'thu',
    chain: 'sheng_siong',
    chainLabel: 'Sheng Siong',
    eligibleCards: ['chas_blue'],
    cardGroupLabel: 'CHAS Blue',
    discountBadge: '6%',
    discountSortValue: 6,
    capLabel: 'Cap S$200/day',
    validityLabel: 'Through 1 Jan 2027',
    note: 'Flash CHAS Blue card (physical or HealthHub/Singpass) at checkout.',
  },
  {
    id: 'thu-fairprice-chas-blue',
    day: 'thu',
    chain: 'fairprice',
    chainLabel: 'NTUC FairPrice',
    eligibleCards: ['chas_blue'],
    cardGroupLabel: 'CHAS Blue',
    discountBadge: '3%–6%',
    discountSortValue: 6,
    capLabel: 'Cap S$200/day',
    note: 'Enhanced 6% CHAS Blue rate (standard base 3%). Max S$12 off per day.',
  },
  {
    id: 'thu-prime-seniors',
    day: 'thu',
    chain: 'prime',
    chainLabel: 'Prime',
    eligibleCards: ['seniors'],
    cardGroupLabel: 'Seniors 60+',
    discountBadge: '4%',
    discountSortValue: 4,
    capLabel: 'In-store',
    note: 'For SC/PR aged 60+. Show physical or digital NRIC at cashier.',
  },
  // Friday
  {
    id: 'fri-shengsiong-chas-orange',
    day: 'fri',
    chain: 'sheng_siong',
    chainLabel: 'Sheng Siong',
    eligibleCards: ['chas_orange'],
    cardGroupLabel: 'CHAS Orange',
    discountBadge: '6%',
    discountSortValue: 6,
    capLabel: 'Cap S$200/day',
    validityLabel: 'Through 1 Jan 2027',
    note: 'Flash CHAS Orange card (physical or HealthHub/Singpass) at checkout.',
  },
  {
    id: 'fri-fairprice-chas-orange',
    day: 'fri',
    chain: 'fairprice',
    chainLabel: 'NTUC FairPrice',
    eligibleCards: ['chas_orange'],
    cardGroupLabel: 'CHAS Orange',
    discountBadge: '3%–6%',
    discountSortValue: 6,
    capLabel: 'Cap S$200/day',
    note: 'Enhanced 6% CHAS Orange rate (standard base 3%). Max S$12 off per day.',
  },
];

export const STACKING_TIPS: StackingTip[] = [
  {
    id: 'fairprice-trust',
    title: 'FairPrice app + Trust Link',
    detail: 'Pay via FairPrice app linked with Trust Link Card for extra Linkpoints and rebates.',
    chains: ['fairprice'],
  },
  {
    id: 'yuu-app',
    title: 'yuu app',
    detail: 'Scan your yuu ID at Giant and Cold Storage to earn points on top of senior discounts.',
    chains: ['giant', 'cold_storage'],
  },
  {
    id: 'posb-everyday',
    title: 'POSB Everyday 5% at Sheng Siong',
    detail: 'Pay with POSB Everyday Card for up to 5% cash rebate on eligible Sheng Siong spend.',
    chains: ['sheng_siong'],
  },
  {
    id: 'cdc-vouchers',
    title: 'CDC Supermarket Vouchers',
    detail: 'Redeem at participating FairPrice, Sheng Siong, Giant, Cold Storage & Prime outlets.',
    chains: ['fairprice', 'sheng_siong', 'giant', 'cold_storage', 'prime'],
  },
];

export function getTodayDayId(): DayId {
  const map: DayId[] = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  return map[new Date().getDay()] ?? 'mon';
}

export function getSchemesForFilter(
  day: DayId,
  card: CardId,
  chain: ChainId,
): DiscountScheme[] {
  if (card === 'none') {
    return [];
  }
  return DISCOUNT_SCHEMES.filter((scheme) => {
    const matchDay = scheme.day === day;
    const matchChain = chain === 'all' || scheme.chain === chain;
    const matchCard = card === 'all' || scheme.eligibleCards.includes(card);
    return matchDay && matchChain && matchCard;
  }).sort((a, b) => b.discountSortValue - a.discountSortValue);
}

export function getDayTopBadge(
  day: DayId,
  card: CardId,
  chain: ChainId,
): string | null {
  const matches = getSchemesForFilter(day, card, chain);
  if (matches.length === 0) {
    return null;
  }
  return matches[0].discountBadge;
}

export function getMatchingDaysCount(card: CardId, chain: ChainId): number {
  return DAY_OPTIONS.filter(
    (d) => getSchemesForFilter(d.id, card, chain).length > 0,
  ).length;
}

export function getNextMatchingDay(
  currentDay: DayId,
  card: CardId,
  chain: ChainId,
): DayOption | null {
  const idx = DAY_OPTIONS.findIndex((d) => d.id === currentDay);
  for (let offset = 1; offset <= 7; offset += 1) {
    const next = DAY_OPTIONS[(idx + offset) % 7];
    if (getSchemesForFilter(next.id, card, chain).length > 0) {
      return next;
    }
  }
  return null;
}

export function getStackingTipsForSelection(
  chain: ChainId,
  schemes: DiscountScheme[],
): StackingTip[] {
  if (chain !== 'all') {
    return STACKING_TIPS.filter((tip) => tip.chains.includes(chain));
  }
  if (schemes.length > 0) {
    const activeChains = new Set(schemes.map((s) => s.chain));
    return STACKING_TIPS.filter((tip) =>
      tip.chains.some((c) => activeChains.has(c)),
    );
  }
  return STACKING_TIPS;
}

export function buildStatusHeadline(
  schemes: DiscountScheme[],
  card: CardOption,
  day: DayOption,
): {headline: string; pill: string; isActive: boolean} {
  if (card.id === 'none') {
    return {
      headline: 'Use payment & vouchers',
      pill: 'No card',
      isActive: false,
    };
  }
  if (schemes.length === 0) {
    if (day.id === 'sat' || day.id === 'sun') {
      return {
        headline: 'No standing scheme',
        pill: 'Weekend',
        isActive: false,
      };
    }
    return {
      headline: 'No standing scheme',
      pill: 'No match',
      isActive: false,
    };
  }

  const top = schemes[0];
  if (schemes.length === 1) {
    return {
      headline: `${top.discountBadge} off at ${top.chainLabel.replace('NTUC ', '')}`,
      pill: top.validityLabel ? 'Promo rate' : 'Discount day',
      isActive: true,
    };
  }
  return {
    headline: `Up to ${top.discountBadge.includes('–') ? '6%' : top.discountBadge} off today`,
    pill: `${schemes.length} schemes`,
    isActive: true,
  };
}

export function buildWhatsAppMessage(
  day: DayOption,
  card: CardOption,
  chain: ChainOption,
  schemes: DiscountScheme[],
  tips: StackingTip[],
): string {
  const scopeLabel =
    chain.id === 'all' ? 'Singapore supermarkets' : chain.label;

  if (card.id === 'none') {
    const tipLines = tips.map((t) => `- ${t.title}: ${t.detail}`).join('\n');
    return `${day.fullLabel} grocery tip (No discount card):\nThere is no standing card discount today at ${scopeLabel}.\n\nWays to save instead:\n${tipLines}\n\nCheck outlet terms before paying.`;
  }

  if (schemes.length === 0) {
    const reason =
      day.id === 'sat' || day.id === 'sun'
        ? `No standing ${card.label === 'All Cards' ? 'card' : card.label} discount on ${day.fullLabel} at ${scopeLabel}.`
        : `No standing ${card.label === 'All Cards' ? 'card' : card.label} discount at ${scopeLabel} on ${day.fullLabel}.`;
    const tipLines = tips.map((t) => `- ${t.title}`).join('\n');
    return `${day.fullLabel} grocery check (${card.label}):\n${reason}\n\nYou can still stack:\n${tipLines}\n\nStandard exclusions apply (e.g. tobacco, alcohol, infant milk powder).`;
  }

  const header =
    card.id === 'all'
      ? `${day.fullLabel} supermarket discounts (${scopeLabel}):`
      : `${day.fullLabel} grocery discount for ${card.label}:`;

  const lines = schemes.map((s) => {
    const extras = [s.capLabel, s.validityLabel].filter(Boolean).join(', ');
    const cardSuffix = card.id === 'all' ? ` — ${s.cardGroupLabel}` : '';
    return `- ${s.chainLabel}: ${s.discountBadge} off${cardSuffix} (${extras})`;
  });

  const tipNames = tips.map((t) => t.title).join(', ');
  const footer =
    card.id === 'seniors'
      ? 'Bring physical or digital NRIC (SC/PR aged 60+). In-store only.'
      : 'Bring physical or digital card on Singpass/HealthHub. In-store only.';

  return `${header}\n${lines.join('\n')}\n\nStack with: ${tipNames}.\n${footer}`;
}

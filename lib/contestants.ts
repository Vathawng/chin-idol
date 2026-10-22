// Client-safe types + still-mock panel data. Real contestant data now comes
// from Supabase — see lib/supabase/contestants.ts. This file has no
// server-only imports, so it's safe to import from Client Components too.

export type Contestant = {
  id: string;
  name: string;
  // Chin homeland hometown (e.g. "Falam, Chin State") — shown as a fun fact.
  hometown: string;
  // US hometown (e.g. "Indianapolis, Indiana") — used to group the roster.
  // Optional until the column + data exist in Supabase.
  us_hometown?: string | null;
  bio: string;
  image_url: string;
};

export type PanelMember = {
  id: string;
  name: string;
  role: string;
  image_url: string;
};

// Confirmed judges. Honey Khuaitizuu and Rachel Hniang have no photo yet, so
// their image_url is empty and PersonPhoto falls back to their initials.
export const MOCK_PANEL: PanelMember[] = [
  { id: "honey-khuaitizuu", name: "Honey Khuaitizuu", role: "Judge", image_url: "" },
  { id: "van-ceu-uk", name: "Van Ceu Uk", role: "Judge", image_url: "https://gwninjlduynvebcjongy.supabase.co/storage/v1/object/public/contestant-photo/panel/van-ceu-uk.jpg" },
  { id: "rachel-hniang", name: "Rachel Hniang", role: "Judge", image_url: "" },
];

const PRICE_PER_VOTE_USD = 1;
export const VOTE_PRICE_CENTS = PRICE_PER_VOTE_USD * 100;
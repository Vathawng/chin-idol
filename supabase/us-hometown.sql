-- Add a US hometown to contestants.
--
-- Chin American Idol contestants effectively have two hometowns: one in the US
-- and one in Chin State. The existing `hometown` column holds the Chin homeland
-- hometown (now surfaced on the site as a "fun fact"). `us_hometown` is the US
-- hometown used to categorize/group contestants on the roster page.
--
-- Nullable so it can be backfilled later. The app reads contestants with
-- select("*"), so it tolerates this column being absent until you run this.
--
-- Run this in the Supabase SQL editor.

alter table contestants add column if not exists us_hometown text;

-- Then backfill each contestant, e.g.:
--   update contestants set us_hometown = 'Indianapolis, Indiana' where name = 'Benjamin Sum';

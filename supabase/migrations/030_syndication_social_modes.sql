-- Migration 030: social and hand-off rows in the syndication ledger
--
-- The syndication cron now also posts short takes to LinkedIn, X and
-- Instagram (mode 'social', through Zernio) and emails Daniel ready-to-paste
-- Medium imports and Substack Notes (mode 'handoff'). Spec: docs/SYNDICATION.md.
-- Diagram Wiring rows share the table, with slugs prefixed 'dw:'.

ALTER TABLE syndication_ledger DROP CONSTRAINT IF EXISTS syndication_ledger_mode_check;
ALTER TABLE syndication_ledger
  ADD CONSTRAINT syndication_ledger_mode_check
  CHECK (mode IN ('full', 'excerpt', 'social', 'handoff'));

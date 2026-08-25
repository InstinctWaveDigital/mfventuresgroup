// The legacy site listed four "team" entries (Vice President, CEO, CFO,
// Project Manager) all under the same placeholder name and photo
// ("Henry DADA") — clearly template/demo content, not real MF Ventures
// staff. None of it has been migrated. See CONTENT_REVIEW.md.
//
// This file is the reusable shape for when real team data is confirmed.

export type TeamMember = {
  id: string;
  name: string;
  title: string;
  bio?: string;
  photo?: string;
};

export const team: TeamMember[] = [];

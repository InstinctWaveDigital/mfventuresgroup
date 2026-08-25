// No verified project-level detail (client names, locations, scope,
// outcomes) was present in any recovered legacy content. This is the
// reusable shape for when the client confirms real project case studies.
// See CONTENT_REVIEW.md.

export type Project = {
  id: string;
  slug: string;
  client: string;
  industry: string;
  location: string;
  challenge: string;
  scope: string;
  services: string[];
  outcome: string;
  images: string[];
};

export const projects: Project[] = [];

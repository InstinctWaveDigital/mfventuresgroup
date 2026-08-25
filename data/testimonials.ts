// The legacy site attributed two generic testimonials to "David Woods" and
// "Gregory Kennedy" — boilerplate lifted from the underlying WordPress
// template, unconnected to MF Ventures' actual clients (Chevron Nigeria
// among them). Neither has been migrated. See CONTENT_REVIEW.md.

export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  role?: string;
  company?: string;
};

export const testimonials: Testimonial[] = [];

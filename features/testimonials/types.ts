export type TestimonialImage = {
  url: string;
  alt?: string;
};

export type Testimonial = {
  id?: number;
  name: string;
  title?: string;
  university?: string;
  relationship?: string;
  testimonial: string;
  linkedin?: string;
  image?: TestimonialImage;
};

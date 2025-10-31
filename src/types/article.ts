export interface Article {
  id: string;
  title: string;
  excerpt: string;
  imageUrl: string;
  href: string;
  category?: string;
  publishedAt?: string; // ISO
}

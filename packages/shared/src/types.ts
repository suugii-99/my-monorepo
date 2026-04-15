export interface Article {
  id: number;
  documentId: string;
  title: string;
  content: string;
  excerpt?: string;
  author?: string;
  slug?: string;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ArticlesResponse {
  data: Article[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export const STRAPI_API_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';

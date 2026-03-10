export interface Category {
  id: number;
  name: string;
  description: string;
  created_at?: string;
}

export interface Blog {
  id: number;
  title: string;
  content: string;
  author: string;
  category_id: number;
  category?: Category;
  created_at?: string;
  updated_at?: string;
}

export interface CategoryPayload {
  name: string;
  description: string;
}

export interface BlogPayload {
  title: string;
  content: string;
  author: string;
  category_id: number;
}

export interface CategoryResponse {
  data: Category;
}

export interface BlogResponse {
  data: Blog;
}

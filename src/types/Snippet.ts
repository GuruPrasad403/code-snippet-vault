export interface Snippet {
  _id: string;
  title: string;
  description?: string;
  codeCategory: string;
  codeContent: string;
  tags: string[];
  isPublic: boolean;
  owner: {
    _id: string;
    username: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface SnippetFormData {
  title: string;
  description?: string;
  codeCategory: string;
  codeContent: string;
  tags: string[];
  isPublic: boolean;
}

export interface SnippetResponse {
  snippets: Snippet[];
  totalPages: number;
  currentPage: number;
  totalSnippets: number;
}

export interface SnippetSearchParams {
  q: string;
  tags?: string[];
  page?: number;
  limit?: number;
}
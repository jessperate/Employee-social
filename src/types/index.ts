export interface Employee {
  id: string;
  name: string;
  title: string;
  department: string;
  avatarUrl: string;
  linkedinUrl: string;
  initials: string;
  avatarColor: string;
}

export interface LinkedInPost {
  id: string;
  employeeId: string;
  employee: Employee;
  content: string;
  publishedAt: string;
  likes: number;
  comments: number;
  reposts: number;
  postUrl: string;
  imageUrl?: string;
  tags: string[];
}

export type SortOption = 'newest' | 'oldest' | 'most-liked' | 'most-comments';
export type DepartmentFilter = 'all' | string;

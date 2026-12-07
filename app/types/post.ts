export type Category = '공지' | '뉴스' | '이벤트'
export const CATEGORIES: Category[] = ['공지', '뉴스', '이벤트']

export interface Post {
  id: number
  category: Category
  title: string
  date: string
  body: string[]
}
export interface ListQuery { q: string; category: Category | ''; page: number; size: number }
export interface ListResult { items: Post[]; total: number }

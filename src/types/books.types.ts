export interface Book {
  age_group: string;
  amazon_product_url: string;
  article_chapter_link: string;
  asterisk: number;
  author: string;
  book_image: string;
  book_image_height: number;
  book_image_width: number;
  book_review_link: string;
  book_uri: string;
  contributor: string;
  contributor_note: string;
  created_date: string;
  dagger: number;
  description: string;
  first_chapter_link: string;
  price: string;
  primary_isbn10: string;
  primary_isbn13: string;
  publisher: string;
  rank: number;
  rank_last_week: number;
  sunday_review_link: string;
  title: string;
  updated_date: string;
  weeks_on_list: number;
  isbns: ISBN[];
  buy_links: BuyLink[];
}
interface BuyLink {
  name: string;
  url: string;
}
// ISBN информация
interface ISBN {
  isbn10: string;
  isbn13: string;
}
export interface BestsellerList {
    display_name: string;
    list_name: string;
    list_name_encoded: string;
    normal_list_ends_at: number;
    updated: string;
    list_id: number;
    uri: string;
    books: Book[];
}
export interface Results {
  published_date: string;
    lists: BestsellerList[];
}
export interface BestSellerResponse {
    results: Results;
}
export interface BookCardProps {
  book: Book;
}
export interface BookListProps {
  list: BestsellerList;
}
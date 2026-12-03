// Books are stored in MongoDB and managed from the admin panel (Admin > Books).
export type BuyLink = { platform: string; url: string; isAppDownload?: boolean };

export type Book = {
  id: string;
  title: string;
  author: string;
  coverImage: string;
  genre: string;
  language: string;
  publishedYear: number;
  shortDescription: string;
  buyLinks: BuyLink[];
};

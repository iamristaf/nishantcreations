export type BuyLink = {
  platform: string;
  url: string;
  isAppDownload?: boolean;
};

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

export const books: Book[] = [
  // To add a new book, copy the object below, fill in the fields, and add it to this array.
  // Always put "Nishant Creations App" first in buyLinks with isAppDownload: true.
  // 
  // 
 {
    id: "oversea-1",
    title: "OverSea: The Salt Rule",
    author: "Nishant",
    coverImage: "https://res.cloudinary.com/deywuvwvv/image/upload/v1788359164/From_Nishant_Creations_nu5uxs.png",
    genre: "Dark Romance",
    language: "English",
    publishedYear: 2026,
    shortDescription: "There is an underwater realm which hides many secret and wars inside it.",
    buyLinks: [
      {
        platform: "Nishant Creations App",
        url: "https://drive.google.com/uc?export=download&id=1uipYkVUy7kE56-uANdDDC8QEZnAxP5sT",
        isAppDownload: true,
      },
      { platform: "Amazon", url: "https://www.amazon.in/OverSea-Salt-Rule-SeaWorld-Book-ebook/dp/B0HHJSF511" },
      { platform: "Google Play", url: "https://play.google.com/store/books/details?id=qnAIEgAAQBAJ" },
    ],
  }, 
{
    id: "whispers-1",
    title: "Whispers: The Burning Mark",
    author: "Nishant",
    coverImage: "/books/Whispers.png",
    genre: "Thriller/ Mystery/ Suspense",
    language: "English",
    publishedYear: 2026,
    shortDescription: "A story of a boy named Aren who saves his realms.",
    buyLinks: [
      {
        platform: "Nishant Creations App",
        url: "https://drive.google.com/uc?export=download&id=1uipYkVUy7kE56-uANdDDC8QEZnAxP5sT",
        isAppDownload: true,
      },
      { platform: "Amazon", url: "https://www.amazon.in/Whispers-Burning-Mark-Nishant-ebook/dp/B0H6KNC71K/" },
      { platform: "Google Play", url: "https://play.google.com/store/books/details/NISHANT_Whispers?id=5wbuEQAAQBAJ" },
    ],
  },
  {
    id: "undersea-1",
    title: "UnderSea: The Salt Throne",
    author: "Nishant",
    coverImage: "/books/undersea.png",
    genre: "Horror",
    language: "English",
    publishedYear: 2026,
    shortDescription: "There is an underwater realm which hides many secret and wars inside it.",
    buyLinks: [
      {
        platform: "Nishant Creations App",
        url: "https://drive.google.com/uc?export=download&id=1uipYkVUy7kE56-uANdDDC8QEZnAxP5sT",
        isAppDownload: true,
      },
      { platform: "Amazon", url: "https://www.amazon.in/UnderSea-Salt-Throne-Nishant-ebook/dp/B0H5924BVF" },
      { platform: "Google Play", url: "https://play.google.com/store/books/details/Nishant_UnderSea?id=YsnmEQAAQBAJ" },
    ],
  },
{
    id: "bhoot-bhaiya-2",
    title: "Bhoot Bhaiya 2",
    author: "Nishant, Riya Singh",
    coverImage: "/books/bb2.png",
    genre: "Horror",
    language: "English",
    publishedYear: 2026,
    shortDescription: "A story of a youtuber who stucked in a tree while ghost hunting.",
    buyLinks: [
      {
        platform: "Nishant Creations App",
        url: "https://drive.google.com/uc?export=download&id=1uipYkVUy7kE56-uANdDDC8QEZnAxP5sT",
        isAppDownload: true,
      },
      { platform: "Amazon", url: "https://www.amazon.in/dp/B0HDTG1GMG" },
      { platform: "Google Play", url: "#" },
    ],
  },
{
    id: "bhoot-bhaiya",
    title: "Bhoot Bhaiya",
    author: "Nishant, Riya Singh",
    coverImage: "/books/bb.jpg",
    genre: "Horror",
    language: "English",
    publishedYear: 2026,
    shortDescription: "A story of a youtuber who stucked in a tree while ghost hunting.",
    buyLinks: [
      {
        platform: "Nishant Creations App",
        url: "https://drive.google.com/uc?export=download&id=1uipYkVUy7kE56-uANdDDC8QEZnAxP5sT",
        isAppDownload: true,
      },
      { platform: "Amazon", url: "https://kdp.amazon.com/amazon-dp-action/in/dualbookshelf.marketplacelink/B0GSMDLYFG" },
      { platform: "Google Play", url: "https://play.google.com/store/books/details/NISHANT_Bhoot_Bhaiya?id=LyDJEQAAQBAJ" },
    ],
  },

  {
    id: "the-chamber-of-the-murk",
    title: "The Chamber of the Murk",
    author: "Nishant Creations",
    coverImage: "/books/tcotm.jpg",
    genre: "Mystery / Suspense",
    language: "English",
    publishedYear: 2025,
    shortDescription: "A psycho is wondering in town Dreadmoor for his next victim. Part 1 out of 3",
    buyLinks: [
      {
        platform: "Nishant Creations App",
        url: "https://drive.google.com/uc?export=download&id=1uipYkVUy7kE56-uANdDDC8QEZnAxP5sT",
        isAppDownload: true,
      },
      { platform: "Amazon", url: "https://kdp.amazon.com/amazon-dp-action/us/dualbookshelf.marketplacelink/B0FVM9912R" },
      { platform: "Google Play", url: "https://play.google.com/store/books/details/NISHANT_The_Chamber_of_The_Murk?id=bOydEQAAQBAJ" },
    ],
  },


  {
    id: "her-last-gift-to-me",
    title: "Her Last Gift to Me",
    author: "Nishant Creations",
    coverImage: "/books/HLGTM.jpg",
    genre: "Romance / Drama",
    language: "English",
    publishedYear: 2026,
    shortDescription: "Two couples story, where they both fight for their love and fulfill their duties.",
    buyLinks: [
      {
        platform: "Nishant Creations App",
        url: "https://drive.google.com/uc?export=download&id=1uipYkVUy7kE56-uANdDDC8QEZnAxP5sT",
        isAppDownload: true,
      },
      { platform: "Amazon", url: "https://kdp.amazon.com/amazon-dp-action/in/dualbookshelf.marketplacelink/B0GGZYY3ZG" },
      { platform: "Google Play", url: "https://play.google.com/store/books/details/NISHANT_Her_Last_Gift_to_Me?id=QjWxEQAAQBAJ" },
    ],
  },


  {
    id: "shukran",
    title: "Shukran",
    author: "Nishant Creations",
    coverImage: "/books/Shukran.png",
    genre: "Thriller",
    language: "English",
    publishedYear: 2026,
    shortDescription: "A thrilling tale of two brothers where they both fight each other and fulfills their duty requirements.",
    buyLinks: [
      {
        platform: "Nishant Creations App",
        url: "https://drive.google.com/uc?export=download&id=1uipYkVUy7kE56-uANdDDC8QEZnAxP5sT",
        isAppDownload: true,
      },
      { platform: "Amazon", url: "https://kdp.amazon.com/amazon-dp-action/in/dualbookshelf.marketplacelink/B0GBGGVLSM" },
      { platform: "Google Play", url: "https://play.google.com/store/books/details/NISHANT_SHUKRAN?id=6WylEQAAQBAJ" },
    ],
  },



{
    id: "morph",
    title: "Morph",
    author: "Nishant Creations",
    coverImage: "/books/2.jpeg",
    genre: "Mystery / Thriller",
    language: "English",
    publishedYear: 2025,
    shortDescription: "Second part of the series Earth Escape Universe.",
    buyLinks: [
      {
        platform: "Nishant Creations App",
        url: "https://drive.google.com/uc?export=download&id=1uipYkVUy7kE56-uANdDDC8QEZnAxP5sT",
        isAppDownload: true,
      },
      { platform: "Amazon", url: "https://kdp.amazon.com/amazon-dp-action/in/dualbookshelf.marketplacelink/B0G4R4SGKT" },
      { platform: "Google Play", url: "https://play.google.com/store/books/details/NISHANT_Morph?id=huydEQAAQBAJ" },
    ],
  },


  {
    id: "who-killed-dad",
    title: "Who Killed Dad?",
    author: "Nishant Creations",
    coverImage: "/books/1.jpg",
    genre: "Mystery / Thriller",
    language: "English",
    publishedYear: 2024,
    shortDescription: "First part of the series Earth Escape Universe. ",
    buyLinks: [
      {
        platform: "Nishant Creations App",
        url: "https://drive.google.com/uc?export=download&id=1uipYkVUy7kE56-uANdDDC8QEZnAxP5sT",
        isAppDownload: true,
      },
      { platform: "Amazon", url: "https://kdp.amazon.com/amazon-dp-action/in/dualbookshelf.marketplacelink/B0DCSK7734" },
      { platform: "Google Play", url: "https://play.google.com/store/books/details/NISHANT_Who_Killed_Dad?id=5queEQAAQBAJ" },
    ],
    },




    


];

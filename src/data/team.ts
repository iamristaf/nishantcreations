export type TeamMember = {
  id: string;
  name: string;
  role: string;
  bio?: string;
  profileImage?: string;
  socials?: {
    instagram?: string;
    twitter?: string;
    linkedin?: string;
    website?: string;
  };
};

export const team: TeamMember[] = [
  // To add a new team member, copy the object below and add it to this array.
  // profileImage is optional — if not provided, a placeholder icon will be shown.
  //
  // {
  //   id: "unique-id",
  //   name: "Full Name",
  //   role: "Author / Cover Designer / Illustrator / Editor",
  //   bio: "Short bio, one or two sentences.",
  //   profileImage: "/team/filename.jpg",
  //   socials: {
  //     instagram: "https://instagram.com/handle",
  //     twitter: "https://twitter.com/handle",
  //     linkedin: "https://linkedin.com/in/handle",
  //     website: "https://yoursite.com",
  //   },
  // },
  {
    id: "nishant",
    name: "Nishant",
    role: "Founder & Author",
    bio: "Writer, lyricist, and developer behind Nishant Creations, N Language, AcadeX.",
    profileImage: "/team/me.png",
    socials: {
      twitter: "https://twitter.com/iamristaf",
        instagram: "https://instagram.com/iamristaf",
        linkedin: "https://linkedin.com/in/iamristaf",
        website: "https://portfolio.iamristaf.in",
    },
  },


    {
    id: "riya-singh",
    name: "Riya Singh",
    role: "Author",
    bio: "Author & Story Partner of Nishant Creations. She is a passionate storyteller. Recent Books: Bhoot Bhaiya, Bhoot Bhaiya 2",
    profileImage: "/team/riya.png",
    socials: {
      twitter: "https://twitter.com/RiyaDSingh_",
        instagram: "https://instagram.com/riya_dsingh_",
        linkedin: "https://linkedin.com/in/riya-singh-8a849a383",
    },
  },


  {
    id: "bhumi-mehta",
    name: "Bhumi Mehta",
    role: "Cover Designer",
    bio: "Cover Designer of Bhoot Bhaiya, Bhoot Bhaiya 2",
    profileImage: "/team/bhumi.png",
    socials: {
        instagram: "https://instagram.com/artistic_mehta",
    },
  },


  {
    id: "ruhvaani",
    name: "Ruhvaani",
    role: "Illustrator",
    bio: "Illustrator for Nishant Creations. She is a passionate artist. Recent Works: Bhoot Bhaiya, Bhoot Bhaiya 2",
    profileImage: undefined,
    socials: {
        instagram: "https://instagram.com/ruhvaani",
    },
  },
  {
    id: "kanishka-rangra",
    name: "Kanishka Rangra",
    role: "Cover Designer",
    bio: "Cover Designed for Nishant Creations. She is a passionate artist. Recent Works: Whispers: The Burning Mark",
    profileImage: undefined,
    socials: {
        twitter: "https://x.com/gungun187702",
    },
  },


];

// Team members are stored in MongoDB and managed from the admin panel (Admin > Team).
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

export interface BlogPost {
  id: number;
  title: string;
  summary: string;
  thumbnail: string;
}

export interface Project {
  id: number;
  title: string;
  image: string;
}

export interface Talk {
  id: number;
  title: string;
  summary: string;
  thumbnail: string;
  link: string;
}

export interface RelatedPost extends BlogPost {
  content: string[];
  date: string;
  readTime: string;
}

export interface SocialLink {
  name: string;
  url: string;
}

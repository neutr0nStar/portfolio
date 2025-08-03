export interface Project {
  title: string;
  description: string;
  image: string;
  imageHint: string;
  link?: string;
}

export interface BlogPost {
  title: string;
  url: string;
  thumbnail: string;
  thumbnailHint: string;
  description: string;
  date: string;
}

export interface Blog {
  title: string;
  link: string;
  image: string | null;
  date: Date | null;
  body: string;
}

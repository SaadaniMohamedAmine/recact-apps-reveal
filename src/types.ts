export type User = {
  id: string;
  name: string;
  username: string;
  email: string;
  country: string;
  city: string;
  profession: string;
  website?: string;
  phone?: string;
};

export type Post = {
  id: string;
  userId: string;
  title: string;
  body: string;
  createdAt?: string;
  likes?: number;
};

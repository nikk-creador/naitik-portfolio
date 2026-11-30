export type BlogSnippet = {
  title: string;
  code: string;
};

export type BlogPost = {
  title: string;
  slug: string;
  desc: string;
  body: string[];
  tags: string[];
  snippets?: BlogSnippet[];
  sections?: { title: string; text: string }[];
};

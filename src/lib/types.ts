export type Agent = {
  id: string;
  name: string;
  emoji: string;
  description: string;
  detail: string | null;
  tags: string[];
  link: string | null;
  image_url: string | null;
  status: "live" | "coming-soon" | "hidden";
  sort_order: number;
  created_at: string;
  updated_at: string;
};

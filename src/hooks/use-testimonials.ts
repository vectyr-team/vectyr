import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface Testimonial {
  id: string;
  name: string;
  title: string | null;
  headline: string | null;
  quote: string;
  rating: number;
  avatar_url: string | null;
  video_url: string | null;
}

/** Admin-managed testimonials, in the order set in the admin. */
export function useTestimonials() {
  return useQuery({
    queryKey: ["testimonials"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("testimonials")
        .select("id, name, title, headline, quote, rating, avatar_url, video_url")
        .order("sort_order", { ascending: true });
      if (error) throw error;
      return (data ?? []) as Testimonial[];
    },
  });
}

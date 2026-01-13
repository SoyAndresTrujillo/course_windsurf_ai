import { BlogPost } from "@/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

export async function getPosts(): Promise<BlogPost[]> {
  try {
    const response = await fetch(`${API_URL}/posts`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch posts");
    }

    return response.json();
  } catch (error) {
    console.error("Error fetching posts:", error);
    return [];
  }
}

export async function getPostById(id: number): Promise<BlogPost | null> {
  try {
    const posts = await getPosts();
    return posts.find((post) => post.id === id) || null;
  } catch (error) {
    console.error("Error fetching post:", error);
    return null;
  }
}

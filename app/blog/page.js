import { getAllPosts } from "@/queries/blog-data";
import PostList from "../components/posts/post-list";

export default async function BlogPage({ searchParams }) {
  // Extract query param safely
  const cursor = searchParams?.hasnext || null;

  // Fetch posts with cursor
  const posts = await getAllPosts(null, cursor);

  return (
    <div className="px-6 py-12">
      <h1 className="text-3xl font-bold mb-6">Latest Blog Posts</h1>
      <PostList posts={posts} />
    </div>
  );
}

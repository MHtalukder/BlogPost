import PostList from "@/app/components/posts/post-list";
import { getAllPosts } from "@/queries/blog-data";
import Link from "next/link";

const PostByTagPage = async ({ params: { id } }) => {
  const posts = await getAllPosts([id], null);

  // Make sure there is at least one post and tags exist
  const tags = posts?.edges?.[0]?.node?.tags || [];

  // Safely find the tag
  const foundTag = tags.find((tag) => tag.id === id);

  return (
    <div className="flex flex-col">
      <div className="flex pt-4 pl-4 mb-8 text-2xl">
        <p className="mr-2">
          {posts?.edges?.length || 0} posts found for the tag{" "}
          <strong>{foundTag?.name || "Unknown"}</strong>
        </p>
        <span className="mr-2">|</span>
        <Link className="underline" href="/blog">
          See all the posts
        </Link>
      </div>

      {/* Render posts if any */}
      {posts?.edges?.length > 0 ? (
        <PostList posts={posts} />
      ) : (
        <p className="text-center text-gray-500">
          No posts found for this tag.
        </p>
      )}
    </div>
  );
};

export default PostByTagPage;

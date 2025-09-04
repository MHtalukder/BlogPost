import Link from "next/link";
import LatestPost from "./latest-post";
import PostCard from "./post-card";

export default async function PostList({ posts }) {
  const latestPost = posts.edges[0].node;
  const restPosts = posts.edges.slice(1);

  return (
    <>
      <div className="px-8 py-8 bg-gray-100">
        <LatestPost post={latestPost} />
      </div>

      {restPosts.length > 0 && (
        <div className="px-8 py-16">
          <div className="grid gap-4 mt-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {restPosts.map((post) => (
              <PostCard key={post?.node?.slug} post={post?.node} />
            ))}
          </div>

          {posts?.pageInfo?.hasNextPage ? (
            <Link
              href={`/blog?hasnext=${posts?.pageInfo?.endCursor}`}
              className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 bg-black text-white hover:bg-black/90 h-10 px-4 py-2 mt-8"
            >
              Show More Posts
            </Link>
          ) : (
            <button
              disabled
              className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-gray-400 text-white cursor-not-allowed h-10 px-4 py-2 mt-8"
            >
              No More Posts
            </button>
          )}
        </div>
      )}
    </>
  );
}

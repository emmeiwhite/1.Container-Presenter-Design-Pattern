import Post from './Post'

export default function PostLists({ posts, postsLoading }) {
  return (
    <div>
      {' '}
      {/* User Posts */}
      <h1 className="mt-6 text-2xl font-bold text-gray-600">User Posts</h1>
      {postsLoading ? (
        <div className="mt-4 space-y-3">
          <h2>Loading Posts ...</h2>
          <div className="rounded-lg bg-white p-4 shadow-sm">
            <div className="h-4 w-3/4 rounded bg-gray-200 mb-2" />
            <div className="h-3 w-full rounded bg-gray-100"></div>
          </div>

          <div className="rounded-lg bg-white p-4 shadow-sm">
            <div className="h-4 w-2/3 rounded bg-gray-200 mb-2" />
            <div className="h-3 w-full rounded bg-gray-100" />
          </div>

          {/* But what manages the Loader now here  */}
        </div>
      ) : posts.length === 0 ? (
        <div className="mt-4 space-y-3">
          <p>Create Your First Post</p>
        </div>
      ) : (
        posts.map(post => {
          const { id, title, excerpt, createdAt, readTime, likes, comments, tags } = post

          return (
            <Post
              key={id}
              id={id}
              title={title}
              excerpt={excerpt}
              createdAt={createdAt}
              readTime={readTime}
              likes={likes}
              comments={comments}
              tags={tags}
            />
          )
        })
      )}
    </div>
  )
}

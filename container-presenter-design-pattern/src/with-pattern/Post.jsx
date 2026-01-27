export default function Post({ title, id, createdAt, readTime, excerpt, likes, comments, tags }) {
  return (
    <div
      key={id}
      className="rounded-lg bg-white p-5 shadow-sm hover:shadow-md transition">
      {/* Title */}
      <h2 className="text-lg font-semibold text-gray-900 mb-1">{title}</h2>

      {/* Meta */}
      <div className="text-sm text-gray-500 mb-2">
        {new Date(createdAt).toLocaleDateString()} · {readTime}
      </div>

      {/* Excerpt */}
      <p className="text-gray-700 mb-4">{excerpt}</p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {tags.map(tag => (
          <span
            key={tag}
            className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600">
            #{tag}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between text-sm text-gray-600">
        <div className="flex gap-4">
          <span>👍 {likes}</span>
          <span>💬 {comments}</span>
        </div>

        <button className="text-blue-600 font-medium hover:underline">Read more →</button>
      </div>
    </div>
  )
}

// 2. The Presenter Component is all about UI, and local UI conditional renders
export default function UserProfilePresenter({ user, posts, error, loading, postsLoading }) {
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="rounded-lg bg-white p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-gray-200 animate-pulse" />
            <div className="flex-1">
              <div className="h-4 w-32 rounded bg-gray-200 mb-2 animate-pulse" />
              <div className="h-3 w-24 rounded bg-gray-100 animate-pulse" />
            </div>
            <button className="rounded-md bg-gray-100 px-3 py-1.5 text-sm text-gray-100 ">
              Edit
            </button>
            <button className="rounded-md bg-gray-100 px-3 py-1.5 text-sm text-white">Save</button>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="rounded-lg bg-white p-4 shadow-sm">
          <div className="flex items-center gap-3 text-gray-700">Error Loading Data ...</div>
        </div>
      </div>
    )
  }
  return <div>UserProfilePresenter</div>
}

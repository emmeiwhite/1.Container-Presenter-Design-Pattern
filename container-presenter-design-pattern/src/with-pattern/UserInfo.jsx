export default function UserInfo({ user, handleEdit }) {
  return (
    <div className="rounded-lg bg-white p-4 shadow-sm md:w-9/12">
      <div className="flex flex-col  gap-3">
        <div className="flex-1">
          <div className="rounded-full text-2xl font-bold mb-5">{user?.name}</div>
          <div className="rounded mb-5">{user?.email}</div>
          <div className="rounded ">{user?.bio}</div>
        </div>
        <div className="flex gap-4">
          <button
            className="rounded-md bg-blue-600 px-5 cursor-pointer py-2 text-sm text-white"
            onClick={handleEdit}>
            Edit Profile
          </button>
        </div>
      </div>
    </div>
  )
}

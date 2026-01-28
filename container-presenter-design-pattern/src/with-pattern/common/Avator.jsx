export default function Avator({ user }) {
  return (
    <div className="md:w-3/12 flex justify-center">
      <img
        src={user?.avatar}
        alt={user?.name}
        className="h-32 w-32 rounded-full object-cover"
      />
    </div>
  )
}

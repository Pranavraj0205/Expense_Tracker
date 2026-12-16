export default function Avatar({ user, size = 32 }) {
  const initial = (user?.name || user?.email || '?').charAt(0).toUpperCase();
  return user?.photo ? (
    <img className="avatar" src={user.photo} alt="" width={size} height={size} referrerPolicy="no-referrer" />
  ) : (
    <span className="avatar" style={{ width: size, height: size, fontSize: size * 0.45 }}>{initial}</span>
  );
}

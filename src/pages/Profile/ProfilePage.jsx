export default function ProfilePage() {
  return (
    <section className="space-y-3 max-w-xl">
      <h2 className="text-xl font-semibold">Profile</h2>
      <input className="border rounded px-3 py-2 w-full" placeholder="Display name" />
      <textarea className="border rounded px-3 py-2 w-full" placeholder="Bio (stored, reused later)" />
      <button className="bg-green-600 text-white px-4 py-2 rounded">Save</button>
    </section>
  )
}

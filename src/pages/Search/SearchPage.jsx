export default function SearchPage() {
  return (
    <section className="space-y-4 max-w-2xl">
      <h2 className="text-xl font-semibold">Search</h2>
      <input
        className="border rounded px-3 py-2 w-full"
        placeholder="Search term (LIKE %...%)"
      />
      <div className="flex gap-3">
        <select className="border rounded px-2 py-2">
          <option>Sort by</option>
          <option value="name">Name</option>
          <option value="createdAt">Created</option>
        </select>
        <select className="border rounded px-2 py-2">
          <option>Order</option>
          <option value="asc">ASC</option>
          <option value="desc">DESC</option>
        </select>
        <select className="border rounded px-2 py-2">
          <option>Limit</option>
          <option>10</option>
          <option>25</option>
          <option>50</option>
        </select>
      </div>
      <button className="bg-blue-600 text-white px-4 py-2 rounded">Run</button>
    </section>
  )
}

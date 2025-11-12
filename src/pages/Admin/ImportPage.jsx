export default function ImportPage() {
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-semibold">Admin Import</h2>
      <input type="file" className="border rounded px-3 py-2" />
      <button className="bg-indigo-600 text-white px-4 py-2 rounded">Upload</button>
    </section>
  )
}

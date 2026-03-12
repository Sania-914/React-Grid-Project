export default function Row({ row }) {

  if (!row) return null;

  return (

    <div className="grid grid-cols-4 px-4 py-2 border-b hover:bg-gray-100 transition">

      <div>{row.id}</div>
      <div>{row.name}</div>
      <div>{row.email}</div>
      <div>{row.age}</div>

    </div>

  );

}
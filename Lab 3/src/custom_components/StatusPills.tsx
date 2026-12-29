export default function StatusPills({ isActive, stock }: { isActive: boolean; stock: number }) {
  return (
    <div className="my-1 flex gap-2 text-xs font-medium">
      <span className={`rounded-full px-2 py-1 ${isActive ? "bg-green-100 text-green-800" : "bg-gray-200 text-gray-700"}`}>
        {isActive ? "Active" : "Inactive"}
      </span>
      {stock < 10 && <span className="rounded-full bg-red-100 px-2 py-1 text-red-800">Low stock</span>}
    </div>
  );
}

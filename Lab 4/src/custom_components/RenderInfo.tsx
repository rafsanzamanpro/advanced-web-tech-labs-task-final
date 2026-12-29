export default function RenderInfo({ label }: { label: string }) {
  return (
    <p className="my-2 rounded-md bg-gray-200 p-2 dark:bg-gray-800">
      {label}: {new Date().toLocaleTimeString()}
    </p>
  );
}

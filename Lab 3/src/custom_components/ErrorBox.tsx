export default function ErrorBox({ errors }: { errors: string[] }) {
  if (errors.length === 0) return null;

  return (
    <ul role="alert" className="my-3 rounded-md border border-red-400 bg-red-50 p-3 text-red-700 dark:bg-red-950 dark:text-red-200">
      {errors.map((error) => (
        <li key={error}>{error}</li>
      ))}
    </ul>
  );
}

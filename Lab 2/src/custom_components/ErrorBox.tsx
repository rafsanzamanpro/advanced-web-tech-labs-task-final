export default function ErrorBox({ errors }: { errors: string[] }) {
  if (errors.length === 0) return null;

  return (
    <ul role="alert" className="my-2 text-red-600">
      {errors.map((error) => (
        <li key={error}>{error}</li>
      ))}
    </ul>
  );
}

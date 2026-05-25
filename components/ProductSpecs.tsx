export default function ProductSpecs({
  specs,
  title,
}: {
  specs: Record<string, string>;
  title: string;
}) {
  return (
    <div className="border rounded-xl p-6">
      <h3 className="text-xl font-semibold mb-4">{title}</h3>

      <table className="w-full text-sm">
        <tbody>
          {Object.entries(specs).map(([key, value]) => (
            <tr key={key} className="border-b">
              <td className="py-2 font-medium">{key}</td>
              <td className="py-2 text-gray-600">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

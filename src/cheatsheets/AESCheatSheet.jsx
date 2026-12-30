export default function AESCheatSheet() {
  return (
    <table className="mt-4 w-full text-left text-sm">
      <caption className="sr-only">AES key and block lengths in bytes</caption>
      <thead>
        <tr><th scope="col">Variant</th><th scope="col">Key</th><th scope="col">Block</th></tr>
      </thead>
      <tbody>
        {[128, 192, 256].map(bits => (
          <tr key={bits} className="border-t border-slate-300">
            <th scope="row" className="py-1">AES-{bits}</th>
            <td>{bits / 8} bytes</td>
            <td>16 bytes</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

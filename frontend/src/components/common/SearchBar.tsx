interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

function SearchBar({
  value,
  onChange,
}: SearchBarProps) {
  return (
    <input
      className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 text-white placeholder-gray-500"
      placeholder="Search customers..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

export default SearchBar;
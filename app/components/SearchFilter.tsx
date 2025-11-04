import React from "react";

type Props = {
  query: string;
  setQuery: (q: string) => void;
  category: string;
  setCategory: (c: string) => void;
  categories: string[];
};

export default function SearchFilter({ query, setQuery, category, setCategory, categories }: Props) {
  return (
    <div className="flex flex-col md:flex-row gap-3 mb-6 items-center">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search dishes..."
        className="flex-1 p-2 border rounded"
      />
      <select value={category} onChange={(e) => setCategory(e.target.value)} className="p-2 border rounded">
        <option value="">All categories</option>
        {categories.map(c => <option key={c} value={c}>{c}</option>)}
      </select>
    </div>
  );
}

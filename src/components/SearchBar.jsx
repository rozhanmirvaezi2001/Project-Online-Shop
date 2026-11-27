import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

const SearchBar = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    navigate(`/search?q=${encodeURIComponent(q)}`);
  };

  return (
    <form
      onSubmit={handleSubmit} className="flex w-[50%] font-[JosefinSans] font-bold gap-1 absolute top-32 left-165">
      <input
        type="text"  value={query}  onChange={(e) => setQuery(e.target.value)}  placeholder="Search by..." className="w-full max-w-md px-4 h-10 rounded-l-[10px] border border-[#4f1a21] outline-none"/>
      <button
        type="submit"  className="px-4 h-10 font-[JosefinSans] font-bold rounded-r-[10px] text-[12px] bg-[#4f1a21] text-[#d9cdb4] hover:bg-[#484a2c]" >
        Search
      </button>
    </form>
  );
};

export default SearchBar;

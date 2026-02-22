import { Search } from 'lucide-react';

const SearchBar = () => (
  <div className="flex flex-1 mx-4 max-w-4xl group">
    <div className="flex w-full rounded-md overflow-hidden ring-offset-2 focus-within:ring-2 ring-orange-400">
      <select className="bg-gray-100 text-gray-700 text-sm px-3 border-r border-gray-300 cursor-pointer outline-none hover:bg-gray-200">
        <option>All</option>
      </select>
      <input 
        type="text" 
        placeholder="Search E-Commerce Explorer" 
        className="flex-1 px-4 py-2 text-black outline-none"
      />
      <button className="bg-[#13c2c2] hover:bg-[#0eb1b1] p-2 px-5 text-cyan-900 transition-colors">
        <Search size={24} strokeWidth={3} />
      </button>
    </div>
  </div>
);

export default SearchBar;
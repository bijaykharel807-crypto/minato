import { Menu } from 'lucide-react';

const SubHeader = () => {
  const navItems = ["Deals", "Prime", "Customer Service", "Registry", "Gift Cards", "Sell"];

  return (
    <nav className="bg-[#232f3e] text-white px-4 h-10 flex items-center justify-between text-sm">
      <div className="flex items-center gap-4">
        <button className="flex items-center gap-1 font-bold border border-transparent hover:border-white px-2 py-1">
          <Menu size={20} /> All
        </button>
        {navItems.map((item) => (
          <a key={item} href="#" className="border border-transparent hover:border-white px-2 py-1">
            {item}
          </a>
        ))}
      </div>
      
    </nav>
  );
};

export default SubHeader;
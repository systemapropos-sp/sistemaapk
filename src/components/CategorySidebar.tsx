interface CategorySidebarProps {
  categories: string[];
  activeCategory: number;
  onSelect: (index: number) => void;
}

export function CategorySidebar({ categories, activeCategory, onSelect }: CategorySidebarProps) {
  return (
    <div className="w-[260px] bg-[#1A1D29] border-r border-[#2D3142] flex flex-col h-full">
      <div className="p-4 border-b border-[#2D3142]">
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Categorias</h3>
      </div>
      <div className="flex-1 overflow-y-auto scrollbar-hide">
        {categories.map((cat, i) => (
          <button
            key={cat}
            onClick={() => onSelect(i)}
            className={`
              w-full text-left px-4 py-3 text-sm transition-all duration-200 cursor-pointer
              border-l-[3px] flex items-center gap-2
              ${activeCategory === i 
                ? 'border-[#C8102E] bg-[#C8102E]/10 text-white font-medium' 
                : 'border-transparent text-gray-400 hover:text-white hover:bg-[#2D3142]/50'
              }
            `}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}

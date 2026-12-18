import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  CATEGORIES,
  CATEGORY_LIST,
  type LocationCategory,
  type SchoolLocation,
} from '../data/locations';
import { LocationVisual } from './LocationVisual';
import { CategoryIcon } from './CategoryIcon';

interface DirectoryViewProps {
  locations: SchoolLocation[];
  onSelectLocation: (location: SchoolLocation) => void;
}

export function DirectoryView({ locations, onSelectLocation }: DirectoryViewProps) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<LocationCategory | 'all'>('all');

  const normalizedQuery = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    return locations.filter((loc) => {
      const matchCat = selectedCategory === 'all' || loc.category === selectedCategory;
      if (!matchCat) return false;
      if (!normalizedQuery) return true;
      const haystack = [
        loc.name,
        loc.shortCode,
        loc.floorSummary,
        loc.locationOnMap,
        loc.functionDesc,
        ...loc.keywords,
        ...loc.activities,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [locations, selectedCategory, normalizedQuery]);

  return (
    <div className="view-enter space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Khám phá địa điểm
        </h1>
        <p className="text-sm sm:text-base text-slate-600 mt-1">
          Tìm kiếm nhanh phòng học, khu thực hành, thể thao hoặc tiện ích theo tên hay chức năng.
        </p>
      </div>

      {/* Thanh tìm kiếm & lọc nhóm */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3">
        <div className="relative">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm theo tên phòng (vd: Thư viện, P.23, Hồ bơi, Đoàn, Y tế...)"
            aria-label="Tìm kiếm địa điểm"
            className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0284c7] focus:outline-none focus:ring-2 focus:ring-[#0284c7]/20"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Xóa từ khóa tìm kiếm"
              className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 absolute right-1.5 top-1/2 -translate-y-1/2 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              selectedCategory === 'all'
                ? 'bg-[#0284c7] text-white'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            Tất cả
          </button>
          {CATEGORY_LIST.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                selectedCategory === cat.id
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <CategoryIcon category={cat.id} className="w-3.5 h-3.5" />
              <span>{cat.shortLabel}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Kết quả hiển thị */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 py-14 px-6 text-center space-y-3">
          <p className="text-base font-semibold text-slate-900">
            Không tìm thấy địa điểm phù hợp
          </p>
          <p className="text-sm text-slate-600">
            Hãy thử tìm bằng từ khóa khác như “P.12”, “bóng đá”, “thư viện” hoặc đặt lại bộ lọc.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('all');
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-[#0284c7] hover:bg-[#0369a1] cursor-pointer"
          >
            Xem tất cả địa điểm
          </button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((loc) => {
            const cat = CATEGORIES[loc.category];
            return (
              <button
                key={loc.id}
                type="button"
                onClick={() => onSelectLocation(loc)}
                className="group flex flex-col bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-[#0284c7] hover:shadow-md transition-all text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7]"
              >
                <div className="aspect-[16/9] w-full overflow-hidden border-b border-slate-100 bg-slate-50">
                  <LocationVisual
                    imageUrl={loc.imageUrl}
                    alt={loc.name}
                    illustrationType={loc.illustrationType}
                    category={loc.category}
                    shortCode={loc.shortCode}
                    compact
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 mb-1.5">
                    <span className={cat.accentText}>{cat.shortLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{loc.floorSummary}</span>
                  </div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#0284c7] transition-colors leading-snug mb-2">
                    {loc.name}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 flex-1">
                    {loc.functionDesc}
                  </p>
                  <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-[#0284c7] flex items-center justify-between">
                    <span>Xem thông tin chi tiết</span>
                    <span className="font-mono text-slate-400">{loc.shortCode}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

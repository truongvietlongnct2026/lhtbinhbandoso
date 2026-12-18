import { useEffect } from 'react';
import { X, MapPin, Navigation, HeartHandshake, CheckCircle2, Info } from 'lucide-react';
import { CATEGORIES, type SchoolLocation } from '../data/locations';
import { LocationVisual } from './LocationVisual';
import { CategoryIcon } from './CategoryIcon';

interface LocationModalProps {
  location: SchoolLocation | null;
  onClose: () => void;
  onLocateOnMap?: (locationId: string) => void;
  showLocateButton?: boolean;
}

/**
 * Cửa sổ thông tin chi tiết địa điểm (bắt buộc đủ 6 mục):
 *  1. Tên địa điểm
 *  2. Hình ảnh minh họa + chú thích thay ảnh thật
 *  3. Vị trí trên sơ đồ
 *  4. Chức năng của khu vực
 *  5. Những hoạt động học sinh có thể tham gia
 *  6. Ý nghĩa của địa điểm đối với việc kết nối bạn bè
 */
export function LocationModal({
  location,
  onClose,
  onLocateOnMap,
  showLocateButton = false,
}: LocationModalProps) {
  useEffect(() => {
    if (!location) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [location, onClose]);

  if (!location) return null;

  const category = CATEGORIES[location.category];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/50 backdrop-blur-[2px] modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="location-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] flex flex-col bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden modal-panel"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Đầu Modal: Mục 1 - Tên địa điểm */}
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-slate-200 shrink-0">
          <div className="min-w-0">
            <div className={`flex items-center gap-1.5 text-xs font-medium mb-1 ${category.accentText}`}>
              <CategoryIcon category={location.category} className="w-3.5 h-3.5 shrink-0" />
              <span>{category.label}</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="text-slate-500 font-mono tabular-nums">{location.shortCode}</span>
            </div>
            <h2
              id="location-modal-title"
              className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug"
            >
              {location.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ thông tin"
            className="w-10 h-10 shrink-0 flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nội dung cuộn mượt */}
        <div className="overflow-y-auto px-6 py-5 space-y-6">
          {/* Mục 2: Hình ảnh minh họa + chú thích */}
          <figure className="space-y-2">
            <div className="aspect-[16/9] w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
              <LocationVisual
                imageUrl={location.imageUrl}
                alt={location.name}
                illustrationType={location.illustrationType}
                category={location.category}
                shortCode={location.shortCode}
              />
            </div>
            <figcaption className="text-xs text-slate-500 leading-relaxed">
              {location.imageCaption}
            </figcaption>
          </figure>

          {/* Mục 3 & 4: Vị trí trên sơ đồ + Chức năng */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#F4F8FB] border border-slate-200/80">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0369a1] mb-1.5">
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Vị trí trên sơ đồ</span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">{location.locationOnMap}</p>
            </div>

            <div className="p-4 rounded-xl bg-[#F4F8FB] border border-slate-200/80">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#15803d] mb-1.5">
                <Info className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Chức năng của khu vực</span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">{location.functionDesc}</p>
            </div>
          </div>

          {/* Mục 5: Những hoạt động học sinh có thể tham gia */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-3">
              Những hoạt động học sinh có thể tham gia
            </h3>
            <ul className="space-y-2.5">
              {location.activities.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                  <CheckCircle2
                    className="w-4 h-4 text-[#16a34a] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Mục 6: Ý nghĩa đối với việc kết nối bạn bè */}
          <div className="p-4 sm:p-5 rounded-xl bg-orange-50/70 border border-orange-200/80">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#c2410c] mb-1.5">
              <HeartHandshake className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Ý nghĩa đối với việc kết nối bạn bè</span>
            </div>
            <p className="text-sm text-slate-800 leading-relaxed">
              {location.connectionMeaning}
            </p>
          </div>
        </div>

        {/* Chân Modal */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-t border-slate-200 bg-slate-50/60 shrink-0">
          <span className="text-xs font-mono text-slate-500 tabular-nums">
            Tọa độ: top {location.coords.top.toFixed(1)}% · left {location.coords.left.toFixed(1)}%
          </span>
          <div className="flex items-center gap-2.5">
            {showLocateButton && onLocateOnMap && (
              <button
                type="button"
                onClick={() => onLocateOnMap(location.id)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-[#0284c7] hover:bg-[#0369a1] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] focus-visible:ring-offset-2"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                <span>Xem trên bản đồ</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7]"
            >
              Đóng
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

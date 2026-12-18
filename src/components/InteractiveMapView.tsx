import { useMemo, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Crosshair,
  Minus,
  Plus,
  RotateCcw,
  ZoomIn,
} from 'lucide-react';
import {
  CATEGORIES,
  CATEGORY_LIST,
  SCHOOL_MAP_IMAGE,
  type LocationCategory,
  type SchoolLocation,
} from '../data/locations';
import { CategoryIcon } from './CategoryIcon';

interface InteractiveMapViewProps {
  locations: SchoolLocation[];
  selectedCategory: LocationCategory | 'all';
  onCategoryChange: (category: LocationCategory | 'all') => void;
  highlightedId: string | null;
  onSelectLocation: (location: SchoolLocation) => void;
  onUpdateCoords: (locationId: string, coords: { top: number; left: number }) => void;
  onResetCoords: () => void;
  hasCustomCoords: boolean;
}

interface PickedCoord {
  top: number;
  left: number;
  timestamp: string;
}

export function InteractiveMapView({
  locations,
  selectedCategory,
  onCategoryChange,
  highlightedId,
  onSelectLocation,
  onUpdateCoords,
  onResetCoords,
  hasCustomCoords,
}: InteractiveMapViewProps) {
  const [zoom, setZoom] = useState<number>(1);
  const [pickerMode, setPickerMode] = useState<boolean>(false);
  const [lastPicked, setLastPicked] = useState<PickedCoord | null>(null);
  const [pickHistory, setPickHistory] = useState<PickedCoord[]>([]);
  const [targetLocationId, setTargetLocationId] = useState<string>(locations[0]?.id ?? '');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const imageStageRef = useRef<HTMLDivElement | null>(null);

  const filteredLocations = useMemo(() => {
    if (selectedCategory === 'all') return locations;
    return locations.filter((l) => l.category === selectedCategory);
  }, [locations, selectedCategory]);

  const handleZoomIn = () => setZoom((z) => Math.min(2.2, Number((z + 0.25).toFixed(2))));
  const handleZoomOut = () => setZoom((z) => Math.max(0.85, Number((z - 0.25).toFixed(2))));
  const handleZoomReset = () => setZoom(1);

  const handleMapClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!pickerMode || !imageStageRef.current) return;
    const rect = imageStageRef.current.getBoundingClientRect();
    const rawLeft = ((event.clientX - rect.left) / rect.width) * 100;
    const rawTop = ((event.clientY - rect.top) / rect.height) * 100;
    const top = Math.min(100, Math.max(0, Number(rawTop.toFixed(1))));
    const left = Math.min(100, Math.max(0, Number(rawLeft.toFixed(1))));

    const entry: PickedCoord = {
      top,
      left,
      timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    };
    setLastPicked(entry);
    setPickHistory((prev) => [entry, ...prev].slice(0, 6));
  };

  const copyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Dự phòng nếu trình duyệt chặn clipboard API trong iframe
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    }
  };

  const handleApplyToSelected = () => {
    if (!lastPicked || !targetLocationId) return;
    onUpdateCoords(targetLocationId, { top: lastPicked.top, left: lastPicked.left });
  };

  const exportCoordsSnippet = () => {
    const lines = locations.map(
      (loc) => `  // ${loc.name}\n  "${loc.id}": { top: ${loc.coords.top}, left: ${loc.coords.left} },`
    );
    copyText(`const COORDS = {\n${lines.join('\n')}\n};`, 'export-all');
  };

  const targetLoc = locations.find((l) => l.id === targetLocationId);

  return (
    <div className="view-enter space-y-6">
      {/* Tiêu đề trang */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Bản đồ tương tác Trường THPT Bình Sơn
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1">
            Chạm vào từng ghim trên sơ đồ để xem thông tin chi tiết, chức năng và ý nghĩa kết nối bạn bè.
          </p>
        </div>

        {/* Nút bật/tắt chế độ quản trị Lấy tọa độ (%) */}
        <button
          type="button"
          onClick={() => setPickerMode((prev) => !prev)}
          aria-pressed={pickerMode}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start md:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] ${
            pickerMode
              ? 'bg-[#ea580c] text-white border-[#ea580c] hover:bg-[#c2410c]'
              : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50 hover:text-slate-900'
          }`}
        >
          <Crosshair className="w-4 h-4" aria-hidden="true" />
          <span>{pickerMode ? 'Đang bật: Lấy tọa độ (%)' : 'Lấy tọa độ (%)'}</span>
        </button>
      </div>

      {/* Thanh bộ lọc nhóm khu vực + Điều khiển phóng to/thu nhỏ */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-slate-200">
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="tablist"
          aria-label="Lọc khu vực trên bản đồ"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => onCategoryChange('all')}
            className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] ${
              selectedCategory === 'all'
                ? 'bg-[#0284c7] text-white'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            Tất cả ({locations.length})
          </button>

          {CATEGORY_LIST.map((cat) => {
            const count = locations.filter((l) => l.category === cat.id).length;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onCategoryChange(cat.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] ${
                  active
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <CategoryIcon category={cat.id} className="w-3.5 h-3.5" />
                <span>{cat.shortLabel}</span>
                <span className={`tabular-nums text-xs ${active ? 'text-slate-300' : 'text-slate-400'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Điều khiển Zoom */}
        <div className="flex items-center gap-1.5 self-start lg:self-auto border-t lg:border-t-0 border-slate-200 pt-2.5 lg:pt-0 w-full lg:w-auto justify-between lg:justify-end">
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 mr-1">
            <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="sm:inline">Thu phóng</span>
          </span>
          <div className="inline-flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
            <button
              type="button"
              onClick={handleZoomOut}
              disabled={zoom <= 0.85}
              aria-label="Thu nhỏ bản đồ"
              className="w-8 h-8 flex items-center justify-center rounded-md text-slate-700 hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-12 text-center text-xs font-mono font-semibold text-slate-800 tabular-nums">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={handleZoomIn}
              disabled={zoom >= 2.2}
              aria-label="Phóng to bản đồ"
              className="w-8 h-8 flex items-center justify-center rounded-md text-slate-700 hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleZoomReset}
              aria-label="Đặt lại tỉ lệ 100%"
              title="Đặt lại tỉ lệ 100%"
              className="w-8 h-8 flex items-center justify-center rounded-md text-slate-600 hover:bg-white hover:text-slate-900 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Bảng trợ giúp chế độ Lấy tọa độ (%) khi được bật */}
      {pickerMode && (
        <div className="bg-orange-50/80 border border-orange-200 rounded-2xl p-4 sm:p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-bold text-[#c2410c]">
                Chế độ quản trị: Lấy tọa độ (%)
              </h2>
              <p className="text-sm text-slate-700 mt-0.5">
                Nhấp vào bất kỳ điểm nào trên sơ đồ để lấy tọa độ <code className="font-mono text-xs bg-white px-1.5 py-0.5 rounded border border-orange-200">top%</code> và <code className="font-mono text-xs bg-white px-1.5 py-0.5 rounded border border-orange-200">left%</code>.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {hasCustomCoords && (
                <button
                  type="button"
                  onClick={onResetCoords}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Khôi phục gốc</span>
                </button>
              )}
              <button
                type="button"
                onClick={exportCoordsSnippet}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 cursor-pointer whitespace-nowrap"
              >
                {copiedKey === 'export-all' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedKey === 'export-all' ? 'Đã chép toàn bộ!' : 'Chép tất cả tọa độ'}</span>
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4 pt-2 border-t border-orange-200/80">
            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-slate-600">Tọa độ vừa chọn:</p>
              {lastPicked ? (
                <div className="flex flex-wrap items-center gap-2">
                  <code className="text-sm font-mono font-semibold text-slate-900 bg-white px-3 py-2 rounded-lg border border-orange-200 tabular-nums">
                    top: {lastPicked.top}, left: {lastPicked.left}
                  </code>
                  <button
                    type="button"
                    onClick={() => copyText(`coords: { top: ${lastPicked.top}, left: ${lastPicked.left} }`, 'latest')}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-[#0369a1] bg-white border border-sky-200 hover:bg-sky-50 cursor-pointer whitespace-nowrap"
                  >
                    {copiedKey === 'latest' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedKey === 'latest' ? 'Đã chép!' : 'Sao chép'}</span>
                  </button>
                </div>
              ) : (
                <p className="text-sm text-slate-500">Chưa có điểm nào được chọn. Hãy click lên ảnh sơ đồ bên dưới.</p>
              )}

              {pickHistory.length > 1 && (
                <div className="text-xs text-slate-600 flex flex-wrap gap-x-3 gap-y-1 pt-1">
                  {pickHistory.slice(1, 4).map((item, idx) => (
                    <button
                      key={`${item.timestamp}-${idx}`}
                      type="button"
                      onClick={() => copyText(`coords: { top: ${item.top}, left: ${item.left} }`, `hist-${idx}`)}
                      className="font-mono hover:text-[#0284c7] underline decoration-dotted cursor-pointer tabular-nums"
                    >
                      ({item.top}%, {item.left}%)
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-2">
              <label htmlFor="target-location-select" className="block text-xs font-semibold text-slate-600">
                Thử áp dụng ngay lên ghim (xem trực quan trước khi dán vào mã nguồn):
              </label>
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
                <select
                  id="target-location-select"
                  value={targetLocationId}
                  onChange={(e) => setTargetLocationId(e.target.value)}
                  className="flex-1 min-w-0 px-3 py-2 rounded-lg text-sm bg-white border border-slate-300 text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7]"
                >
                  {locations.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {loc.name}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  disabled={!lastPicked || !targetLoc}
                  onClick={handleApplyToSelected}
                  className="px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-[#0284c7] hover:bg-[#0369a1] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Dời ghim
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Khung sơ đồ mặt bằng tương tác (cuộn mượt trên điện thoại) */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-auto max-h-[75vh] p-3 sm:p-5 bg-[#F8FAFC]">
          <div
            ref={imageStageRef}
            onClick={handleMapClick}
            className={`relative mx-auto transition-transform origin-top-left select-none bg-white border border-slate-200 rounded-lg shadow-xs ${
              pickerMode ? 'cursor-crosshair' : 'cursor-default'
            }`}
            style={{
              width: `${Math.max(100, zoom * 100)}%`,
              minWidth: zoom < 1 ? `${zoom * 100}%` : '720px',
              maxWidth: zoom === 1 ? '100%' : 'none',
            }}
          >
            <img
              src={SCHOOL_MAP_IMAGE}
              alt="Sơ đồ mặt bằng Trường THPT Bình Sơn"
              className="block w-full h-auto pointer-events-none rounded-lg"
              draggable={false}
            />

            {/* Các điểm tương tác (hotspot/pin) */}
            {locations.map((loc) => {
              const cat = CATEGORIES[loc.category];
              const isMatch = selectedCategory === 'all' || loc.category === selectedCategory;
              const isHighlighted = highlightedId === loc.id;
              const isHovered = hoveredId === loc.id;
              const showTooltip = isHovered || isHighlighted;

              return (
                <div
                  key={loc.id}
                  style={{
                    top: `${loc.coords.top}%`,
                    left: `${loc.coords.left}%`,
                  }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200 ${
                    isMatch ? 'opacity-100 z-20' : 'opacity-25 z-10'
                  } ${showTooltip ? 'z-40' : ''}`}
                >
                  {/* Vòng pulse nhẹ (chỉ hiển thị trên ghim khớp bộ lọc) */}
                  {isMatch && !pickerMode && (
                    <span
                      aria-hidden="true"
                      className={`pin-pulse-ring absolute top-1/2 left-1/2 w-8 h-8 rounded-full ${cat.pinRing} pointer-events-none`}
                    />
                  )}

                  <button
                    type="button"
                    onClick={(e) => {
                      if (pickerMode) return; // Cho phép click xuyên khi lấy tọa độ
                      e.stopPropagation();
                      onSelectLocation(loc);
                    }}
                    onMouseEnter={() => setHoveredId(loc.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onFocus={() => setHoveredId(loc.id)}
                    onBlur={() => setHoveredId(null)}
                    aria-label={`${loc.name} (${cat.label}) – nhấn để xem chi tiết`}
                    className={`relative flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full text-white shadow-md border-2 border-white transition-transform duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 ${
                      cat.pinBg
                    } ${pickerMode ? 'pointer-events-none opacity-80' : 'hover:scale-110'} ${
                      isHighlighted ? 'scale-125 ring-4 ring-[#ea580c]/40' : ''
                    }`}
                  >
                    <CategoryIcon category={loc.category} className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>

                  {/* Nhãn tên khi hover / focus / được định vị từ trang Hoạt động */}
                  {showTooltip && !pickerMode && (
                    <div
                      role="tooltip"
                      className={`pointer-events-none absolute left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-medium shadow-lg z-50 ${
                        loc.coords.top < 14 ? 'top-full mt-2' : 'bottom-full mb-2'
                      }`}
                    >
                      <span>{loc.name}</span>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Dấu tâm tạm thời khi quản trị viên click lấy tọa độ */}
            {pickerMode && lastPicked && (
              <div
                style={{ top: `${lastPicked.top}%`, left: `${lastPicked.left}%` }}
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 z-50"
              >
                <span className="flex items-center justify-center w-7 h-7 rounded-full border-2 border-[#ea580c] bg-[#ea580c]/20">
                  <span className="w-2 h-2 rounded-full bg-[#ea580c]" />
                </span>
                <span className="absolute left-1/2 -translate-x-1/2 top-full mt-1 px-2 py-0.5 rounded bg-slate-900 text-white text-[11px] font-mono whitespace-nowrap tabular-nums">
                  {lastPicked.top}%, {lastPicked.left}%
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Chú thích phân loại bên dưới bản đồ */}
        <div className="px-4 sm:px-6 py-3.5 border-t border-slate-200 bg-white flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-700">
            {CATEGORY_LIST.map((cat) => (
              <span key={cat.id} className="inline-flex items-center gap-1.5">
                <span
                  className={`w-5 h-5 rounded-full ${cat.pinBg} text-white inline-flex items-center justify-center`}
                  aria-hidden="true"
                >
                  <CategoryIcon category={cat.id} className="w-3 h-3" />
                </span>
                <span>{cat.label}</span>
              </span>
            ))}
          </div>
          <span className="text-xs text-slate-500">
            Mẹo: Trên điện thoại, bạn có thể vuốt ngang hoặc phóng to để xem rõ từng phòng.
          </span>
        </div>
      </div>

      {/* Danh sách chọn nhanh các điểm đang lọc (hữu ích trên màn hình nhỏ / bàn phím) */}
      <div className="space-y-3">
        <h2 className="text-sm font-semibold text-slate-900">
          Truy cập nhanh ({filteredLocations.length} địa điểm)
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {filteredLocations.map((loc) => {
            const cat = CATEGORIES[loc.category];
            return (
              <button
                key={loc.id}
                type="button"
                onClick={() => onSelectLocation(loc)}
                className="flex items-center gap-3 p-3 rounded-xl bg-white border border-slate-200 hover:border-[#0284c7] hover:bg-sky-50/40 transition-colors text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7]"
              >
                <span className={`w-8 h-8 rounded-lg ${cat.surfaceTint} flex items-center justify-center shrink-0`}>
                  <CategoryIcon category={loc.category} className="w-4 h-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-slate-900 truncate">
                    {loc.name}
                  </span>
                  <span className="block text-xs text-slate-500 truncate">
                    {loc.floorSummary}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

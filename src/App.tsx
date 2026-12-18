import { useCallback, useEffect, useMemo, useState } from 'react';
import { Menu, X } from 'lucide-react';
import {
  LOCATIONS as INITIAL_LOCATIONS,
  PROJECT_INFO,
  type LocationCategory,
  type SchoolLocation,
} from './data/locations';
import { HomeView } from './components/HomeView';
import { InteractiveMapView } from './components/InteractiveMapView';
import { DirectoryView } from './components/DirectoryView';
import { ActivitiesView } from './components/ActivitiesView';
import { AboutView } from './components/AboutView';
import { LocationModal } from './components/LocationModal';

type ViewId = 'home' | 'map' | 'directory' | 'activities' | 'about';

const NAV_ITEMS: { id: ViewId; label: string }[] = [
  { id: 'home', label: 'Trang chủ' },
  { id: 'map', label: 'Bản đồ' },
  { id: 'directory', label: 'Địa điểm' },
  { id: 'activities', label: 'Hoạt động' },
  { id: 'about', label: 'Giới thiệu' },
];

const COORDS_STORAGE_KEY = 'binh_son_map_custom_coords_v1';

type CoordsOverrideMap = Record<string, { top: number; left: number }>;

function loadSavedCoords(): CoordsOverrideMap {
  try {
    const raw = window.localStorage.getItem(COORDS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === 'object') {
      return parsed as CoordsOverrideMap;
    }
  } catch {
    // Bỏ qua lỗi bộ nhớ cục bộ
  }
  return {};
}

export default function App() {
  const [activeView, setActiveView] = useState<ViewId>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mapCategory, setMapCategory] = useState<LocationCategory | 'all'>('all');
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [activeLocationId, setActiveLocationId] = useState<string | null>(null);
  const [coordsOverrides, setCoordsOverrides] = useState<CoordsOverrideMap>(() => loadSavedCoords());

  const locations: SchoolLocation[] = useMemo(
    () =>
      INITIAL_LOCATIONS.map((loc) =>
        coordsOverrides[loc.id] ? { ...loc, coords: coordsOverrides[loc.id] } : loc
      ),
    [coordsOverrides]
  );

  const activeLocation = useMemo(
    () => locations.find((l) => l.id === activeLocationId) ?? null,
    [locations, activeLocationId]
  );

  const hasCustomCoords = Object.keys(coordsOverrides).length > 0;

  // Cuộn lên đầu trang nhẹ nhàng mỗi khi đổi mục
  const navigateTo = useCallback((view: ViewId) => {
    setActiveView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenMap = useCallback(
    (category: LocationCategory | 'all' = 'all') => {
      setMapCategory(category);
      setHighlightedId(null);
      navigateTo('map');
    },
    [navigateTo]
  );

  // Chuyển thẳng về Bản đồ, bỏ lọc, làm nổi bật ghim và tự động mở đúng Modal chi tiết
  const handleLocateAndOpen = useCallback(
    (locationId: string) => {
      setMapCategory('all');
      setHighlightedId(locationId);
      navigateTo('map');
      window.setTimeout(() => {
        setActiveLocationId(locationId);
      }, 120);
    },
    [navigateTo]
  );

  // Khi mở từ Danh mục địa điểm và bấm "Xem trên bản đồ" trong Modal
  const handleLocateFromModal = useCallback(
    (locationId: string) => {
      setActiveLocationId(null);
      setMapCategory('all');
      setHighlightedId(locationId);
      navigateTo('map');
    },
    [navigateTo]
  );

  const handleUpdateCoords = useCallback((locationId: string, coords: { top: number; left: number }) => {
    setCoordsOverrides((prev) => {
      const next = { ...prev, [locationId]: coords };
      try {
        window.localStorage.setItem(COORDS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Bỏ qua nếu trình duyệt chặn localStorage
      }
      return next;
    });
  }, []);

  const handleResetCoords = useCallback(() => {
    setCoordsOverrides({});
    try {
      window.localStorage.removeItem(COORDS_STORAGE_KEY);
    } catch {
      // Bỏ qua nếu trình duyệt chặn localStorage
    }
  }, []);

  // Tự động tắt vòng highlight sau vài giây để bản đồ sạch sẽ
  useEffect(() => {
    if (!highlightedId || activeLocationId) return;
    const timer = window.setTimeout(() => setHighlightedId(null), 3500);
    return () => window.clearTimeout(timer);
  }, [highlightedId, activeLocationId]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F8FB] text-slate-900">
      {/* Thanh điều hướng 3 vùng gọn gàng, 1 hàng trên desktop */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Vùng 1: Tên thương hiệu 1 dòng duy nhất */}
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="text-lg font-extrabold tracking-tight text-[#0284c7] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] rounded-md px-1 -ml-1"
          >
            THPT Bình Sơn
          </button>

          {/* Vùng 2: 5 mục điều hướng ngắn gọn trên 1 dòng */}
          <nav className="hidden md:flex items-center gap-6" aria-label="Điều hướng chính">
            {NAV_ITEMS.map((item) => {
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] rounded-sm ${
                    active ? 'text-[#0284c7] font-semibold' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[17px] h-[2px] bg-[#0284c7]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Vùng 3: 1 nút hành động chính (và nút menu trên điện thoại) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleOpenMap('all')}
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-lg text-sm font-semibold text-white bg-[#0284c7] hover:bg-[#0369a1] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] focus-visible:ring-offset-2"
            >
              Khám phá bản đồ
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Menu xổ xuống trên điện thoại */}
        {mobileMenuOpen && (
          <nav
            aria-label="Điều hướng di động"
            className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1 shadow-sm"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-sky-50 text-[#0284c7] font-semibold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}
      </header>

      {/* Nội dung chính */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {activeView === 'home' && (
          <HomeView
            onOpenMap={handleOpenMap}
            onOpenDirectory={() => navigateTo('directory')}
            onOpenActivities={() => navigateTo('activities')}
          />
        )}

        {activeView === 'map' && (
          <InteractiveMapView
            locations={locations}
            selectedCategory={mapCategory}
            onCategoryChange={setMapCategory}
            highlightedId={highlightedId}
            onSelectLocation={(loc) => setActiveLocationId(loc.id)}
            onUpdateCoords={handleUpdateCoords}
            onResetCoords={handleResetCoords}
            hasCustomCoords={hasCustomCoords}
          />
        )}

        {activeView === 'directory' && (
          <DirectoryView
            locations={locations}
            onSelectLocation={(loc) => setActiveLocationId(loc.id)}
          />
        )}

        {activeView === 'activities' && (
          <ActivitiesView locations={locations} onLocateAndOpen={handleLocateAndOpen} />
        )}

        {activeView === 'about' && <AboutView onOpenMap={() => handleOpenMap('all')} />}
      </main>

      {/* Chân trang gọn gàng */}
      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p className="text-center sm:text-left">
            {PROJECT_INFO.projectTitle} · {PROJECT_INFO.schoolName}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className="hover:text-[#0284c7] transition-colors cursor-pointer whitespace-nowrap"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </footer>

      {/* Cửa sổ thông tin chi tiết dùng chung cho Bản đồ & Danh mục địa điểm */}
      <LocationModal
        location={activeLocation}
        onClose={() => setActiveLocationId(null)}
        onLocateOnMap={handleLocateFromModal}
        showLocateButton={activeView !== 'map'}
      />
    </div>
  );
}

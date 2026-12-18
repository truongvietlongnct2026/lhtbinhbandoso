import { ArrowRight, Compass, Map as MapIcon } from 'lucide-react';
import {
  ACTIVITIES,
  CATEGORY_LIST,
  LOCATIONS,
  PROJECT_INFO,
  SCHOOL_MAP_IMAGE,
  type LocationCategory,
} from '../data/locations';
import { CategoryIcon } from './CategoryIcon';

interface HomeViewProps {
  onOpenMap: (category?: LocationCategory | 'all') => void;
  onOpenDirectory: () => void;
  onOpenActivities: () => void;
}

export function HomeView({ onOpenMap, onOpenDirectory, onOpenActivities }: HomeViewProps) {
  return (
    <div className="view-enter space-y-10 sm:space-y-14">
      {/* Hero 2 cột cân bằng */}
      <section className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center py-2 lg:py-4">
          <p className="text-sm font-medium text-[#0369a1] mb-3">
            {PROJECT_INFO.schoolName} · {PROJECT_INFO.academicYear}
          </p>
          <h1
            className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-slate-900 tracking-tight leading-[1.15] mb-5"
            style={{ textWrap: 'balance' }}
          >
            Bản đồ số “Kết nối xã hội trong trường học”
          </h1>
          <p className="text-base sm:text-[17px] text-slate-600 leading-relaxed max-w-xl mb-8">
            Khám phá nhanh mọi không gian học tập, thể thao, sinh hoạt Đoàn và tiện ích trong khuôn
            viên Trường THPT Bình Sơn. Một điểm chạm giúp bạn tìm đúng nơi, hiểu thêm giá trị cộng
            đồng và gắn kết cùng bạn bè mỗi ngày.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenMap('all')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm sm:text-base font-semibold text-white bg-[#0284c7] hover:bg-[#0369a1] shadow-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] focus-visible:ring-offset-2"
            >
              <MapIcon className="w-4 h-4" aria-hidden="true" />
              <span>Khám phá bản đồ</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onOpenDirectory}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm sm:text-base font-medium text-slate-700 bg-white border border-slate-300 hover:border-slate-400 hover:text-slate-900 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7]"
            >
              <Compass className="w-4 h-4" aria-hidden="true" />
              <span>Danh mục địa điểm</span>
            </button>
          </div>
        </div>

        {/* Xem trước sơ đồ mặt bằng thực tế của trường */}
        <div className="lg:col-span-6 flex">
          <button
            type="button"
            onClick={() => onOpenMap('all')}
            aria-label="Mở bản đồ tương tác Trường THPT Bình Sơn"
            className="group relative w-full h-full min-h-[260px] rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm hover:border-[#0284c7] transition-colors cursor-pointer flex flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7]"
          >
            <div className="relative flex-1 w-full bg-white p-3 sm:p-4 flex items-center justify-center overflow-hidden">
              <img
                src={SCHOOL_MAP_IMAGE}
                alt="Sơ đồ mặt bằng Trường THPT Bình Sơn"
                className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
            <div className="px-5 py-3.5 border-t border-slate-200 bg-slate-50/80 flex items-center justify-between gap-4">
              <span className="text-sm font-medium text-slate-800 truncate">
                Sơ đồ mặt bằng Trường THPT Bình Sơn
              </span>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#0284c7] whitespace-nowrap shrink-0">
                <span>Mở tương tác</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </div>
          </button>
        </div>
      </section>

      {/* Dải thống kê nhanh 3 cột full-width */}
      <section aria-label="Thống kê nhanh dự án" className="grid sm:grid-cols-3 gap-5">
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <p className="text-3xl sm:text-4xl font-extrabold text-[#0284c7] tabular-nums mb-1.5">
            {LOCATIONS.length}
          </p>
          <p className="text-sm font-semibold text-slate-900 mb-1">Khu vực tương tác</p>
          <p className="text-sm text-slate-600 leading-relaxed">
            Ghim trực tiếp trên sơ đồ thực tế từ sân thể thao, lớp học đến khu hiệu bộ và tiện ích.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <p className="text-3xl sm:text-4xl font-extrabold text-[#16a34a] tabular-nums mb-1.5">
            {ACTIVITIES.length}
          </p>
          <p className="text-sm font-semibold text-slate-900 mb-1">Hoạt động gợi ý</p>
          <p className="text-sm text-slate-600 leading-relaxed">
            Chia theo 3 nhóm Học tập, Thể thao và Giao lưu sáng tạo gắn liền từng địa điểm.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <p className="text-3xl sm:text-4xl font-extrabold text-[#ea580c] tabular-nums mb-1.5">
            100%
          </p>
          <p className="text-sm font-semibold text-slate-900 mb-1">Mục tiêu kết nối</p>
          <p className="text-sm text-slate-600 leading-relaxed">
            Giúp tân học sinh hòa nhập nhanh, dễ tìm bạn cùng sở thích và gắn bó với ngôi trường.
          </p>
        </div>
      </section>

      {/* Khám phá nhanh theo 4 phân khu */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Bốn phân khu chính trên sơ đồ
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Chọn một nhóm để mở bản đồ và làm nổi bật các khu vực tương ứng.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenActivities}
            className="text-sm font-semibold text-[#0284c7] hover:text-[#0369a1] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Xem gợi ý hoạt động</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CATEGORY_LIST.map((cat) => {
            const count = LOCATIONS.filter((l) => l.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onOpenMap(cat.id)}
                className="group text-left bg-white rounded-xl border border-slate-200 p-5 hover:border-slate-300 hover:shadow-sm transition-all cursor-pointer flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7]"
              >
                <div className={`w-10 h-10 rounded-lg ${cat.surfaceTint} flex items-center justify-center mb-4`}>
                  <CategoryIcon category={cat.id} className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-1 group-hover:text-[#0284c7] transition-colors">
                  {cat.label}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed flex-1 mb-4">
                  {cat.description}
                </p>
                <span className="text-xs font-medium text-slate-500 tabular-nums">
                  {count} địa điểm trên sơ đồ
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}

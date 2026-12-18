import { Compass, HeartHandshake, MapPin, PencilLine, Users } from 'lucide-react';
import { PROJECT_INFO } from '../data/locations';

interface AboutViewProps {
  onOpenMap: () => void;
}

export function AboutView({ onOpenMap }: AboutViewProps) {
  return (
    <div className="view-enter space-y-8">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10">
        <p className="text-sm font-medium text-[#0369a1] mb-2">
          {PROJECT_INFO.schoolName} · {PROJECT_INFO.academicYear}
        </p>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-4 max-w-3xl">
          Giới thiệu dự án {PROJECT_INFO.projectTitle}
        </h1>
        <p className="text-base text-slate-600 leading-relaxed max-w-3xl mb-6">
          Website này số hóa sơ đồ mặt bằng thực tế của Trường THPT Bình Sơn thành một công cụ tra
          cứu trực quan, thân thiện trên cả máy tính và điện thoại. Không chỉ dừng lại ở việc chỉ
          đường tới từng phòng học, dự án còn giới thiệu chức năng của mỗi khu vực và gợi ý những
          hoạt động chung giúp học sinh kết nối gần gũi hơn với bạn bè và nhà trường.
        </p>
        <button
          type="button"
          onClick={onOpenMap}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#0284c7] hover:bg-[#0369a1] transition-colors cursor-pointer"
        >
          <MapPin className="w-4 h-4" aria-hidden="true" />
          <span>Bắt đầu khám phá bản đồ</span>
        </button>
      </div>

      {/* Mục đích & Ý nghĩa thực tiễn */}
      <div className="grid md:grid-cols-2 gap-5">
        <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#0369a1] flex items-center justify-center">
            <Compass className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className="text-lg font-bold text-slate-900">Mục đích dự án</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Giúp học sinh — đặc biệt là học sinh khối 10 mới nhập học — nhanh chóng làm quen với sơ
            đồ các dãy phòng học, khu thực hành, phòng chức năng và khu vực thể thao. Mọi thông tin
            được gói gọn rõ ràng, dễ mở bằng một lần quét mã QR đặt tại bảng tin hoặc cổng trường.
          </p>
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#15803d] flex items-center justify-center">
            <HeartHandshake className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className="text-lg font-bold text-slate-900">Ý nghĩa thực tiễn</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Mỗi không gian trong trường học đều mang một vai trò gắn kết cộng đồng: học tập cùng
            nhau tại Thư viện và Phòng Tương tác, rèn luyện thể chất ở Sân bóng đá – Hồ bơi – Nhà
            thi đấu, hay cùng tỏa sáng tại Sân khấu trung tâm và Phòng Truyền thông. Qua đó nuôi
            dưỡng môi trường học đường thân thiện và tích cực.
          </p>
        </section>
      </div>

      {/* Thông tin nhóm nghiên cứu */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#c2410c] flex items-center justify-center shrink-0">
            <Users className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              Nhóm nghiên cứu & Giáo viên hướng dẫn
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Thông tin mẫu để bạn dễ dàng thay thế tên thành viên, lớp và giáo viên hướng dẫn trong
              mục <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">PROJECT_INFO</code> ở file{' '}
              <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">src/data/locations.ts</code>.
            </p>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#F4F8FB] border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <p className="text-xs font-medium text-slate-500">Giáo viên hướng dẫn</p>
            <p className="text-base font-bold text-slate-900">{PROJECT_INFO.advisor.name}</p>
          </div>
          <p className="text-sm text-slate-600">{PROJECT_INFO.advisor.department}</p>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          {PROJECT_INFO.members.map((member, index) => (
            <div
              key={index}
              className="p-4 rounded-xl border border-slate-200 bg-white flex flex-col gap-1"
            >
              <p className="text-sm font-bold text-slate-900">{member.name}</p>
              <p className="text-xs font-medium text-[#0369a1]">{member.className}</p>
              <p className="text-xs text-slate-600">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Hướng dẫn nhanh cho người quản trị */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
        <div className="flex items-center gap-2 text-slate-900">
          <PencilLine className="w-5 h-5 text-[#0284c7]" aria-hidden="true" />
          <h2 className="text-base sm:text-lg font-bold">Mẹo cập nhật ảnh thật và tọa độ ghim</h2>
        </div>
        <ol className="list-decimal list-inside space-y-2 text-sm text-slate-600 leading-relaxed">
          <li>
            Để tinh chỉnh vị trí ghim trên sơ đồ, mở mục <strong className="text-slate-900">Bản đồ</strong> rồi bật nút{' '}
            <strong className="text-slate-900">“Lấy tọa độ (%)”</strong>. Click đúng vị trí phòng trên ảnh để sao chép
            tọa độ <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">top, left</code>.
          </li>
          <li>
            Mở file <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">src/data/locations.ts</code>,
            tìm đúng địa điểm trong mảng <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">LOCATIONS</code>{' '}
            để dán tọa độ mới hoặc điền ảnh thật của trường vào trường{' '}
            <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">imageUrl</code>.
          </li>
        </ol>
      </section>
    </div>
  );
}

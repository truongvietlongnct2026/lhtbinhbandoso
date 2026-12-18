import { useState } from 'react';
import { BookOpen, MapPin, Sparkles, Trophy, Users } from 'lucide-react';
import {
  ACTIVITIES,
  ACTIVITY_GROUPS,
  type ActivityGroup,
  type SchoolLocation,
} from '../data/locations';

interface ActivitiesViewProps {
  locations: SchoolLocation[];
  onLocateAndOpen: (locationId: string) => void;
}

const GROUP_ORDER: ActivityGroup[] = ['hoc-tap', 'the-thao', 'giao-luu'];

function GroupIcon({ group, className = 'w-4 h-4' }: { group: ActivityGroup; className?: string }) {
  switch (group) {
    case 'hoc-tap':
      return <BookOpen className={className} aria-hidden="true" />;
    case 'the-thao':
      return <Trophy className={className} aria-hidden="true" />;
    case 'giao-luu':
      return <Sparkles className={className} aria-hidden="true" />;
  }
}

export function ActivitiesView({ locations, onLocateAndOpen }: ActivitiesViewProps) {
  const [selectedGroup, setSelectedGroup] = useState<ActivityGroup | 'all'>('all');

  const locationMap = new Map(locations.map((loc) => [loc.id, loc]));

  const visibleGroups = selectedGroup === 'all' ? GROUP_ORDER : [selectedGroup];

  return (
    <div className="view-enter space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Hoạt động kết nối bạn bè
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1 max-w-2xl">
            Gợi ý các hoạt động học sinh Trường THPT Bình Sơn có thể cùng nhau tham gia. Nhấn
            “Xem vị trí trên bản đồ” để chuyển thẳng tới đúng khu vực tương ứng.
          </p>
        </div>

        {/* Bộ lọc 3 nhóm hoạt động */}
        <div className="flex flex-wrap items-center gap-1.5 bg-white p-1.5 rounded-xl border border-slate-200 self-start md:self-auto">
          <button
            type="button"
            onClick={() => setSelectedGroup('all')}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              selectedGroup === 'all'
                ? 'bg-[#0284c7] text-white'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            Tất cả
          </button>
          {GROUP_ORDER.map((groupId) => {
            const meta = ACTIVITY_GROUPS[groupId];
            return (
              <button
                key={groupId}
                type="button"
                onClick={() => setSelectedGroup(groupId)}
                className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  selectedGroup === groupId
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {meta.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Các nhóm hoạt động */}
      <div className="space-y-10">
        {visibleGroups.map((groupId) => {
          const meta = ACTIVITY_GROUPS[groupId];
          const items = ACTIVITIES.filter((a) => a.group === groupId);

          return (
            <section key={groupId} className="space-y-4">
              <div className="flex items-start gap-3 border-b border-slate-200 pb-3.5">
                <div className={`w-10 h-10 rounded-xl ${meta.surfaceTint} flex items-center justify-center shrink-0`}>
                  <GroupIcon group={groupId} className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900">{meta.label}</h2>
                  <p className="text-sm text-slate-600">{meta.description}</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {items.map((activity) => {
                  const targetLoc = locationMap.get(activity.locationId);
                  return (
                    <article
                      key={activity.id}
                      className="flex flex-col bg-white rounded-2xl border border-slate-200 p-5 hover:border-slate-300 transition-colors"
                    >
                      <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 mb-2">
                        <span className={meta.accentText}>{meta.label}</span>
                        <span aria-hidden="true">·</span>
                        <span>{activity.timeHint}</span>
                      </div>

                      <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug mb-2">
                        {activity.title}
                      </h3>

                      <p className="text-sm text-slate-600 leading-relaxed flex-1 mb-5">
                        {activity.summary}
                      </p>

                      <div className="space-y-3 pt-3.5 border-t border-slate-100">
                        <div className="flex flex-col gap-1 text-xs text-slate-600">
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-[#0284c7] shrink-0" aria-hidden="true" />
                            <span className="truncate font-medium text-slate-800">
                              {targetLoc ? targetLoc.name : activity.locationId}
                            </span>
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Users className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                            <span>{activity.participants}</span>
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => onLocateAndOpen(activity.locationId)}
                          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-[#0284c7] bg-sky-50 hover:bg-[#0284c7] hover:text-white transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7]"
                        >
                          <MapPin className="w-4 h-4" aria-hidden="true" />
                          <span>Xem vị trí trên bản đồ</span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

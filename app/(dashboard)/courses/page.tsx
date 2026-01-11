import Image from 'next/image';
import { StatCard } from '@/components/stat-card';
import { CourseCard } from '@/components/course-card';
import { courses } from '@/lib/mock-data/courses';

export default function CoursesPage({
  searchParams,
}: {
  searchParams: { page?: string };
}) {
  const currentPage = Number(searchParams.page) || 1;
  const itemsPerPage = 6;
  const totalPages = Math.ceil(courses.length / itemsPerPage);
  
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentCourses = courses.slice(startIndex, endIndex);

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-heading-lg">Course Management</h1>
        <p className="text-body">Create, organize, and assign courses to teams and individuals</p>
      </div>

      <div className="flex gap-5">
        <div className="flex-1">
          <StatCard
            icon="/assets/icons/book.svg"
            label="Total courses"
            value={123}
          />
        </div>
        <div className="flex-1">
          <StatCard
            icon="/assets/icons/teacher.svg"
            label="Total Enrollments"
            value={11}
          />
        </div>
        <div className="flex-1">
          <StatCard
            icon="/assets/icons/task.svg"
            label="Avg Completion"
            value="99%"
            trend={{ value: '12% up from last month', isPositive: true }}
          />
        </div>
      </div>

      <div className="space-y-8 rounded-lg bg-white p-6">
        <div className="flex items-center justify-between gap-5">
          <div className="relative w-[681px]">
            <input
              type="search"
              placeholder="Search Course"
              className="h-11 w-full rounded-[32px] border border-(--border) px-4 text-body-md placeholder:text-(--text-secondary)"
            />
          </div>
          <div className="flex gap-5">
            <button className="flex h-10 items-center gap-2.5 rounded-[32px] border border-[#E8E8E8] px-4 text-body">
              <span>Date</span>
              <Image
                src="/assets/icons/calendar.svg"
                alt=""
                width={16}
                height={18}
              />
            </button>
            <button className="flex h-10 items-center gap-2.5 rounded-[32px] border border-[#E8E8E8] px-4 text-body">
              <span>Category</span>
              <Image
                src="/assets/icons/chevron-down-sm.svg"
                alt=""
                width={15}
                height={7}
              />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {currentCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5 rounded-[32px] border border-[#E8E8E8] px-4 py-2.5">
            <span className="text-body">Show 10/page</span>
            <Image
              src="/assets/icons/chevron-down-sm.svg"
              alt=""
              width={15}
              height={7}
            />
          </div>

          <div className="flex items-center gap-5">
            <span className="text-heading-md text-[#8C8C8C]">Prev</span>
            <div className="flex items-center gap-5">
              {Array.from({ length: 5 }, (_, i) => i + 1).map((page) => (
                <a
                  key={page}
                  href={`?page=${page}`}
                  className={`text-label ${
                    page === currentPage
                      ? 'flex h-5 w-5 items-center justify-center rounded-full bg-(--primary) text-white'
                      : 'text-(--primary)'
                  }`}
                >
                  {page.toString().padStart(2, '0')}
                </a>
              ))}
              <span className="text-label text-(--primary)">...</span>
              <a href="?page=24" className="text-label text-(--primary)">
                24
              </a>
            </div>
            <a href={`?page=${currentPage + 1}`} className="text-heading-md font-semibold text-(--primary)">
              Next
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
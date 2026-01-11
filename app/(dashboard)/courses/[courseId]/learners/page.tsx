import Image from 'next/image';
import Link from 'next/link';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { StatCard } from '@/components/stat-card';
import { learners } from '@/lib/mock-data/learners';

export default function LearnersPage({ params }: { params: { courseId: string } }) {
  const { courseId } = params;

  return (
    <div className="space-y-8">
      <Link href="/courses" className="flex items-center gap-3">
        <Image
          src="/assets/icons/arrow-left.svg"
          alt="Back"
          width={19}
          height={14}
          style={{ filter: 'invert(0%) sepia(0%) saturate(0%)' }}
        />
        <h1 className="text-heading-lg">Effective Workplace Communication</h1>
      </Link>

      <div className="flex gap-5">
        <div className="flex-1">
          <StatCard
            icon="/assets/icons/users.svg"
            label="Total Applicants"
            value={1223}
          />
        </div>
        <div className="flex-1">
          <StatCard
            icon="/assets/icons/teacher.svg"
            label="Active Learners"
            value={13}
          />
        </div>
      </div>

      <div className="space-y-8 rounded-lg bg-white">
        <Table>
          <TableHeader>
            <TableRow className="border-b border-(--border)">
              <TableHead className="bg-[#F0F0F0] px-5 py-3 text-heading-md">Name</TableHead>
              <TableHead className="bg-[#F0F0F0] px-5 py-3 text-heading-md">City</TableHead>
              <TableHead className="bg-[#F0F0F0] px-5 py-3 text-heading-md">Email Address</TableHead>
              <TableHead className="bg-[#F0F0F0] px-5 py-3 text-heading-md">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {learners.map((learner) => (
              <TableRow key={learner.id} className="border-b border-(--border) bg-white">
                <TableCell className="px-5 py-4">
                  <div className="flex items-center gap-2">
                    <Avatar className="h-9 w-9 rounded-full">
                      <AvatarImage src={learner.avatar} alt={learner.name} />
                      <AvatarFallback>{learner.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <span className="text-body">{learner.name}</span>
                  </div>
                </TableCell>
                <TableCell className="px-5 py-4 text-body">{learner.city}</TableCell>
                <TableCell className="px-5 py-4 text-body">{learner.email}</TableCell>
                <TableCell className="px-5 py-4">
                  <button>
                    <Image
                      src="/assets/icons/more-vertical.svg"
                      alt="Actions"
                      width={24}
                      height={24}
                    />
                  </button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <div className="flex items-center justify-between px-5 pb-8">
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
              {[1, 2, 3, 4, 5].map((page) => (
                <span
                  key={page}
                  className={`text-label ${
                    page === 1
                      ? 'flex h-5 w-5 items-center justify-center rounded-full bg-(--primary) text-white'
                      : 'text-(--primary)'
                  }`}
                >
                  {page.toString().padStart(2, '0')}
                </span>
              ))}
              <span className="text-label text-(--primary)">...</span>
              <span className="text-label text-(--primary)">24</span>
            </div>
            <span className="text-heading-md font-semibold text-(--primary)">Next</span>
          </div>
        </div>
      </div>
    </div>
  );
}
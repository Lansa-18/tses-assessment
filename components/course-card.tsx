import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Course } from '@/lib/mock-data/courses';

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <Link href={`/courses/${course.id}/learners`}>
      <Card className="overflow-hidden rounded-lg border-none bg-(--bg-page) transition-shadow hover:shadow-md">
        <div className="relative h-32 w-full">
          <Image
            src={course.image}
            alt={course.title}
            fill
            className="object-cover"
          />
        </div>
        <CardContent className="space-y-6 p-5 pb-3">
          <div className="space-y-2">
            <h3 className="text-heading-md line-clamp-1">{course.title}</h3>
            <p className="text-body line-clamp-2">{course.description}</p>
          </div>
        </CardContent>
        <CardFooter className="px-5 pb-5">
          <Badge variant="secondary" className="rounded bg-(--bg-page) px-4 py-1 text-body">
            {course.category}
          </Badge>
        </CardFooter>
      </Card>
    </Link>
  );
}
import Image from 'next/image';
import Link from 'next/link';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { lessonSections, courseContent } from '@/lib/mock-data/lessons';

export default function CourseContentPage({ params }: { params: { courseId: string } }) {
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

      <div className="flex gap-8">
        <div className="flex-1 space-y-8">
          <div className="relative h-[450px] w-full overflow-hidden rounded-lg bg-gray-200">
            <Image
              src="/assets/video-thumbnail.svg"
              alt="Video"
              fill
              className="object-cover"
            />
            <button className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90">
              <svg width="24" height="28" viewBox="0 0 24 28" fill="none">
                <path d="M22 12.268C23.3333 13.0378 23.3333 14.9623 22 15.7321L3.25 26.3253C1.91667 27.0951 0.25 26.1329 0.25 24.5933L0.250001 3.40673C0.250001 1.86707 1.91667 0.904945 3.25 1.67475L22 12.268Z" fill="black"/>
              </svg>
            </button>
          </div>

          <Tabs defaultValue="content" className="w-full">
            <TabsList className="grid w-full grid-cols-2 border-b border-(--border)">
              <TabsTrigger
                value="content"
                className="border-b-2 border-transparent pb-4 data-[state=active]:border-(--primary) data-[state=active]:text-(--primary)"
              >
                Course Content
              </TabsTrigger>
              <TabsTrigger
                value="reviews"
                className="border-b-2 border-transparent pb-4 data-[state=active]:border-(--primary) data-[state=active]:text-(--primary)"
              >
                Review/Feedbacks
              </TabsTrigger>
            </TabsList>
            <TabsContent value="content" className="mt-8 space-y-8 rounded-lg border border-[#D9D9D9] p-5">
              <div className="space-y-5">
                <h2 className="text-label">{courseContent.title}</h2>
                <div className="whitespace-pre-line text-body leading-5">
                  {courseContent.content}
                </div>
              </div>
              <button className="w-fit rounded border border-(--accent) px-12 py-3 text-body-md text-(--accent)">
                Mark as complete
              </button>
            </TabsContent>
            <TabsContent value="reviews" className="mt-8">
              <p className="text-body">No reviews yet.</p>
            </TabsContent>
          </Tabs>
        </div>

        <aside className="w-[407px] space-y-5">
          <p className="text-body">Lessons (0/32)</p>

          {lessonSections.map((section) => (
            <Collapsible key={section.id} defaultOpen={section.expanded}>
              <div className="space-y-2">
                <CollapsibleTrigger className="flex w-full items-center justify-between rounded bg-white p-5">
                  <span className="text-heading-md">{section.title}</span>
                  <Image
                    src="/assets/icons/chevron-up.svg"
                    alt=""
                    width={17}
                    height={9}
                    style={{ filter: 'invert(40%) sepia(0%) saturate(0%)' }}
                  />
                </CollapsibleTrigger>

                {section.lessons.length > 0 && (
                  <CollapsibleContent className="space-y-2">
                    {section.lessons.map((lesson) => (
                      <Link
                        key={lesson.id}
                        href="#"
                        className="flex items-center justify-between rounded-lg bg-(--primary-light) px-4 py-3"
                      >
                        <span className="text-label text-(--primary)">{lesson.title}</span>
                        <Image
                          src={lesson.completed ? '/assets/icons/check-circle.svg' : '/assets/icons/circle.svg'}
                          alt=""
                          width={22}
                          height={22}
                          style={{
                            filter: lesson.completed
                              ? 'invert(29%) sepia(94%) saturate(2843%) hue-rotate(210deg)'
                              : ''
                          }}
                        />
                      </Link>
                    ))}
                  </CollapsibleContent>
                )}
              </div>
            </Collapsible>
          ))}
        </aside>
      </div>
    </div>
  );
}
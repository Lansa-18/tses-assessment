'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from "@/components/ui/label";
import { Textarea } from '@/components/ui/textarea';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { quizQuestions } from '@/lib/mock-data/quiz';
import { lessonSections } from '@/lib/mock-data/lessons';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setAnswer } from '@/store/slices/quizSlice';

export default function QuizPage() {
  const dispatch = useAppDispatch();
  const answers = useAppSelector((state) => state.quiz.answers);

  const handleAnswerChange = (questionId: string, answer: string) => {
    dispatch(setAnswer({ questionId, answer }));
  };

  return (
    <div className="space-y-8">
      <Link href="/courses/1/content" className="flex items-center gap-3">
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
        <div className="flex-1 space-y-8 rounded-lg border border-[#D9D9D9] p-5">
          <h2 className="text-label">Quiz</h2>

          <div className="space-y-2.5">
            {quizQuestions.map((question, index) => (
              <div key={question.id} className="flex gap-3">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-(--primary) text-label text-white">
                  {index + 1}
                </div>

                <div className="flex-1 space-y-2">
                  <div className="space-y-2">
                    <h3 className="text-label">{question.question}</h3>
                    <div className="flex items-center gap-2 text-label-sm">
                      <span>{question.type === 'multiple-choice' ? 'Multiple Choice' : 'Short answer'}</span>
                      <span className="flex items-center gap-1">
                        <Image src="/assets/icons/coin.svg" alt="" width={12} height={12} />
                        {question.points} points
                      </span>
                    </div>
                  </div>

                  {question.type === 'multiple-choice' && question.options ? (
                    <RadioGroup
                      value={answers[question.id] || ''}
                      onValueChange={(value) => handleAnswerChange(question.id, value)}
                      className="space-y-2"
                    >
                      {question.options.map((option, optIdx) => (
                        <div key={optIdx} className="flex items-center space-x-2">
                          <RadioGroupItem value={option} id={`${question.id}-${optIdx}`} />
                          <Label htmlFor={`${question.id}-${optIdx}`} className="text-label-sm">
                            {option}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  ) : (
                    <Textarea
                      placeholder="Enter answer here"
                      className="min-h-[100px] text-body placeholder:text-(--muted-bg)"
                      value={answers[question.id] || ''}
                      onChange={(e) => handleAnswerChange(question.id, e.target.value)}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>

          <button className="w-fit rounded border border-(--accent) px-12 py-3 text-body-md text-(--accent)">
            Submit
          </button>
        </div>

        <aside className="w-[407px] space-y-5">
          <p className="text-body">Lessons (0/32)</p>

          {lessonSections.map((section) => (
            <Collapsible key={section.id} defaultOpen={section.id === 'assessment'}>
              <div className="space-y-2">
                <CollapsibleTrigger className="flex w-full items-center justify-between rounded bg-white p-5">
                  <span className="text-heading-md">{section.title}</span>
                  <Image
                    src={section.id === 'assessment' ? '/assets/icons/chevron-up.svg' : '/assets/icons/chevron-down.svg'}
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
                        href={lesson.id === 'assess-1' ? '#' : `/courses/1/content`}
                        className={`flex items-center justify-between rounded-lg px-4 py-3 ${
                          lesson.id === 'assess-1'
                            ? 'bg-(--primary-light)'
                            : 'bg-white'
                        }`}
                      >
                        <span className={`text-label ${lesson.id === 'assess-1' ? 'text-(--primary)' : ''}`}>
                          {lesson.title}
                        </span>
                        <Image
                          src={lesson.id === 'assess-1' ? '/assets/icons/circle.svg' : '/assets/icons/check-circle.svg'}
                          alt=""
                          width={22}
                          height={22}
                          style={{
                            filter: lesson.id === 'assess-1'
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
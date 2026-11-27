'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { SiFigma, SiGithub } from 'react-icons/si';
import { usePreferences } from '@/components/common/PreferencesProvider';
import { Button, buttonVariants } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Sheet,
  SheetContent,
  SheetTitle,
} from '@/components/ui/sheet';
import type { ProjectItem } from '../types';

interface ProjectDetailSheetProps {
  project: ProjectItem;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProjectDetailSheet({
  project,
  open,
  onOpenChange,
}: ProjectDetailSheetProps) {
  const { t } = usePreferences();
  const [activeIndex, setActiveIndex] = useState(0);

  const screenshots =
    project.screenshots && project.screenshots.length > 0
      ? project.screenshots
      : [{ src: project.image, label: project.title }];

  const currentShot = screenshots[activeIndex] ?? screenshots[0];
  const hasMultiple = screenshots.length > 1;

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setActiveIndex(0);
    }
    onOpenChange(nextOpen);
  };

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % screenshots.length);
  };

  return (
    <Sheet open={open} onOpenChange={handleOpenChange}>
      <SheetContent
        side="full"
        className="!fixed !inset-0 !w-screen !max-w-none !h-[100dvh] !max-h-[100dvh] flex flex-col p-0 bg-background border-none overflow-hidden z-50
        [&>button]:bg-text-black/10 [&>button]:hover:bg-text-black/20 [&>button]:border-none [&>button]:rounded-full [&>button]:z-50 [&>button]:top-4 [&>button]:right-4 sm:[&>button]:top-5 sm:[&>button]:right-6 transition-all"
        onWheel={(e) => e.stopPropagation()}
        onTouchMove={(e) => e.stopPropagation()}
      >
        <SheetTitle className="sr-only">{project.title}</SheetTitle>

        <div className="flex-1 min-h-0 w-full h-full overflow-hidden">
          <div className="h-full w-full max-w-7xl mx-auto flex flex-col lg:grid lg:grid-cols-12 overflow-hidden">
            {/* LEFT COLUMN: Project Overview, Links & Stack */}
            <aside className="lg:col-span-5 w-full flex flex-col justify-between p-5 sm:p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-text-black/10 shrink-0">
              <div className="space-y-4 sm:space-y-5 pr-8 lg:pr-0">
                <div className="space-y-1.5">
                  {(project.category || project.meta) && (
                    <p className="text-xs font-medium text-text-black/50">
                      {[project.category, project.meta].filter(Boolean).join(' · ')}
                    </p>
                  )}
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-text-black">
                    {project.title}
                  </h2>
                  {project.role && (
                    <p className="text-sm sm:text-base font-medium text-text-black/80">
                      {project.role}
                    </p>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-text-black/75 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonVariants({
                        className: 'h-9 gap-1.5 rounded-full px-4 text-xs cursor-pointer',
                      })}
                    >
                      {t.visitSite} <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonVariants({
                        variant: 'outline',
                        className: 'h-9 gap-1.5 rounded-full px-4 text-xs cursor-pointer',
                      })}
                    >
                      <SiGithub className="size-3.5" aria-hidden="true" /> {t.github}
                    </a>
                  )}
                  {project.figmaUrl && (
                    <a
                      href={project.figmaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonVariants({
                        variant: 'outline',
                        className: 'h-9 gap-1.5 rounded-full px-4 text-xs cursor-pointer',
                      })}
                    >
                      <SiFigma className="size-3.5" aria-hidden="true" /> Figma
                    </a>
                  )}
                </div>
              </div>

              <div className="pt-5 lg:pt-8 space-y-2">
                <p className="text-xs font-semibold text-text-black/50">
                  {t.technologyStack}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs rounded-full bg-text-black/5 text-text-black/80 select-none"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </aside>

            {/* RIGHT COLUMN: Demo Screenshots & Key Features */}
            <main className="lg:col-span-7 flex-1 min-h-0 overflow-hidden flex flex-col">
              <ScrollArea
                className="flex-1 h-full w-full"
                onWheel={(e) => e.stopPropagation()}
                onTouchMove={(e) => e.stopPropagation()}
              >
                <div className="p-5 sm:p-8 lg:px-8 lg:py-10 space-y-8 max-w-4xl">
                  {/* Demo Screenshots */}
                  <section className="space-y-3.5">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-xs font-semibold text-text-black/50">
                        {t.screenshots}
                      </h3>
                      {hasMultiple && (
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-text-black/60 tabular-nums">
                            {activeIndex + 1} / {screenshots.length}
                          </span>
                          <div className="flex items-center gap-1">
                            <Button
                              type="button"
                              variant="outline"
                              size="icon-xs"
                              className="rounded-full cursor-pointer"
                              aria-label={t.previousScreenshot}
                              onClick={goPrev}
                            >
                              <ChevronLeft className="size-3.5" />
                            </Button>
                            <Button
                              type="button"
                              variant="outline"
                              size="icon-xs"
                              className="rounded-full cursor-pointer"
                              aria-label={t.nextScreenshot}
                              onClick={goNext}
                            >
                              <ChevronRight className="size-3.5" />
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-text-black/10 bg-muted">
                      <Image
                        src={currentShot.src}
                        alt={`${project.title} — ${currentShot.label}`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 60vw"
                        className="object-cover object-top"
                      />
                    </div>

                    {hasMultiple && (
                      <div className="space-y-2.5">
                        <p className="text-xs font-medium text-text-black/75">
                          {currentShot.label}
                        </p>
                        <div className="grid grid-cols-5 gap-2">
                          {screenshots.map((shot, idx) => (
                            <button
                              key={shot.label}
                              type="button"
                              onClick={() => setActiveIndex(idx)}
                              aria-label={shot.label}
                              className={`relative aspect-[16/10] rounded-md overflow-hidden border transition-all cursor-pointer ${
                                idx === activeIndex
                                  ? 'border-text-black ring-2 ring-text-black/20 opacity-100'
                                  : 'border-text-black/15 opacity-60 hover:opacity-90'
                              }`}
                            >
                              <Image
                                src={shot.src}
                                alt={shot.label}
                                fill
                                sizes="140px"
                                className="object-cover object-top"
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </section>

                  {/* Key Features */}
                  {project.features.length > 0 && (
                    <section className="space-y-4">
                      <h3 className="text-xs font-semibold text-text-black/50">
                        {t.keyFeatures}
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {project.features.map((feature) => (
                          <div
                            key={feature.title}
                            className="p-4 rounded-xl border border-text-black/10 bg-card/50 space-y-1.5"
                          >
                            <h4 className="text-sm font-semibold text-text-black">
                              {feature.title}
                            </h4>
                            <p className="text-xs text-text-black/70 leading-relaxed">
                              {feature.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}
                </div>
              </ScrollArea>
            </main>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Github, Pencil, Check, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { PortfolioImage } from './PortfolioImage';

interface ProjectsProps {
  projects: ProjectItem[];
  onChange: (updated: ProjectItem[]) => void;
}

export function Projects({ projects, onChange }: ProjectsProps) {
  const prefersReducedMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [editingLinkId, setEditingLinkId] = useState<string | null>(null);
  const [linkDraft, setLinkDraft] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const startLinkEdit = (project: ProjectItem) => {
    setEditingLinkId(project.id);
    setLinkDraft(project.githubUrl);
  };

  const saveLinkEdit = (projectId: string) => {
    const trimmed = linkDraft.trim() || 'https://github.com/';
    const updated = projects.map((p) =>
      p.id === projectId ? { ...p, githubUrl: trimmed } : p
    );
    onChange(updated);
    if (selectedProject?.id === projectId) {
      setSelectedProject({ ...selectedProject, githubUrl: trimmed });
    }
    setEditingLinkId(null);
  };

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 bg-[#F5EBDD] border-t border-[#392B2B]/10"
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12"
        >
          <p className="text-sm font-medium text-[#702C42] mb-2">
            Selected Work
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#702C42]">
            Projects
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => {
            const isEditingLink = editingLinkId === project.id;
            return (
              <motion.article
                key={project.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.45,
                  ease: [0.16, 1, 0.3, 1],
                  delay: idx * 0.08,
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className="group rounded-2xl bg-white border border-[#392B2B]/10 overflow-hidden flex flex-col justify-between transition-shadow hover:shadow-[0_20px_48px_-24px_rgba(112,44,66,0.28)]"
              >
                <div>
                  {/* Project Illustration */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#E5E5E5]">
                    <PortfolioImage
                      src={project.imageUrl}
                      alt={project.imageAlt}
                      fallbackLabel={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  {/* Card Body */}
                  <div className="p-6 sm:p-7">
                    <p className="text-xs font-medium text-[#702C42] mb-1.5">
                      {project.subtitle}
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-[#392B2B] mb-3">
                      {project.title}
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-[#392B2B]/85 mb-5">
                      {project.description}
                    </p>

                    {/* Clean unboxed technology list */}
                    <div className="pt-4 border-t border-[#392B2B]/10 text-xs text-[#392B2B]/75 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                      {project.technologies.map((tech, tIdx) => (
                        <span key={tech} className="inline-flex items-center gap-2.5">
                          <span>{tech}</span>
                          {tIdx < project.technologies.length - 1 && (
                            <span aria-hidden="true">·</span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-2">
                  {isEditingLink ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="url"
                        value={linkDraft}
                        onChange={(e) => setLinkDraft(e.target.value)}
                        placeholder="https://github.com/username/repo"
                        aria-label={`GitHub repository URL for ${project.title}`}
                        className="flex-1 min-w-0 px-3 py-2 rounded-lg bg-[#F5EBDD]/40 border border-[#392B2B]/20 text-xs text-[#392B2B] focus:outline-none focus:border-[#702C42]"
                      />
                      <button
                        type="button"
                        onClick={() => saveLinkEdit(project.id)}
                        aria-label="Save GitHub link"
                        className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#702C42] text-white hover:bg-[#572032] transition-colors shrink-0 cursor-pointer"
                      >
                        <Check className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingLinkId(null)}
                        aria-label="Cancel editing GitHub link"
                        className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#E5E5E5] text-[#392B2B] hover:bg-[#E5E5E5]/80 transition-colors shrink-0 cursor-pointer"
                      >
                        <X className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#702C42] text-white text-sm font-medium hover:bg-[#572032] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#702C42]"
                      >
                        <span>View Project</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </button>

                      <div className="flex items-center gap-2">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#E5E5E5]/75 hover:bg-[#E5E5E5] text-[#392B2B] text-xs font-medium transition-colors whitespace-nowrap shrink-0"
                        >
                          <Github className="w-4 h-4" aria-hidden="true" />
                          <span>GitHub</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => startLinkEdit(project)}
                          title="Edit GitHub repository URL"
                          aria-label={`Edit GitHub URL for ${project.title}`}
                          className="inline-flex items-center justify-center w-9 h-9 rounded-xl text-[#392B2B]/65 hover:text-[#702C42] hover:bg-[#F5EBDD] transition-colors cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Project Detail Lightbox / Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-[#392B2B]/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#F5EBDD] border border-[#392B2B]/15 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/95 text-[#392B2B] hover:text-[#702C42] flex items-center justify-center shadow-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#702C42]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              <div className="aspect-[16/10] w-full overflow-hidden bg-[#E5E5E5]">
                <PortfolioImage
                  src={selectedProject.imageUrl}
                  alt={selectedProject.imageAlt}
                  fallbackLabel={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8 bg-white">
                <p className="text-xs font-medium text-[#702C42] mb-1.5">
                  {selectedProject.subtitle}
                </p>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl sm:text-3xl font-semibold text-[#392B2B] mb-4"
                >
                  {selectedProject.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#392B2B]/85 mb-6">
                  {selectedProject.detailedOverview}
                </p>

                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-[#702C42] mb-2.5">
                    Key Highlights
                  </h4>
                  <ul className="space-y-2 text-sm text-[#392B2B]/85 list-disc pl-5">
                    {selectedProject.keyHighlights.map((highlight, hIdx) => (
                      <li key={hIdx}>{highlight}</li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-[#392B2B]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="text-xs text-[#392B2B]/75 flex flex-wrap items-center gap-x-2 gap-y-1">
                    {selectedProject.technologies.map((tech, tIdx) => (
                      <span key={tech} className="inline-flex items-center gap-2">
                        <span>{tech}</span>
                        {tIdx < selectedProject.technologies.length - 1 && (
                          <span aria-hidden="true">·</span>
                        )}
                      </span>
                    ))}
                  </div>

                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#702C42] text-white text-sm font-medium hover:bg-[#572032] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Github className="w-4 h-4" aria-hidden="true" />
                    <span>Open Repository</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

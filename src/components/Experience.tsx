import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Briefcase, Pencil, Plus, Check, X, Trash2 } from 'lucide-react';
import { ExperienceItem } from '../data/portfolioData';

interface ExperienceProps {
  items: ExperienceItem[];
  onChange: (updated: ExperienceItem[]) => void;
}

export function Experience({ items, onChange }: ExperienceProps) {
  const prefersReducedMotion = useReducedMotion();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<ExperienceItem | null>(null);
  const [responsibilitiesText, setResponsibilitiesText] = useState('');
  const [skillsText, setSkillsText] = useState('');

  const startEdit = (item: ExperienceItem) => {
    setEditingId(item.id);
    setDraft({ ...item });
    setResponsibilitiesText(item.responsibilities.join('\n'));
    setSkillsText(item.skillsLearned.join(', '));
  };

  const cancelEdit = () => {
    setEditingId(null);
    setDraft(null);
  };

  const saveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft) return;

    const cleanedResponsibilities = responsibilitiesText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
    const cleanedSkills = skillsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const updatedItem: ExperienceItem = {
      ...draft,
      organization: draft.organization.trim() || 'Organization Name',
      role: draft.role.trim() || 'Internship Role',
      duration: draft.duration.trim() || 'Duration',
      responsibilities:
        cleanedResponsibilities.length > 0
          ? cleanedResponsibilities
          : ['Responsibilities to be updated.'],
      skillsLearned:
        cleanedSkills.length > 0 ? cleanedSkills : ['Web Development'],
    };

    onChange(items.map((it) => (it.id === updatedItem.id ? updatedItem : it)));
    setEditingId(null);
    setDraft(null);
  };

  const handleAddNew = () => {
    const newItem: ExperienceItem = {
      id: `exp-${Date.now()}`,
      organization: 'Organization Name',
      role: 'Software Development Intern',
      duration: 'Month Year',
      responsibilities: ['Describe key responsibilities and contributions.'],
      skillsLearned: ['HTML', 'CSS', 'JavaScript'],
    };
    onChange([...items, newItem]);
    startEdit(newItem);
  };

  const handleDelete = (id: string) => {
    if (items.length <= 1) return;
    onChange(items.filter((it) => it.id !== id));
    if (editingId === id) cancelEdit();
  };

  return (
    <section
      id="experience"
      className="py-20 sm:py-24 bg-[#E5E5E5]/55 border-t border-[#392B2B]/10"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-sm font-medium text-[#702C42] mb-2">
              Internship Experience
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#702C42]">
              Experience
            </h2>
          </motion.div>

          <button
            type="button"
            onClick={handleAddNew}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white text-[#702C42] border border-[#702C42]/25 hover:border-[#702C42] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#702C42]"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Add Experience</span>
          </button>
        </div>

        <div className="relative pl-6 sm:pl-8 space-y-8 before:content-[''] before:absolute before:left-[7px] sm:before:left-[9px] before:top-3 before:bottom-3 before:w-[1px] before:bg-[#702C42]/25">
          {items.map((item, idx) => {
            const isEditing = editingId === item.id && draft !== null;
            return (
              <motion.div
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.4,
                  ease: [0.16, 1, 0.3, 1],
                  delay: idx * 0.06,
                }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-6 sm:-left-8 top-6 w-3.5 h-3.5 rotate-45 bg-[#F5EBDD] border-2 border-[#702C42]"
                />

                <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#392B2B]/10">
                  {isEditing ? (
                    <form onSubmit={saveEdit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <label className="block">
                          <span className="block text-xs font-medium text-[#392B2B]/75 mb-1">
                            Organization Name
                          </span>
                          <input
                            type="text"
                            value={draft.organization}
                            onChange={(e) =>
                              setDraft({ ...draft, organization: e.target.value })
                            }
                            className="w-full px-3.5 py-2 rounded-lg bg-[#F5EBDD]/40 border border-[#392B2B]/20 text-sm text-[#392B2B] focus:outline-none focus:border-[#702C42]"
                          />
                        </label>
                        <label className="block">
                          <span className="block text-xs font-medium text-[#392B2B]/75 mb-1">
                            Role
                          </span>
                          <input
                            type="text"
                            value={draft.role}
                            onChange={(e) =>
                              setDraft({ ...draft, role: e.target.value })
                            }
                            className="w-full px-3.5 py-2 rounded-lg bg-[#F5EBDD]/40 border border-[#392B2B]/20 text-sm text-[#392B2B] focus:outline-none focus:border-[#702C42]"
                          />
                        </label>
                        <label className="block">
                          <span className="block text-xs font-medium text-[#392B2B]/75 mb-1">
                            Duration
                          </span>
                          <input
                            type="text"
                            value={draft.duration}
                            onChange={(e) =>
                              setDraft({ ...draft, duration: e.target.value })
                            }
                            className="w-full px-3.5 py-2 rounded-lg bg-[#F5EBDD]/40 border border-[#392B2B]/20 text-sm text-[#392B2B] focus:outline-none focus:border-[#702C42]"
                          />
                        </label>
                      </div>

                      <label className="block">
                        <span className="block text-xs font-medium text-[#392B2B]/75 mb-1">
                          Responsibilities (one per line)
                        </span>
                        <textarea
                          rows={3}
                          value={responsibilitiesText}
                          onChange={(e) => setResponsibilitiesText(e.target.value)}
                          className="w-full px-3.5 py-2 rounded-lg bg-[#F5EBDD]/40 border border-[#392B2B]/20 text-sm text-[#392B2B] focus:outline-none focus:border-[#702C42]"
                        />
                      </label>

                      <label className="block">
                        <span className="block text-xs font-medium text-[#392B2B]/75 mb-1">
                          Skills Learned (comma-separated)
                        </span>
                        <input
                          type="text"
                          value={skillsText}
                          onChange={(e) => setSkillsText(e.target.value)}
                          className="w-full px-3.5 py-2 rounded-lg bg-[#F5EBDD]/40 border border-[#392B2B]/20 text-sm text-[#392B2B] focus:outline-none focus:border-[#702C42]"
                        />
                      </label>

                      <div className="flex items-center justify-end gap-3 pt-2">
                        <button
                          type="button"
                          onClick={cancelEdit}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-[#392B2B] bg-[#E5E5E5] hover:bg-[#E5E5E5]/80 transition-colors cursor-pointer"
                        >
                          <X className="w-4 h-4" aria-hidden="true" />
                          <span>Cancel</span>
                        </button>
                        <button
                          type="submit"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-white bg-[#702C42] hover:bg-[#572032] transition-colors cursor-pointer"
                        >
                          <Check className="w-4 h-4" aria-hidden="true" />
                          <span>Save Entry</span>
                        </button>
                      </div>
                    </form>
                  ) : (
                    <>
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#702C42] mb-1.5">
                            <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{item.organization}</span>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#392B2B]/70">{item.duration}</span>
                          </div>
                          <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#392B2B]">
                            {item.role}
                          </h3>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => startEdit(item)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium text-[#702C42] bg-[#F5EBDD] hover:bg-[#702C42] hover:text-white transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#702C42]"
                          >
                            <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Edit Entry</span>
                          </button>
                          {items.length > 1 && (
                            <button
                              type="button"
                              onClick={() => handleDelete(item.id)}
                              aria-label={`Remove ${item.role}`}
                              className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-[#392B2B]/65 hover:text-[#702C42] hover:bg-[#E5E5E5] transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </div>

                      <ul className="space-y-2 text-sm sm:text-base text-[#392B2B]/85 leading-relaxed mb-5 list-disc pl-5">
                        {item.responsibilities.map((resp, rIdx) => (
                          <li key={rIdx}>{resp}</li>
                        ))}
                      </ul>

                      <div className="pt-4 border-t border-[#392B2B]/10 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#392B2B]/75">
                        <span className="font-semibold text-[#702C42]">
                          Skills Learned:
                        </span>
                        {item.skillsLearned.map((skill, sIdx) => (
                          <span key={sIdx} className="inline-flex items-center gap-3">
                            <span>{skill}</span>
                            {sIdx < item.skillsLearned.length - 1 && (
                              <span aria-hidden="true">·</span>
                            )}
                          </span>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

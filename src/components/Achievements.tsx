import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Award, Briefcase, Pencil, Plus, Check, X, Trash2 } from 'lucide-react';
import { AchievementItem } from '../data/portfolioData';

interface AchievementsProps {
  achievements: AchievementItem[];
  onChange: (updated: AchievementItem[]) => void;
}

export function Achievements({ achievements, onChange }: AchievementsProps) {
  const prefersReducedMotion = useReducedMotion();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<AchievementItem | null>(null);

  const startEdit = (item: AchievementItem) => {
    setEditingId(item.id);
    setDraft({ ...item });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setDraft(null);
  };

  const saveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft) return;
    const saved: AchievementItem = {
      ...draft,
      category: draft.category.trim() || 'Achievement',
      title: draft.title.trim() || 'Achievement Title',
      issuerOrContext: draft.issuerOrContext.trim() || 'Institution',
      yearOrStatus: draft.yearOrStatus.trim() || 'Year',
      description: draft.description.trim() || 'Achievement details.',
    };
    onChange(achievements.map((a) => (a.id === saved.id ? saved : a)));
    setEditingId(null);
    setDraft(null);
  };

  const handleAdd = () => {
    const newAch: AchievementItem = {
      id: `ach-${Date.now()}`,
      category: 'Certification / Award',
      title: 'New Achievement',
      issuerOrContext: 'Organization',
      yearOrStatus: '2026',
      description: 'Describe this certification, award, or milestone.',
    };
    onChange([...achievements, newAch]);
    startEdit(newAch);
  };

  const handleDelete = (id: string) => {
    if (achievements.length <= 1) return;
    onChange(achievements.filter((a) => a.id !== id));
    if (editingId === id) cancelEdit();
  };

  return (
    <section
      id="achievements"
      className="py-20 sm:py-24 bg-[#F5EBDD] border-t border-[#392B2B]/10"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-sm font-medium text-[#702C42] mb-2">
              Milestones &amp; Recognition
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#702C42]">
              Achievements
            </h2>
          </motion.div>

          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white text-[#702C42] border border-[#702C42]/25 hover:border-[#702C42] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Add Achievement</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((item, idx) => {
            const Icon = item.category.toLowerCase().includes('internship')
              ? Briefcase
              : Award;
            const isEditing = editingId === item.id && draft !== null;

            return (
              <motion.article
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.4,
                  ease: [0.16, 1, 0.3, 1],
                  delay: idx * 0.06,
                }}
                whileHover={prefersReducedMotion || isEditing ? undefined : { y: -3 }}
                className="p-6 sm:p-7 rounded-2xl bg-white border border-[#392B2B]/10 flex flex-col justify-between"
              >
                {isEditing ? (
                  <form onSubmit={saveEdit} className="space-y-3">
                    <label className="block">
                      <span className="block text-xs text-[#392B2B]/70 mb-1">
                        Category
                      </span>
                      <input
                        type="text"
                        value={draft.category}
                        onChange={(e) =>
                          setDraft({ ...draft, category: e.target.value })
                        }
                        className="w-full px-3 py-1.5 rounded-lg bg-[#F5EBDD]/40 border border-[#392B2B]/20 text-sm text-[#392B2B] focus:outline-none focus:border-[#702C42]"
                      />
                    </label>
                    <label className="block">
                      <span className="block text-xs text-[#392B2B]/70 mb-1">
                        Title
                      </span>
                      <input
                        type="text"
                        value={draft.title}
                        onChange={(e) =>
                          setDraft({ ...draft, title: e.target.value })
                        }
                        className="w-full px-3 py-1.5 rounded-lg bg-[#F5EBDD]/40 border border-[#392B2B]/20 text-sm text-[#392B2B] focus:outline-none focus:border-[#702C42]"
                      />
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <label className="block">
                        <span className="block text-xs text-[#392B2B]/70 mb-1">
                          Issuer / Institution
                        </span>
                        <input
                          type="text"
                          value={draft.issuerOrContext}
                          onChange={(e) =>
                            setDraft({ ...draft, issuerOrContext: e.target.value })
                          }
                          className="w-full px-3 py-1.5 rounded-lg bg-[#F5EBDD]/40 border border-[#392B2B]/20 text-sm text-[#392B2B] focus:outline-none focus:border-[#702C42]"
                        />
                      </label>
                      <label className="block">
                        <span className="block text-xs text-[#392B2B]/70 mb-1">
                          Year / Score
                        </span>
                        <input
                          type="text"
                          value={draft.yearOrStatus}
                          onChange={(e) =>
                            setDraft({ ...draft, yearOrStatus: e.target.value })
                          }
                          className="w-full px-3 py-1.5 rounded-lg bg-[#F5EBDD]/40 border border-[#392B2B]/20 text-sm text-[#392B2B] focus:outline-none focus:border-[#702C42]"
                        />
                      </label>
                    </div>
                    <label className="block">
                      <span className="block text-xs text-[#392B2B]/70 mb-1">
                        Details
                      </span>
                      <textarea
                        rows={3}
                        value={draft.description}
                        onChange={(e) =>
                          setDraft({ ...draft, description: e.target.value })
                        }
                        className="w-full px-3 py-1.5 rounded-lg bg-[#F5EBDD]/40 border border-[#392B2B]/20 text-sm text-[#392B2B] focus:outline-none focus:border-[#702C42]"
                      />
                    </label>
                    <div className="flex items-center justify-end gap-2 pt-1">
                      <button
                        type="button"
                        onClick={cancelEdit}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#E5E5E5] text-[#392B2B] cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Cancel</span>
                      </button>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#702C42] text-white cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Save</span>
                      </button>
                    </div>
                  </form>
                ) : (
                  <>
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-4">
                        <div className="w-10 h-10 rounded-xl bg-[#F5EBDD] flex items-center justify-center text-[#702C42] shrink-0">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => startEdit(item)}
                            aria-label={`Edit ${item.title}`}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#702C42] hover:bg-[#F5EBDD] transition-colors cursor-pointer"
                          >
                            <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Edit</span>
                          </button>
                          {achievements.length > 1 && (
                            <button
                              type="button"
                              onClick={() => handleDelete(item.id)}
                              aria-label={`Remove ${item.title}`}
                              className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-[#392B2B]/60 hover:text-[#702C42] hover:bg-[#E5E5E5] transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="text-xs font-medium text-[#702C42] mb-1.5">
                        {item.category}
                      </div>

                      <h3 className="font-display text-xl font-semibold text-[#392B2B] mb-2">
                        {item.title}
                      </h3>

                      <p className="text-sm leading-relaxed text-[#392B2B]/80 mb-5">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#392B2B]/10 text-xs text-[#392B2B]/70 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-medium text-[#392B2B]/85">
                        {item.issuerOrContext}
                      </span>
                      <span className="tabular-nums text-[#702C42] font-medium">
                        {item.yearOrStatus}
                      </span>
                    </div>
                  </>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

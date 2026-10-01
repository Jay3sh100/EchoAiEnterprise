// ── DocumentTemplatesPage ────────────────────────────────────────────────────
// Route: /projects/:projectId/documents/templates

import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  ChevronLeft,
  Plus,
  Star,
} from 'lucide-react';

import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Textarea from '../../components/ui/Textarea';
import TemplateCard from '../../components/document/TemplateCard';

import { useAppData } from '../../hooks/useAppData';
import {
  getTemplates,
  toggleTemplateFavorite,
  createTemplate,
  deleteTemplate,
} from '../../api/documents';
import type { Template, DocumentType } from '../../types/documents';

type TemplateCategory = 'All' | 'Business' | 'Technical' | 'Product' | 'Project' | 'QA' | 'Custom';

const CATEGORIES: TemplateCategory[] = ['All', 'Business', 'Technical', 'Product', 'Project', 'QA', 'Custom'];

export default function DocumentTemplatesPage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();

  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters State
  const [activeCategory, setActiveCategory] = useState<TemplateCategory>('All');
  const [favoritesOnly, setFavoritesOnly] = useState(false);

  // Custom Template Creation state
  const [modalOpen, setModalOpen] = useState(false);
  const [tplName, setTplName] = useState('');
  const [tplDesc, setTplDesc] = useState('');
  const [tplType, setTplType] = useState<DocumentType>('Custom Document');
  const [tplContent, setTplContent] = useState('');
  const [saving, setSaving] = useState(false);

  const loadTemplates = async () => {
    setLoading(true);
    try {
      const res = await getTemplates();
      setTemplates(res);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTemplates();
  }, []);

  const handleFavoriteToggle = async (id: string) => {
    await toggleTemplateFavorite(id);
    loadTemplates();
  };

  const handleUseTemplate = (tpl: Template) => {
    // Navigate to new document workspace page with query parameter for outline
    navigate(`/projects/${projectId}/documents/new?templateId=${tpl.id}`);
  };

  const handleDeleteTemplate = async (id: string) => {
    if (confirm('Are you sure you want to delete this custom template?')) {
      await deleteTemplate(id);
      loadTemplates();
    }
  };

  const handleCreateTemplateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tplName.trim()) return;

    setSaving(true);
    try {
      await createTemplate({
        name: tplName.trim(),
        description: tplDesc.trim(),
        documentType: tplType,
        content: tplContent,
        category: 'Custom',
      });
      setModalOpen(false);
      setTplName('');
      setTplDesc('');
      setTplContent('');
      loadTemplates();
    } catch (err) {
      alert('Failed to save template specifications.');
    } finally {
      setSaving(false);
    }
  };

  // Filter templates list
  const filteredTemplates = templates.filter((tpl) => {
    const matchesCategory = activeCategory === 'All' ? true : tpl.category === activeCategory;
    const matchesFavorites = favoritesOnly ? !!tpl.isFavorite : true;
    return matchesCategory && matchesFavorites;
  });

  return (
    <div
      className="min-h-screen flex"
      style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}
    >
      <Sidebar org={MOCK_ORG} />

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <DashboardHeader org={MOCK_ORG} />

        <main className="flex-1 p-6 flex flex-col gap-6 max-w-7xl w-full mx-auto animate-fadeIn">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b pb-4" style={{ borderColor: 'var(--color-border)' }}>
            <div className="flex items-center gap-3">
              <Button
                id="btn-back-to-documents"
                variant="ghost"
                size="sm"
                icon={<ChevronLeft size={14} />}
                onClick={() => navigate(`/projects/${projectId}/documents`)}
              >
                Back to Documents
              </Button>
              <div className="h-6 w-px" style={{ background: 'var(--color-border)' }} />
              <div>
                <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
                  <BookOpen size={20} style={{ color: 'var(--color-accent-teal)' }} />
                  Template Library
                </h2>
                <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                  Standard layouts for product requirements, software design specs, and test criteria.
                </p>
              </div>
            </div>

            <Button
              id="btn-create-template-trigger"
              variant="primary"
              size="md"
              icon={<Plus size={14} />}
              onClick={() => setModalOpen(true)}
            >
              Custom Template
            </Button>
          </div>

          {/* Filters category selection bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className="px-3.5 py-1.5 text-xs font-bold rounded-full border transition-all cursor-pointer whitespace-nowrap"
                  style={{
                    background: activeCategory === cat ? 'var(--color-accent-teal)/10'.replace('/10', '1a') : 'transparent',
                    borderColor: activeCategory === cat ? 'var(--color-accent-teal)' : 'var(--color-border)',
                    color: activeCategory === cat ? 'var(--color-accent-teal)' : 'var(--color-text-muted)',
                  }}
                >
                  {cat} Templates
                </button>
              ))}
            </div>

            {/* Favorite Filter Toggle */}
            <button
              type="button"
              onClick={() => setFavoritesOnly(!favoritesOnly)}
              className="px-3 py-1.5 rounded border text-xs font-bold flex items-center gap-1.5 cursor-pointer hover:bg-[var(--color-bg-card-hover)]"
              style={{
                borderColor: favoritesOnly ? '#F59E0B' : 'var(--color-border)',
                color: favoritesOnly ? '#F59E0B' : 'var(--color-text-muted)',
                background: favoritesOnly ? 'rgba(245, 158, 11, 0.05)' : 'transparent',
              }}
            >
              <Star size={13} fill={favoritesOnly ? '#F59E0B' : 'none'} />
              Favorites Only
            </button>
          </div>

          {/* Templates Cards Grid */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div key={idx} className="h-44 rounded-[var(--radius-lg)] skeleton opacity-65" />
              ))}
            </div>
          ) : filteredTemplates.length === 0 ? (
            <div className="text-center p-16 border rounded-[var(--radius-lg)]" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
              <BookOpen size={40} className="mx-auto mb-3 opacity-30" />
              <p className="font-semibold text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                No templates matched your criteria
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredTemplates.map((tpl) => (
                <TemplateCard
                  key={tpl.id}
                  template={tpl}
                  onUse={handleUseTemplate}
                  onFavoriteToggle={handleFavoriteToggle}
                  onDelete={handleDeleteTemplate}
                />
              ))}
            </div>
          )}

          {/* Custom Template builder modal overlay */}
          {modalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fadeIn">
              <div
                className="w-full max-w-lg rounded-[var(--radius-lg)] border p-6 flex flex-col gap-5"
                style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}
              >
                <div>
                  <h3 className="text-sm font-bold text-[var(--color-text-primary)]">Build Custom Outline Template</h3>
                  <p className="text-[10px] text-[var(--color-text-muted)] mt-0.5">
                    Save customized frameworks or headings structures for re-use.
                  </p>
                </div>

                <form onSubmit={handleCreateTemplateSubmit} className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      id="tpl-name-input"
                      label="Template Name"
                      required
                      placeholder="Corporate Architecture Spec"
                      value={tplName}
                      onChange={(e) => setTplName(e.target.value)}
                    />

                    <Select
                      id="tpl-type-select"
                      label="Target Document Type"
                      options={[
                        { value: 'PRD', label: 'PRD' },
                        { value: 'BRD', label: 'BRD' },
                        { value: 'SRS', label: 'SRS' },
                        { value: 'Technical Design', label: 'Technical Design' },
                        { value: 'User Stories', label: 'User Stories' },
                        { value: 'Custom Document', label: 'Custom Document' },
                      ]}
                      value={tplType}
                      onChange={(e) => setTplType(e.target.value as DocumentType)}
                    />
                  </div>

                  <Input
                    id="tpl-desc-input"
                    label="Description Summary"
                    placeholder="Describe how or when to apply this specification framework outline."
                    value={tplDesc}
                    onChange={(e) => setTplDesc(e.target.value)}
                  />

                  <Textarea
                    id="tpl-content-textarea"
                    label="Template Body Outline Structure"
                    placeholder="# Outline title&#10;&#10;## 1. Mapped Headers&#10;Outline detail paragraphs..."
                    rows={6}
                    value={tplContent}
                    onChange={(e) => setTplContent(e.target.value)}
                  />

                  <div className="flex justify-end gap-3 mt-2 border-t pt-4" style={{ borderColor: 'var(--color-border)' }}>
                    <Button type="button" variant="secondary" size="sm" onClick={() => setModalOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" variant="primary" size="sm" loading={saving} disabled={!tplName.trim()}>
                      Save Template
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}

import React, { useMemo, useState } from 'react';
import { Check, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { CHECKLIST_CATEGORIES } from '../data/checklist';
import type { ChecklistCategoryId, ChecklistItem } from '../types/navora';
import { calculateChecklistProgress } from '../utils/lingua';

interface ChecklistViewProps {
  items: ChecklistItem[];
  onToggleItem: (itemId: string) => void;
  onAddCustomItem: (categoryId: ChecklistCategoryId, title: string, detail: string) => void;
  onDeleteCustomItem: (itemId: string) => void;
  onResetChecklist: () => void;
}

export const ChecklistView: React.FC<ChecklistViewProps> = ({
  items,
  onToggleItem,
  onAddCustomItem,
  onDeleteCustomItem,
  onResetChecklist,
}) => {
  const [newTitle, setNewTitle] = useState('');
  const [newDetail, setNewDetail] = useState('');
  const [newCategory, setNewCategory] = useState<ChecklistCategoryId>('health');
  const [formError, setFormError] = useState<string | null>(null);

  const progress = useMemo(() => calculateChecklistProgress(items), [items]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = newTitle.trim();
    if (!cleanTitle) {
      setFormError('Tuliskan nama barang bawaan atau persiapan terlebih dahulu.');
      return;
    }
    onAddCustomItem(
      newCategory,
      cleanTitle,
      newDetail.trim() || 'Item persiapan kustom traveler.'
    );
    setNewTitle('');
    setNewDetail('');
    setFormError(null);
  };

  return (
    <section aria-labelledby="checklist-heading" className="space-y-6">
      {/* Editorial Header + Readiness Progress Card */}
      <div className="flex flex-col gap-5 border-b border-[#D7DDCE] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#68765A]">
            Smart Travel Checklist · Panduan Tata Cara Traveling
          </p>
          <h1
            id="checklist-heading"
            className="mt-1.5 font-editorial text-3xl font-semibold tracking-tight text-[#263F35] sm:text-4xl text-balance"
          >
            Kesiapan Keberangkatan Anda
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#263F35]/80">
            Centang dokumen wajib, aturan cairan &amp; powerbank kabin, perlengkapan kesehatan, serta alur bandara agar perjalanan berlangsung tenang.
          </p>
        </div>

        <button
          type="button"
          onClick={onResetChecklist}
          className="inline-flex items-center gap-2 rounded-lg border border-[#D7DDCE] bg-[#FAF8F3] px-3.5 py-2 text-xs font-semibold text-[#68765A] hover:text-[#263F35] hover:bg-[#E6EAE0] transition-colors self-start lg:self-auto whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset Centang
        </button>
      </div>

      {/* Departure Readiness Progress Bar (#68765A -> #B49A67) */}
      <div className="rounded-2xl bg-[#263F35] p-6 text-[#F3EFE5]">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="text-xs text-[#D7DDCE]">Persentase Kesiapan Keberangkatan</p>
            <p className="mt-1 text-sm text-[#D7DDCE]/90">
              {progress.percentage === 100
                ? 'Seluruh persiapan selesai — selamat terbang bersama #temanterbangmu!'
                : `${progress.completed} dari ${progress.total} item telah diperiksa.`}
            </p>
          </div>
          <span
            className="font-mono text-3xl font-semibold text-[#B49A67] tabular-nums"
            data-testid="checklist-percentage"
          >
            {progress.percentage}%
          </span>
        </div>

        <div
          className="mt-4 h-3 w-full overflow-hidden rounded-full bg-[#1B2E26]"
          role="progressbar"
          aria-valuenow={progress.percentage}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Persentase kesiapan keberangkatan"
        >
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${progress.percentage}%`,
              background:
                progress.percentage >= 80
                  ? 'linear-gradient(90deg, #68765A 0%, #B49A67 100%)'
                  : '#68765A',
            }}
          />
        </div>
      </div>

      {/* Add Custom Item Form */}
      <form
        onSubmit={handleAdd}
        className="rounded-2xl border border-[#D7DDCE] bg-[#FAF8F3] p-5 space-y-3"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-editorial text-lg font-semibold text-[#263F35]">
            Tambah Barang Bawaan Kustom
          </h2>
          <span className="text-xs text-[#68765A]">Tersimpan otomatis offline</span>
        </div>

        {formError && (
          <p role="alert" className="text-xs font-medium text-red-800">
            {formError}
          </p>
        )}

        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="md:col-span-4">
            <label htmlFor="custom-item-title" className="sr-only">
              Nama barang bawaan kustom
            </label>
            <input
              id="custom-item-title"
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Contoh: Kamera analog & 2 roll film"
              className="w-full rounded-xl border border-[#D7DDCE] bg-[#F3EFE5] px-3.5 py-2.5 text-sm text-[#263F35] placeholder:text-[#68765A]/75 focus:border-[#263F35] focus:outline-none"
            />
          </div>
          <div className="md:col-span-4">
            <label htmlFor="custom-item-detail" className="sr-only">
              Catatan singkat
            </label>
            <input
              id="custom-item-detail"
              type="text"
              value={newDetail}
              onChange={(e) => setNewDetail(e.target.value)}
              placeholder="Catatan singkat (opsional)"
              className="w-full rounded-xl border border-[#D7DDCE] bg-[#F3EFE5] px-3.5 py-2.5 text-sm text-[#263F35] placeholder:text-[#68765A]/75 focus:border-[#263F35] focus:outline-none"
            />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="custom-item-cat" className="sr-only">
              Kategori checklist
            </label>
            <select
              id="custom-item-cat"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value as ChecklistCategoryId)}
              className="w-full rounded-xl border border-[#D7DDCE] bg-[#F3EFE5] px-3 py-2.5 text-sm text-[#263F35] focus:border-[#263F35] focus:outline-none"
            >
              <option value="documents">Dokumen</option>
              <option value="cabin">Bagasi Kabin</option>
              <option value="health">Perlengkapan</option>
              <option value="airport">Bandara</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#263F35] px-4 py-2.5 text-sm font-semibold text-[#F3EFE5] hover:bg-[#1B2E26] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Plus className="h-4 w-4 text-[#B49A67]" aria-hidden="true" />
              Tambah
            </button>
          </div>
        </div>
      </form>

      {/* 4 Structured Categories Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {CHECKLIST_CATEGORIES.map((category) => {
          const catItems = items.filter((item) => item.categoryId === category.id);
          const catProgress = calculateChecklistProgress(catItems);

          return (
            <div
              key={category.id}
              className="rounded-2xl border border-[#D7DDCE] bg-[#FAF8F3] p-5 sm:p-6 flex flex-col"
            >
              <div className="flex items-start justify-between gap-3 border-b border-[#D7DDCE] pb-4">
                <div>
                  <h2 className="font-editorial text-xl font-semibold text-[#263F35]">
                    {category.title}
                  </h2>
                  <p className="mt-0.5 text-xs text-[#68765A]">{category.subtitle}</p>
                </div>
                <span className="font-mono text-xs font-semibold tabular-nums text-[#947B4B] shrink-0">
                  {catProgress.completed}/{catProgress.total}
                </span>
              </div>

              <p className="mt-3 rounded-xl bg-[#E6EAE0]/70 px-3.5 py-2.5 text-xs text-[#263F35]/85">
                <span className="font-semibold text-[#263F35]">Aturan Kunci: </span>
                {category.keyRule}
              </p>

              <ul className="mt-4 divide-y divide-[#D7DDCE]/70 flex-1">
                {catItems.map((item) => (
                  <li key={item.id} className="flex items-start gap-3 py-3 first:pt-1 last:pb-0">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={item.checked}
                      aria-label={`Tandai ${item.title}`}
                      onClick={() => onToggleItem(item.id)}
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors cursor-pointer ${
                        item.checked
                          ? 'border-[#68765A] bg-[#68765A] text-[#F3EFE5]'
                          : 'border-[#68765A]/50 bg-[#F3EFE5] hover:border-[#263F35]'
                      }`}
                    >
                      {item.checked && <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />}
                    </button>

                    <div
                      className="min-w-0 flex-1 cursor-pointer"
                      onClick={() => onToggleItem(item.id)}
                    >
                      <p
                        className={`text-sm font-medium leading-snug ${
                          item.checked ? 'line-through text-[#68765A]' : 'text-[#263F35]'
                        }`}
                      >
                        {item.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#263F35]/70">
                        {item.detail}
                      </p>
                    </div>

                    {item.isCustom && (
                      <button
                        type="button"
                        onClick={() => onDeleteCustomItem(item.id)}
                        aria-label={`Hapus item kustom ${item.title}`}
                        className="rounded-lg p-1.5 text-[#68765A] hover:bg-[#D7DDCE] hover:text-[#263F35] transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
};

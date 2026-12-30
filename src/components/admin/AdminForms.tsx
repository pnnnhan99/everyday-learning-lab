'use client';
import { useState } from 'react';
import { useLocale } from '@/i18n/useDictionary';
import ConfirmAction from '../layout/ConfirmAction';
import { fetcher } from '@/lib/fetcher';

export default function AdminForms() {
  const vi = useLocale() === 'vi';
  const labels: Record<string, string> = vi
    ? {
        id: 'Mã chất',
        name: 'Tên chất',
        description: 'Mô tả',
        element1Id: 'Mã chất thứ nhất',
        element2Id: 'Mã chất thứ hai',
        resultTitle: 'Tiêu đề kết quả',
        observation: 'Hiện tượng',
        explanation: 'Giải thích',
        acid: 'Axit',
        base: 'Bazơ',
        food: 'Thực phẩm',
        chemical: 'Hóa chất',
        informational: 'Thông tin',
        toxic: 'Độc hại',
        reviewed: 'Đã thẩm định',
        'hazard-reviewed': 'Đã thẩm định nguy cơ',
        unreviewed: 'Chưa thẩm định',
      }
    : {
        id: 'Substance ID',
        name: 'Name',
        description: 'Description',
        element1Id: 'First substance ID',
        element2Id: 'Second substance ID',
        resultTitle: 'Result title',
        observation: 'Observation',
        explanation: 'Explanation',
      };
  const [element, setElement] = useState({ id: '', name: '', description: '', type: 'acid' });
  const [reaction, setReaction] = useState({
    element1Id: '',
    element2Id: '',
    resultTitle: '',
    observation: '',
    explanation: '',
    effectType: 'informational',
    reviewStatus: 'unreviewed',
    safetyGuidance: '',
    assumptions: '',
    refTitle: '',
    refPublisher: '',
    refUrl: '',
  });
  const [message, setMessage] = useState<string | null>(null);

  async function submitElement(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    try {
      await fetcher('/api/elements', { method: 'POST', body: JSON.stringify({ ...element, icon: 'flask' }) });
      setMessage(`${vi ? 'Đã tạo chất' : 'Created element'} ${element.id}`);
      setElement({ id: '', name: '', description: '', type: 'acid' });
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Create failed');
    }
  }

  async function submitReaction(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    try {
      const body = {
        element1Id: reaction.element1Id,
        element2Id: reaction.element2Id,
        resultTitle: reaction.resultTitle,
        observation: reaction.observation,
        explanation: reaction.explanation,
        effectType: reaction.effectType,
        reviewStatus: reaction.reviewStatus,
        assumptions: reaction.assumptions
          .split('\n')
          .map((a) => a.trim())
          .filter((a) => a),
        safetyGuidance: reaction.safetyGuidance,
        references: reaction.refTitle
          ? [{ title: reaction.refTitle, publisher: reaction.refPublisher, url: reaction.refUrl }]
          : [],
      };
      await fetcher('/api/reactions', { method: 'POST', body: JSON.stringify(body) });
      setMessage(`${vi ? 'Đã tạo phản ứng' : 'Created reaction'} ${reaction.element1Id}+${reaction.element2Id}`);
      setReaction({
        element1Id: '',
        element2Id: '',
        resultTitle: '',
        observation: '',
        explanation: '',
        effectType: 'informational',
        reviewStatus: 'unreviewed',
        safetyGuidance: '',
        assumptions: '',
        refTitle: '',
        refPublisher: '',
        refUrl: '',
      });
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Create failed');
    }
  }

  async function removeElement() {
    if (!element.id) return;
    try {
      await fetcher(`/api/elements/${element.id}`, { method: 'DELETE' });
      setMessage(`${vi ? 'Đã xóa chất' : 'Deleted element'} ${element.id}`);
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Delete failed');
    }
  }

  return (
    <div className="grid items-start gap-5 lg:grid-cols-2">
      <form onSubmit={submitElement} className="flex flex-col gap-3 rounded-2xl bg-surface border border-line p-5">
        <h2 className="font-bold">{vi ? 'Thêm chất' : 'Create element'}</h2>
        {['id', 'name', 'description'].map((k) => (
          <input
            key={k}
            value={element[k as 'id' | 'name' | 'description']}
            onChange={(e) => setElement({ ...element, [k]: e.target.value })}
            aria-label={labels[k]}
            placeholder={labels[k]}
            required
            className="rounded-lg border border-line px-3 py-2 text-sm"
          />
        ))}
        <select
          aria-label={vi ? 'Loại chất' : 'Substance type'}
          value={element.type}
          onChange={(e) => setElement({ ...element, type: e.target.value })}
          className="rounded-lg border border-line px-3 py-2 text-sm"
        >
          {['acid', 'base', 'food', 'chemical'].map((t) => (
            <option key={t} value={t}>
              {labels[t] ?? t}
            </option>
          ))}
        </select>
        <div className="flex gap-2">
          <button className="rounded-xl bg-blue-600 px-4 py-2 text-sm text-white" type="submit">
            {vi ? 'Tạo' : 'Create'}
          </button>
          <ConfirmAction title={`${vi ? 'Xóa chất' : 'Delete substance'} ${element.id}`} onConfirm={removeElement}>
            <button
              disabled={!element.id}
              className="rounded-xl border px-4 py-2 text-sm disabled:opacity-50"
              type="button"
            >
              {vi ? 'Xóa theo mã' : 'Delete by ID'}
            </button>
          </ConfirmAction>
        </div>
      </form>
      <form
        onSubmit={submitReaction}
        className="flex flex-col gap-3 rounded-2xl bg-surface border border-line p-5"
      >
        <h2 className="font-bold">{vi ? 'Thêm phản ứng' : 'Create reaction'}</h2>
        {['element1Id', 'element2Id', 'resultTitle', 'observation', 'explanation'].map((k) => (
          <input
            key={k}
            value={reaction[k as 'element1Id' | 'element2Id' | 'resultTitle' | 'observation' | 'explanation']}
            onChange={(e) => setReaction({ ...reaction, [k]: e.target.value })}
            aria-label={labels[k]}
            placeholder={labels[k]}
            required
            className="rounded-lg border border-line px-3 py-2 text-sm"
          />
        ))}
        <select
          aria-label={vi ? 'Hiệu ứng' : 'Effect'}
          value={reaction.effectType}
          onChange={(e) => setReaction({ ...reaction, effectType: e.target.value })}
          className="rounded-lg border border-line px-3 py-2 text-sm"
        >
          {['informational', 'toxic'].map((t) => (
            <option key={t} value={t}>
              {labels[t] ?? t}
            </option>
          ))}
        </select>
        <select
          aria-label={vi ? 'Trạng thái thẩm định' : 'Review status'}
          value={reaction.reviewStatus}
          onChange={(e) => setReaction({ ...reaction, reviewStatus: e.target.value })}
          className="rounded-lg border border-line px-3 py-2 text-sm"
        >
          {['reviewed', 'hazard-reviewed', 'unreviewed'].map((t) => (
            <option key={t} value={t}>
              {labels[t] ?? t}
            </option>
          ))}
        </select>
        <textarea
          value={reaction.safetyGuidance}
          onChange={(e) => setReaction({ ...reaction, safetyGuidance: e.target.value })}
          aria-label={vi ? 'Hướng dẫn an toàn' : 'Safety guidance'}
          placeholder={vi ? 'Hướng dẫn an toàn' : 'Safety guidance'}
          required
          className="rounded-lg border border-line px-3 py-2 text-sm"
          rows={3}
        />
        <textarea
          value={reaction.assumptions}
          onChange={(e) => setReaction({ ...reaction, assumptions: e.target.value })}
          aria-label={vi ? 'Giả định (mỗi dòng một ý)' : 'Assumptions (one per line)'}
          placeholder={vi ? 'Giả định (mỗi dòng một ý)' : 'Assumptions (one per line)'}
          required
          className="rounded-lg border border-line px-3 py-2 text-sm"
          rows={3}
        />
        <input
          value={reaction.refTitle}
          onChange={(e) => setReaction({ ...reaction, refTitle: e.target.value })}
          aria-label={vi ? 'Tên tài liệu' : 'Reference title'}
          placeholder={vi ? 'Tên tài liệu' : 'Reference title'}
          required
          className="rounded-lg border border-line px-3 py-2 text-sm"
        />
        <input
          value={reaction.refPublisher}
          onChange={(e) => setReaction({ ...reaction, refPublisher: e.target.value })}
          aria-label={vi ? 'Nhà xuất bản' : 'Reference publisher'}
          placeholder={vi ? 'Nhà xuất bản' : 'Reference publisher'}
          required
          className="rounded-lg border border-line px-3 py-2 text-sm"
        />
        <input
          value={reaction.refUrl}
          onChange={(e) => setReaction({ ...reaction, refUrl: e.target.value })}
          aria-label={vi ? 'Địa chỉ nguồn (https://...)' : 'Reference URL (https://...)'}
          placeholder={vi ? 'Địa chỉ nguồn (https://...)' : 'Reference URL (https://...)'}
          required
          className="rounded-lg border border-line px-3 py-2 text-sm"
        />
        <button className="rounded-xl bg-blue-600 px-4 py-2 text-sm text-white" type="submit">
          {vi ? 'Tạo' : 'Create'}
        </button>
      </form>
      {message && (
        <p role="status" className="rounded-xl border p-3 text-sm lg:col-span-2">
          {message}
        </p>
      )}
    </div>
  );
}

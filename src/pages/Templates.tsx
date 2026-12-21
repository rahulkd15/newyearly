import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ThemeGallery, ThemePreviewModal } from '@/components/templates/ThemeGallery';
import { usePageTitle } from '@/hooks/usePageTitle';

export default function Templates() {
  usePageTitle('Templates');
  const navigate = useNavigate();
  const [preview, setPreview] = useState<string | null>(null);
  const choose = (id: string) => navigate(`/create?theme=${id}`);
  return (
    <div>
      <p className="mb-7 max-w-2xl text-zinc-600">Twenty distinct themes, each with its own typography, frames and motion. Pick one to start a new website - you can switch themes later without losing a single word.</p>
      <ThemeGallery onSelect={choose} onPreview={setPreview} selectLabel="Use this theme" />
      <ThemePreviewModal themeId={preview} onClose={() => setPreview(null)} onSelect={choose} selectLabel="Use this theme" />
    </div>
  );
}

import { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ConfirmDialog, Modal } from '@/components/ui/overlays';
import SharePanel from '@/components/share/SharePanel';
import { useToast } from '@/context/ToastContext';
import { friendlyError } from '@/lib/firebase';
import { deleteProject, duplicateProject, unpublishProject } from '@/lib/projects';
import { buildShareUrl, copyText } from '@/lib/share';
import type { Project } from '@/types';

/** Shared project actions (+ their confirmation dialogs) for dashboard and My Projects. */
export function useProjectActions() {
  const toast = useToast();
  const navigate = useNavigate();
  const loc = useLocation();
  const [toDelete, setToDelete] = useState<Project | null>(null);
  const [toUnpublish, setToUnpublish] = useState<Project | null>(null);
  const [qrFor, setQrFor] = useState<Project | null>(null);

  const actions = useMemo(
    () => ({
      duplicate: async (p: Project) => {
        try {
          const id = await duplicateProject(p);
          toast.success('Project duplicated as a draft');
          navigate(`/editor/${id}`);
        } catch (e) {
          toast.error(friendlyError(e));
        }
      },
      copyLink: async (p: Project) => {
        if (!p.slug) return;
        (await copyText(buildShareUrl(p.slug))) ? toast.success('Link copied to clipboard') : toast.error('Could not copy the link.');
      },
      showQr: (p: Project) => setQrFor(p),
      askDelete: (p: Project) => setToDelete(p),
      askUnpublish: (p: Project) => setToUnpublish(p),
    }),
    [toast, navigate],
  );

  const dialogs = (
    <>
      <ConfirmDialog
        open={!!toDelete}
        title="Delete this project?"
        danger
        confirmLabel="Delete project"
        message={
          <>
            <b className="text-ink">“{toDelete?.projectName}”</b> and all of its content will be permanently deleted.
            {toDelete?.status === 'published' && ' Its public link and QR code will stop working immediately, and anyone who opens the link will see a “this website was deleted” page.'} This can’t be undone.
          </>
        }
        onClose={() => setToDelete(null)}
        onConfirm={async () => {
          if (!toDelete) return;
          try {
            await deleteProject(toDelete);
            toast.success('Project deleted');
            setToDelete(null);
            if (loc.pathname.startsWith('/share/')) navigate('/projects', { replace: true });
          } catch (e) {
            toast.error(friendlyError(e));
          }
        }}
      />
      <ConfirmDialog
        open={!!toUnpublish}
        title="Unpublish this website?"
        confirmLabel="Unpublish"
        message={
          <>
            Anyone opening <b className="text-ink">“{toUnpublish?.projectName}”</b> will immediately see a “currently unavailable” page. Your project stays in your account and you can publish it again with the same link.
          </>
        }
        onClose={() => setToUnpublish(null)}
        onConfirm={async () => {
          if (!toUnpublish) return;
          try {
            await unpublishProject(toUnpublish);
            toast.success('Website unpublished - the link is now disabled');
            setToUnpublish(null);
          } catch (e) {
            toast.error(friendlyError(e));
          }
        }}
      />
      <Modal open={!!qrFor} onClose={() => setQrFor(null)} title={qrFor ? `QR code · ${qrFor.projectName}` : ''} size="md">
        {qrFor?.slug && <SharePanel slug={qrFor.slug} title={qrFor.websiteTitle} recipient={qrFor.recipientName} layout="stack" />}
      </Modal>
    </>
  );

  return { actions, dialogs };
}

export type ProjectActions = ReturnType<typeof useProjectActions>['actions'];

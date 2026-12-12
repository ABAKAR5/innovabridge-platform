type Attachment = {
  id: string;
  originalName: string;
  mimeType: string;
  size: number;
};

function formatSize(size: number) {
  if (size < 1024) return `${size} o`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} Ko`;
  return `${(size / (1024 * 1024)).toFixed(1)} Mo`;
}

export default function AttachmentList({
  projectId,
  attachments,
  emptyLabel = "Aucune pièce jointe.",
}: {
  projectId: string;
  attachments: Attachment[];
  emptyLabel?: string;
}) {
  if (attachments.length === 0) {
    return <p className="mt-2 text-sm text-slate-500">{emptyLabel}</p>;
  }

  return (
    <ul className="mt-3 divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
      {attachments.map((attachment) => {
        const href = `/api/projects/${projectId}/attachments/${attachment.id}`;
        return (
          <li key={attachment.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
            <div className="min-w-0">
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="block truncate text-sm font-semibold text-brand-deep hover:text-brand-turquoise hover:underline"
              >
                {attachment.originalName}
              </a>
              <p className="text-xs text-slate-500">
                {formatSize(attachment.size)} · {attachment.mimeType}
              </p>
            </div>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="shrink-0 rounded-full border border-brand-deep px-3 py-1.5 text-xs font-bold text-brand-deep transition hover:bg-brand-deep hover:text-white"
            >
              Ouvrir
            </a>
          </li>
        );
      })}
    </ul>
  );
}

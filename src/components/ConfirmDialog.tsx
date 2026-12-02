'use client';

import { useEffect, type ReactNode } from 'react';
import { AlertTriangle, X } from 'lucide-react';

interface ConfirmDialogProps {
  open: boolean;
  title?: string;
  message: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

const ConfirmDialog = ({
  open,
  title = 'Confirmar exclusão',
  message,
  confirmLabel = 'Excluir',
  cancelLabel = 'Cancelar',
  loading = false,
  onConfirm,
  onCancel
}: ConfirmDialogProps) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !loading) onCancel();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, loading, onCancel]);

  if (!open) return null;

  return (
    <div className="modal-overlay" role="presentation" onClick={loading ? undefined : onCancel}>
      <div
        className="modal"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirmDialogTitle"
        aria-describedby="confirmDialogMessage"
        onClick={event => event.stopPropagation()}
      >
        <div className="modal-head">
          <span className="modal-icon danger"><AlertTriangle size={20}/></span>
          <h2 id="confirmDialogTitle">{title}</h2>
          <button className="modal-close" type="button" onClick={onCancel} disabled={loading} aria-label="Fechar"><X size={18}/></button>
        </div>
        <p id="confirmDialogMessage" className="modal-message">{message}</p>
        <div className="form-actions modal-actions">
          <button className="soft-button secondary" type="button" onClick={onCancel} disabled={loading}>{cancelLabel}</button>
          <button className="danger-button" type="button" onClick={onConfirm} disabled={loading}>{loading ? 'Excluindo...' : confirmLabel}</button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;

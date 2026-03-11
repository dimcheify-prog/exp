import { memo, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { ModalComponent } from './ModalComponent';

function Modal({
  isOpen,
  onClose,
  children,
}: {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
}) {
  if (!isOpen) return null;

  return createPortal(
    <ModalComponent onClose={onClose}>{children}</ModalComponent>,
    document.body,
  );
}

export default memo(Modal);

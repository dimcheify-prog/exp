import type { ReactNode } from 'react';

export const ModalComponent = ({
  onClose,
  children,
}: {
  onClose: () => void;
  children: ReactNode;
}) => {
  return (
    <div
      style={{
        background: 'rgba(0,0,0,.3)',
        position: 'absolute',
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        width: '100%',
        height: '100vh',
        overflow: 'hidden',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: '300px',
          height: '300px',
          background: '#eee',
          padding: 10,
          borderRadius: 5,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h1>efmerf</h1>
        {children}
      </div>
    </div>
  );
};

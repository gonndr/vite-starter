import { Dialog } from '@base-ui/react/dialog';
import { X } from 'lucide-react';
import { ReactElement, ReactNode } from 'react';
import Button from '../Button/Button';
import styles from './Modal.module.scss';

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  trigger?: ReactElement;
  children?: ReactNode;
};

const Modal = ({ open, onOpenChange, title, trigger, children }: Props) => (
  <Dialog.Root open={open} onOpenChange={onOpenChange}>
    {trigger && <Dialog.Trigger render={trigger} />}
    <Dialog.Portal>
      <Dialog.Backdrop className={styles.backdrop} />
      <Dialog.Popup className={styles.popup}>
        <header className={styles.header}>
          <Dialog.Title className={styles.title}>{title}</Dialog.Title>
          <Dialog.Close
            aria-label="Close"
            render={<Button variant="ghost" size="icon" />}
          >
            <X size={16} aria-hidden />
          </Dialog.Close>
        </header>
        {children}
      </Dialog.Popup>
    </Dialog.Portal>
  </Dialog.Root>
);

export default Modal;

import { useEffect, useRef, useState, type JSX, type PropsWithChildren } from "react";
import ReactDOM from "react-dom";
import styles from "./MyModal.module.css";

interface ModalProps {
  open?: boolean;
}

type ModalComponent = {
  (props: PropsWithChildren<ModalProps>): JSX.Element | null;
  Header: (props: PropsWithChildren<{}>) => JSX.Element;
  Body: (props: PropsWithChildren<{}>) => JSX.Element;
  Footer: (props: PropsWithChildren<{}>) => JSX.Element;
};

const Modal: ModalComponent = ({ open, children }) => {
  const [mounted, setMounted] = useState(!!open);
  const [visible, setVisible] = useState(false);

  const portalRoot = useRef(document.getElementById("modal-root"));
  const rafIdRef = useRef<number | null>(null);
  const timeoutIdRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (open) {
      setMounted(true);
      rafIdRef.current = requestAnimationFrame(() => setVisible(true));
    } else {
      setVisible(false);
      timeoutIdRef.current = setTimeout(() => setMounted(false), 500);
    }

    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      if (timeoutIdRef.current !== null) {
        clearTimeout(timeoutIdRef.current);
        timeoutIdRef.current = null;
      }
    };
  }, [open]);

  if (!mounted || !portalRoot.current) return null;

  return ReactDOM.createPortal(
    <div className={`${styles.myModal} ${visible ? styles.visible : styles.hidden}`}>
      {children}
    </div>,
    portalRoot.current
  );
};

Modal.Header = ({ children }) => (
  <div className={styles.myModalHeader}>{children}</div>
);

Modal.Body = ({ children }) => (
  <div className={styles.myModalBody}>{children}</div>
);

Modal.Footer = ({ children }) => (
  <div className={styles.myModalFooter}>
    <hr />
    {children}
  </div>
);

export default Modal;

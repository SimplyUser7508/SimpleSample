import type { PropsWithChildren, ReactNode } from "react";
import styles from './MainLayout.module.css';

type Props = {
  header: ReactNode;
  footer: ReactNode;
};

const MainLayout = (props: PropsWithChildren<Props>) => {
  const { header, footer, children } = props;
  return (
    <div className={styles.mainLayout}>
      {header}
      <main className={styles.mainContent}>{children}</main>
      {footer}
    </div>
  );
};

export default MainLayout;

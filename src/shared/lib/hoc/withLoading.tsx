import React from 'react';
import styles from './withLoading.module.css';

type WithLoadingProps = {
  isLoading: boolean;
};

function withLoading<T extends object>(
  Component: React.ComponentType<T>
) {
  return (props: T & WithLoadingProps) => {
    const { isLoading, ...restProps } = props;
    if (isLoading) {
        return (
            <div className={styles.loaderContainer}>
                <div className={styles.spinner}></div>
            </div>
        );
    }
    return <Component {...(restProps as T)} />;
  };
}

export default withLoading;

import React, { Component } from 'react';
import styles from './index.module.scss';

type Props = {
    title: string;
    children?: React.ReactNode;
};

const Index = ({ title, children }: Props) => {
    return (
        <div className={styles.container}>
            <div className={styles.title}>{title}</div>
            <div>{children}</div>
        </div>
    );
};
export default Index;

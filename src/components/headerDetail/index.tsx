import React, { Component } from 'react';
import styles from './index.module.scss';

type Props = {
    title: string;
    children?: React.ReactNode;
    containerStyle?: React.CSSProperties;
};

const Index = ({ title, children, containerStyle }: Props) => {
    return (
        <div className={styles.container} style={containerStyle}>
            <div className={styles.title}>{title}</div>
            <div>{children}</div>
        </div>
    );
};
export default Index;

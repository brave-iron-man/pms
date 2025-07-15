import React, { Component } from 'react';
import { CaretRightOutlined } from '@ant-design/icons';
import type { CollapseProps } from 'antd';
import { Collapse } from 'antd';
import styles from './index.module.scss';

interface IProps extends CollapseProps {
    containerStyle?: React.CSSProperties;
}
const Index = ({ containerStyle, bordered = false, expandIconPosition = 'end', ...rest }: IProps) => {
    return (
        <div className={styles.container} style={containerStyle}>
            <Collapse
                className={styles.collapse}
                bordered={bordered}
                expandIconPosition={expandIconPosition}
                expandIcon={({ isActive }) => <CaretRightOutlined rotate={isActive ? 90 : 0} />}
                {...rest}
            />
        </div>
    );
};
export default Index;

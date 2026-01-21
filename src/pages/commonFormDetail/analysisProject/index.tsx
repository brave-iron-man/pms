import React, { useState, Fragment, useEffect } from 'react';
import { CloseOutlined } from '@ant-design/icons';
import { BaseButton } from '@/uiComponents';
import ProposalModal from '../proposalModal';
import styles from './index.module.scss';
import { message } from 'antd';

interface Props {
    webOperateType: number;
    disabled: boolean;
    analyzeTodoType?: number;
    pooled_analysis_codes?: string;
    pooled_analysis_ids: string;
    setPooledAnalysisIds: (value: string) => void;
    onChange?: (value: string) => void;
}
const Index = ({
    webOperateType,
    disabled,
    analyzeTodoType,
    pooled_analysis_codes,
    pooled_analysis_ids,
    setPooledAnalysisIds,
    onChange,
}: Props) => {
    const [open, setOpen] = useState<boolean>(false);
    const [dataSource, setDataSource] = useState<string[]>([]);

    useEffect(() => {
        if (pooled_analysis_codes) {
            const arr = pooled_analysis_codes.split(';');
            setDataSource(arr);
        } else {
            setDataSource([]);
        }
    }, [pooled_analysis_codes]);

    const addProposalChange = (value: string, task_id: string = '') => {
        if (dataSource.includes(value)) {
            message.warning('该开题单号已存在，请重新选择！');
            return;
        }
        const arr = [...dataSource, value];
        setDataSource(arr);
        setPooledAnalysisIds(pooled_analysis_ids + `;${task_id}`);
        onChange?.(arr.join(';'));
    };

    const deleteProposalChange = (index: number) => {
        if (disabled) return;
        const ids = pooled_analysis_ids.split(';');
        ids.splice(index, 1);
        dataSource.splice(index, 1);
        setDataSource([...dataSource]);
        setPooledAnalysisIds(ids.join(';'));
        onChange?.(dataSource.join(';'));
    };
    return (
        <Fragment>
            <BaseButton
                type="cancel"
                icon="icon-proposal1"
                iconType="font"
                onClick={() => setOpen(true)}
                disabled={disabled}
            >
                添加项目
            </BaseButton>
            <div className={styles.content}>
                {dataSource.map((item, index) => (
                    <div className={styles.block} key={item}>
                        <div className={styles.label}>{item}</div>
                        <CloseOutlined
                            className={`${styles.icon} ${disabled ? styles.iconDisabled : ''}`}
                            onClick={() => deleteProposalChange(index)}
                        />
                    </div>
                ))}
            </div>
            <ProposalModal
                webOperateType={webOperateType}
                open={open}
                setOpen={setOpen}
                isMergeAnalysis={true}
                analyzeTodoType={analyzeTodoType}
                onChange={addProposalChange}
            />
        </Fragment>
    );
};
export default Index;

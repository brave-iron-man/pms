import React, { useState, Fragment, useEffect } from 'react';
import { CloseOutlined } from '@ant-design/icons';
import { BaseButton } from '@/uiComponents';
import ProposalModal from './../proposalModal';
import styles from './index.module.scss';

interface Props {
    type: string;
    disabled: boolean;
    pooled_analysis_codes?: string;
    pooled_analysis_ids: string;
    setPooledAnalysisIds: (value: string) => void;
    onChange?: (value: string) => void;
}
const Index = ({
    type,
    disabled,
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
            <ProposalModal isTaskCode={false} type={type} open={open} setOpen={setOpen} onChange={addProposalChange} />
        </Fragment>
    );
};
export default Index;

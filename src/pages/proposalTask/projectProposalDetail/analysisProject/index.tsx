import React, { useState, Fragment, useEffect } from 'react';
import { CloseOutlined } from '@ant-design/icons';
import { BaseButton } from '@/uiComponents';
import ProposalModal from './../proposalModal';
import styles from './index.module.scss';

interface Props {
    disabled: boolean;
    merge_project?: string;
    onChange?: (value: string) => void;
}
const Index = ({ disabled, merge_project, onChange }: Props) => {
    const [open, setOpen] = useState<boolean>(false);
    const [dataSource, setDataSource] = useState<string[]>([]);

    useEffect(() => {
        if (merge_project) {
            const arr = merge_project.split(';');
            setDataSource(arr);
        } else {
            setDataSource([]);
        }
    }, [merge_project]);

    const addProposalChange = (value: string) => {
        const arr = [...dataSource, value];
        setDataSource(arr);
        onChange?.(arr.join(';'));
    };

    const deleteProposalChange = (index: number) => {
        if (disabled) return;
        dataSource.splice(index, 1);
        setDataSource([...dataSource]);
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
            <ProposalModal open={open} setOpen={setOpen} onChange={addProposalChange} />
        </Fragment>
    );
};
export default Index;

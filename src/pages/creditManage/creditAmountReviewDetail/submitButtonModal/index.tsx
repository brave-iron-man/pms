import React, { useState } from 'react';
import { Input, message } from 'antd';
import { BaseModal, BaseButton } from '@/uiComponents';
import request, { apiMap } from '@/server';
import { tabsStore } from '@/stores';

interface IProps {
    list?: () => void;
    removeChange?: () => void;
    type: 'approved' | 'back';
    id: string;
}

const Index: React.FC<IProps> = (props) => {
    const detailKey = tabsStore.activeKey;
    const { removeTabKeys } = tabsStore;
    const { removeChange, list, type, id } = props;
    const [open, setOpen] = useState<boolean>(false);
    const [inputValue, setInputValue] = useState<string>('');
    console.log(tabsStore);

    const handleOk = async () => {
        try {
            const URL_MAP = {
                back: apiMap.creditRetract,
                approved: apiMap.creditApproval,
            };

            const { status, msg } = await request.post(URL_MAP[type], {
                ids: [id],
                datas: {
                    node: type,
                    remark: inputValue,
                },
            });

            if (status.value === 200) {
                list?.();
                // removeChange?.();
                removeTabKeys(detailKey);
                message.success(type === 'approved' ? '审核成功' : '退回成功');
            } else {
                message.error(msg);
            }
        } catch (err) {
            console.log(err);
        } finally {
            setOpen(false);
            setInputValue('');
        }
    };

    return (
        <>
            <BaseButton
                type={type === 'approved' ? 'cancel' : 'danger'}
                iconType="symbol"
                icon={type === 'approved' ? 'icon-statement_review' : 'icon-statement_recall'}
                style={{ marginRight: '10px' }}
                onClick={() => setOpen(true)}
            >
                {type === 'approved' ? '审核通过' : '退回'}
            </BaseButton>
            <BaseModal
                title={type === 'back' ? '退回操作' : '审核操作'}
                titleIcon={type === 'back' ? 'icon-red_statement_recall' : 'icon-blue_statement_review'}
                open={open}
                onOk={handleOk}
                onCancel={() => {
                    setOpen(false);
                    setInputValue('');
                }}
            >
                <span>{type === 'back' ? '确定要把单据退回吗？' : '确定审核通过吗？'}</span>
                <Input.TextArea
                    value={inputValue}
                    placeholder={'请输入备注信息'}
                    onChange={(e) => setInputValue(e.target.value)}
                />
            </BaseModal>
        </>
    );
};

export default Index;

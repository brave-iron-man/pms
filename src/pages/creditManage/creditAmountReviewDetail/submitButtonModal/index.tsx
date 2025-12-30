import React, { useState } from 'react';
import { Input, message } from 'antd';
import { BaseModal, BaseButton } from '@/uiComponents';
import { FormInstance } from 'antd/lib';
import request, { apiMap } from '@/server';
import dayjs from 'dayjs';

interface IProps {
    list?: () => void;
    removeChange?: () => void;
    form: FormInstance;
    type: 'approved' | 'back';
    baseInfo: ObjType;
    node: 'apply' | 'approval';
    selectedSale: ObjType;
    selectedOrder: ObjType;
    credit_type: 0 | 1 | 2;
    id?: string;
    contractId?: string;
}

const Index: React.FC<IProps> = (props) => {
    const { removeChange, list, form, type, baseInfo, node, selectedSale, selectedOrder, credit_type, contractId, id } =
        props;
    const [open, setOpen] = useState<boolean>(false);
    const [inputValue, setInputValue] = useState<string>('');

    const handleOk = async () => {
        try {
            const URL_MAP = {
                back: apiMap.creditRetract,
                approved: apiMap.creditApproval,
            };

            const { status } = await request.post(URL_MAP[type], {
                ids: [id],
                datas: {
                    node: 'approval',
                    remark: inputValue,
                },
            });

            if (status.value === 200) {
                list?.();
                removeChange?.();
                message.success(type === 'approved' ? '审核成功' : '退回成功');
            } else {
                message.error(type === 'approved' ? '审核失败' : '退回失败');
            }
        } catch (err) {
            console.log(err);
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
                onCancel={() => setOpen(false)}
            >
                <span>{type === 'back' ? '确定要把单据退回吗？' : '确定审核通过吗？'}</span>
                <Input
                    value={inputValue}
                    placeholder={'请输入备注信息'}
                    onChange={(e) => setInputValue(e.target.value)}
                />
            </BaseModal>
        </>
    );
};

export default Index;

import React, { useState, Fragment } from 'react';
import { message } from 'antd';
import { BaseButton, BaseModal } from '@/uiComponents';
import request, { apiMap } from '@/server';

interface Props {
    list: () => void;
    selectedRows: ObjType[];
}
const Index = ({ selectedRows, list }: Props) => {
    const [open, setOpen] = useState(false);

    // 取消标签
    const cancelTag = async () => {
        const { status, msg } = await request.post(apiMap.cancelTag, {
            ids: selectedRows.map((item) => item.task_id),
        });
        if (status.value === 200) {
            message.success('取消成功！');
            setOpen(false);
            list();
        } else {
            message.error(msg);
        }
    };
    const tagChange = () => {
        if (!selectedRows.length) {
            message.warning('请选择操作内容！');
            return;
        }
        setOpen(true);
    };
    return (
        <Fragment>
            <BaseButton
                style={{ marginLeft: 10 }}
                type="cancel"
                icon="icon-cancel_print"
                iconType="font"
                onClick={tagChange}
            >
                取消标签
            </BaseButton>
            <BaseModal title="取消标签" open={open} onCancel={() => setOpen(false)} onOk={cancelTag}>
                确定要取消标签吗？
            </BaseModal>
        </Fragment>
    );
};
export default Index;

import React, { Fragment } from 'react';
import { message } from 'antd';
import ButtonRemarkModal from '@/components/buttonRemarkModal';
import request, { apiMap } from '@/server';

const apis: Record<string, string> = {
    check: apiMap.addValueCheck,
    back: apiMap.addValueCheckBack,
};

type Props = {
    activeKey: string;
    selectedRowKeys: React.Key[];
    list: () => void;
};
const Index = ({ activeKey, selectedRowKeys, list }: Props) => {
    // 审核
    const onChange = (type: string) => {
        return async (remark?: string) => {
            const { status, msg } = await request.post(apis[type], {
                remark,
                ids: selectedRowKeys,
            });
            if (status.value === 200) {
                list();
            } else {
                message.error(msg);
            }
        };
    };

    return (
        activeKey === '-1' && (
            <Fragment>
                <ButtonRemarkModal
                    text="审核通过"
                    type="cancel"
                    icon="icon-zengzhishenhe"
                    title="确定要把订单通过审核"
                    titleIcon="icon-c_zengzhishenhe"
                    selectedRowKeys={selectedRowKeys}
                    list={onChange('check')}
                />
                <ButtonRemarkModal
                    text="退回"
                    type="danger"
                    icon="icon-back1-copy"
                    title="确定要把订单退回到上一个页面"
                    titleIcon="icon-c_back-copy"
                    selectedRowKeys={selectedRowKeys}
                    list={onChange('back')}
                />
            </Fragment>
        )
    );
};
export default Index;

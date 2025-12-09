import React, { Fragment } from 'react';
import { message } from 'antd';
import ButtonRemarkModal from '@/components/buttonRemarkModal';
import request, { apiMap } from '@/server';

interface Props {
    ids: React.Key[];
    agreeText?: string;
    rejectText?: string;
    removeChnage?: () => void;
    list?: () => void;
}
const Index = ({ ids, agreeText = '通过', rejectText = '驳回', list, removeChnage }: Props) => {
    // 同意和驳回
    const workflowAudit = async ({ tooltip, ...rest }: ObjType) => {
        const { status, msg } = await request.post(apiMap.workflowAudit, {
            ids,
            ...rest,
        });
        if (status.value === 200) {
            list?.();
            removeChnage?.();
            message.success(tooltip);
        } else {
            message.error(msg);
        }
    };
    return (
        <Fragment>
            <ButtonRemarkModal
                type="cancel"
                text={agreeText}
                title={agreeText + '操作'}
                selectedRowKeys={ids}
                icon="icon-consent"
                list={(remark) => workflowAudit({ node_state: 2, remark, tooltip: agreeText + '成功！' })}
            />
            <ButtonRemarkModal
                type="danger"
                text={rejectText}
                title={rejectText + '操作'}
                selectedRowKeys={ids}
                icon="icon-turn_down"
                list={(remark) => workflowAudit({ node_state: 3, remark, tooltip: rejectText + '成功！' })}
            />
        </Fragment>
    );
};
export default Index;

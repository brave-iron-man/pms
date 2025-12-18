import React, { Fragment } from 'react';
import { message } from 'antd';
import ButtonRemarkModal from '@/components/buttonRemarkModal';
import request, { apiMap } from '@/server';

interface Props {
    ids: React.Key[]; // 业务id
    workflow_id: number; // 流程节点id
    code?: string; // 权限码
    disabled?: boolean; // 是否禁用
    isShowButton?: boolean;
    agreeText?: string;
    rejectText?: string;
    removeChnage?: () => void;
    list?: () => void;
}
const Index = ({
    ids,
    workflow_id,
    code,
    isShowButton,
    agreeText = '通过',
    rejectText = '驳回',
    list,
    removeChnage,
}: Props) => {
    // 同意和驳回
    const workflowAudit = async ({ tip, ...rest }: ObjType) => {
        const { status, msg } = await request.post(apiMap.workflowAudit, {
            ids,
            workflow_id,
            ...rest,
        });
        if (status.value === 200) {
            list?.();
            removeChnage?.();
            message.success(tip);
        } else {
            message.error(msg);
        }
    };
    return (
        isShowButton && (
            <Fragment>
                <ButtonRemarkModal
                    code={code}
                    type="cancel"
                    text={agreeText}
                    title={agreeText + '操作'}
                    selectedRowKeys={ids}
                    icon="icon-consent"
                    list={(remark) => workflowAudit({ node_state: 2, remark, tip: agreeText + '成功！' })}
                />
                <ButtonRemarkModal
                    code={code}
                    type="danger"
                    text={rejectText}
                    title={rejectText + '操作'}
                    selectedRowKeys={ids}
                    icon="icon-turn_down"
                    list={(remark) => workflowAudit({ node_state: 3, remark, tip: rejectText + '成功！' })}
                />
            </Fragment>
        )
    );
};
export default Index;

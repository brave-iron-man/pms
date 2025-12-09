import React, { Fragment, useMemo, useState } from 'react';
import { Dropdown, MenuProps, message } from 'antd';
import { BaseButton } from '@/uiComponents';
import ButtonRemarkModal from '@/components/buttonRemarkModal';
import { buttonData } from '@/pages/contractManagement/contractData/data';
import SendEmail from '@/pages/contractManagement/components/sendEmail';
import WorkflowButton from '@/components/workflowButton';
import request, { apiMap } from '@/server';

interface IProps {
    list: () => void;
    selectedRowKeys: React.Key[];
    selectedRows: ObjType[];
}
const Index = ({ selectedRowKeys, selectedRows, list }: IProps) => {
    const [closeMsg, setCloseMsg] = useState<string>('');
    const [nodeState, setNodeState] = useState<number | undefined>(undefined);
    // 启用、冻结、关闭、归档
    const contractOpenChange = (type: string) => {
        const apis: Record<string, string> = {
            open: apiMap.contractOpen,
            freeze: apiMap.contractFreeze,
            close: apiMap.contractClose,
            file: apiMap.contractFile,
        };

        return async () => {
            const { status, msg } = await request.post(apis[type], {
                id: selectedRowKeys[0],
                node_state: nodeState,
            });
            if (status.value === 200) {
                list();
                setNodeState(undefined);
            } else {
                message.error(msg);
            }
        };
    };

    const closeChange = () => {
        if (!selectedRowKeys.length) {
            message.warning('请选择操作内容！');
            return true;
        } else if (selectedRowKeys.length > 1) {
            message.warning('请选择单条操作内容！');
            return true;
        }
        // 无转款时：合同金额 == 已开题金额 == 已结题金额 == 已开票金额 == 已收款金额
        // 有转款时：合同金额 == 总收款金额 == 已开题金额 == 已结题金额 && 已开票金额 == 已收款金额
        const {
            total_amount, // 合同金额
            total_collected_amount, // 总收款金额
            proposed_amount, // 已开题金额
            completed_amount, // 已结题金额
            invoiced_amount, // 已开票金额
            collected_amount, // 已收款金额
            transfer_in_amount, // 转入金额
            transfer_out_amount, // 转出金额
        } = selectedRows[0];
        // 无转款
        if (transfer_in_amount === 0 && transfer_out_amount === 0) {
            if (
                total_amount === proposed_amount &&
                total_amount === completed_amount &&
                total_amount === invoiced_amount &&
                total_amount === collected_amount
            ) {
                setNodeState(2);
                setCloseMsg('确定要关闭合同吗？');
            } else {
                setNodeState(1);
                setCloseMsg('合同不满足关闭条件，确定要关闭合同吗？');
            }
        } else {
            // 有转款
            if (
                total_amount === total_collected_amount &&
                total_amount === proposed_amount &&
                total_amount === completed_amount &&
                invoiced_amount === collected_amount
            ) {
                setNodeState(2);
                setCloseMsg('确定要关闭合同吗？');
            } else {
                setNodeState(1);
                setCloseMsg('合同不满足关闭条件，确定要关闭合同吗？');
            }
        }
    };

    const customValidator = () => {
        if (!selectedRowKeys.length) {
            message.warning('请选择操作内容！');
            return true;
        } else if (selectedRowKeys.length > 1) {
            message.warning('请选择单条操作内容！');
            return true;
        }
    };
    // 下载合同
    const contractDown = async (down_type: string) => {
        if (selectedRowKeys.length > 100) {
            message.warning('防止下载超时，每次最多只能下载100条数据！');
            return;
        }
        const { data, status, msg } = await request.post(apiMap.contractDown, {
            down_type,
            ids: selectedRowKeys,
        });
        if (status.value === 200) {
            message.success('下载成功！');
            location.href = data.url;
        } else {
            message.error(msg);
        }
    };

    const items: MenuProps['items'] = useMemo(
        () => [
            {
                key: '1',
                label: <span onClick={() => contractDown('docx')}>下载 word</span>,
            },
            {
                key: '2',
                label: <span onClick={() => contractDown('pdf')}>下载 PDF</span>,
            },
        ],
        [selectedRowKeys]
    );

    return (
        <Fragment>
            <WorkflowButton agreeText="通过启用" rejectText="驳回启用" ids={selectedRowKeys} list={list} />
            <WorkflowButton agreeText="通过关闭" rejectText="驳回关闭" ids={selectedRowKeys} list={list} />
            {buttonData.map((item: any, index: number) => (
                <ButtonRemarkModal
                    {...item}
                    key={index}
                    exclusive={true}
                    code={item.code}
                    selectedRowKeys={selectedRowKeys}
                    list={contractOpenChange(item.buttonType)}
                    customValidator={customValidator}
                />
            ))}
            <ButtonRemarkModal
                type="warning"
                text="关闭"
                icon="icon-abort"
                title="关闭操作"
                titleIcon="icon-o_terminate"
                code="pms_business_contract_data_close"
                content={closeMsg}
                list={contractOpenChange('close')}
                customValidator={closeChange}
            />
            <ButtonRemarkModal
                type="cancel"
                text="归档"
                icon="icon-file"
                title="确定要归档合同"
                titleIcon="icon-blue_file"
                code="pms_business_contract_data_archive"
                selectedRowKeys={selectedRowKeys}
                list={contractOpenChange('file')}
                customValidator={customValidator}
            />
            <SendEmail biz_src="contract" selectedRowKeys={selectedRowKeys} code="pms_business_contract_data_email" />
            <Dropdown menu={{ items }}>
                <BaseButton type="cancel" icon="icon-contract" code="pms_business_contract_data_download">
                    下载合同
                </BaseButton>
            </Dropdown>
        </Fragment>
    );
};

export default Index;

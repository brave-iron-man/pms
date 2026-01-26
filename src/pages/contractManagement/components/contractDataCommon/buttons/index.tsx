import React, { Fragment, useMemo, useState } from 'react';
import { Dropdown, MenuProps, message } from 'antd';
import { BaseButton } from '@/uiComponents';
import ButtonRemarkModal from '@/components/buttonRemarkModal';
import SendEmail from '@/pages/contractManagement/components/sendEmail';
import { buttonData } from '../data';
import request, { apiMap } from '@/server';

interface IProps {
    list: () => void;
    selectedRowKeys: React.Key[];
    selectedRows: ObjType[];
}
const Index = ({ selectedRowKeys, selectedRows, list }: IProps) => {
    const [customMsg, setCustomMsg] = useState<string>('');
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
            } else {
                message.error(msg);
            }
            setNodeState(undefined);
        };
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

    const customValidator = () => {
        setCustomMsg('');
        setNodeState(undefined);
        if (!selectedRowKeys.length) {
            message.warning('请选择操作内容！');
            return true;
        } else if (selectedRowKeys.length > 1) {
            message.warning('请选择单条操作内容！');
            return true;
        }
    };

    // 冻结
    const freezeChange = () => {
        if (customValidator()) {
            return true;
        }
        const {
            completed_amount, // 已结题金额
            total_amount, // 合同金额
            invoice_rec_amount, // 开票应收金额
            proposal_rec_amount, // 开题应收金额
            completed_rec_amount, // 结题应收金额
        } = selectedRows[0];
        // 冻结条件: 已结题金额> 0且<合同金额，目开票、开题、结题应收金额均为 0
        if (
            !(
                completed_amount > 0 &&
                completed_amount < total_amount &&
                invoice_rec_amount === 0 &&
                proposal_rec_amount === 0 &&
                completed_rec_amount === 0
            )
        ) {
            message.warning('合同不满足冻结条件!');
            return true;
        }
    };

    // 关闭
    const closeChange = () => {
        if (customValidator()) {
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
                setCustomMsg('确定要关闭合同吗？');
            } else {
                setNodeState(1);
                setCustomMsg('合同不满足关闭条件，确定要关闭合同吗？');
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
                setCustomMsg('确定要关闭合同吗？');
            } else {
                setNodeState(1);
                setCustomMsg('合同不满足关闭条件，确定要关闭合同吗？');
            }
        }
    };

    // 归档
    const fileChange = () => {
        if (customValidator()) {
            return true;
        }
        // 归档条件：关闭状态且合同已返还/无需返还
        const { contract_status, return_status } = selectedRows[0];
        if (!(contract_status?.value === 3 && (return_status === 1 || return_status === 2))) {
            message.warning('合同不满足归档条件！');
            return true;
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
        [selectedRowKeys],
    );

    return (
        <Fragment>
            {/* {buttonData.map((item: any, index: number) => (
                <ButtonRemarkModal
                    {...item}
                    key={index}
                    exclusive={true}
                    code={item.code}
                    selectedRowKeys={selectedRowKeys}
                    list={contractOpenChange(item.buttonType)}
                    customValidator={() => {
                        if (customValidator()) {
                            return true;
                        }
                        setNodeState(
                            item.buttonType === 'open' ? (selectedRows[0].contract_status?.value ? 1 : 2) : undefined
                        );
                    }}
                />
            ))} */}
            <ButtonRemarkModal
                code="pms_business_contract_data_enable"
                icon="icon-enable"
                titleIcon="icon-green_enable"
                text="启用"
                title="确定要启用合同"
                type="success"
                content={customMsg}
                list={contractOpenChange('open')}
                customValidator={() => {
                    if (customValidator()) {
                        return true;
                    }
                    setNodeState(selectedRows[0].contract_status?.value ? 1 : 2);
                }}
            />
            <ButtonRemarkModal
                code="pms_business_contract_data_freeze"
                icon="icon-freeze"
                titleIcon="icon-b_freeze"
                text="冻结"
                title="确定要冻结合同"
                type="danger"
                list={contractOpenChange('freeze')}
                customValidator={freezeChange}
            />
            <ButtonRemarkModal
                type="warning"
                text="关闭"
                icon="icon-abort"
                title="关闭操作"
                titleIcon="icon-o_terminate"
                code="pms_business_contract_data_close"
                content={customMsg}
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
                customValidator={fileChange}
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

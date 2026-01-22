import React, { Fragment, useState } from 'react';
import { message, FormInstance, Modal } from 'antd';
import dayjs from 'dayjs';
import { BaseButton } from '@/uiComponents';
import ProposalEmail from '../proposalEmail';
import OutsourceProposalEmail from '../outsourceProposalEmail';
import { tabsStore } from '@/stores';
import request, { apiMap } from '@/server';
import SubmitModal from '../submitModal';
import { getOutsourceData } from '../outsourceInfo/data';
import { getProposalData } from '../proposalInfo/data';
import { getAnalysisData } from '../analysisInfo/data';
import { getValidatorFields, ValidatorFieldTooltips } from './../sampleList/data';
import { getEmailButton, submitTypeMap } from './../data';

interface Props {
    id: string;
    type: string;
    form: FormInstance;
    disabled: boolean;
    isRedo: boolean;
    sampleData: ObjType;
    storageCodes: string[];
    proposalProjectInfo: ObjType[];
    proposal_type: number;
    web_operate_type?: number;
    proposalAnalysisId: string;
    pooled_analysis_ids: string;
    supportManLabel?: string;
    list?: () => void;
}

const amounts = ['total_proposal_amount', 'actual_proposal_amount', 'actual_total_proposal_amount'];

const Index = ({
    form,
    id,
    type,
    disabled,
    isRedo,
    sampleData,
    storageCodes,
    proposal_type,
    web_operate_type,
    proposalProjectInfo,
    pooled_analysis_ids,
    proposalAnalysisId,
    supportManLabel,
    list,
}: Props) => {
    const { removeTabKeys } = tabsStore;
    const [open, setOpen] = useState(false);
    const [emailOpen, setEmailOpen] = useState(false);

    const getSubmitData = () => {
        const proposalTask: ObjType = { id, proposal_type, web_operate_type };
        const proposalAnalysis: ObjType = { id: proposalAnalysisId };
        const value = form.getFieldsValue();
        const keys = Object.keys(value);
        const outsourceData = getOutsourceData(type);
        const proposalData = getProposalData({ type, proposal_type, isRedo });
        const analysisData = getAnalysisData({ type, proposal_type, isRedo });
        outsourceData.forEach((item: ObjType) => {
            if (item.isSubmit) {
                proposalTask[item.name] = value[item.name];
            }
        });
        proposalData.forEach((item: ObjType) => {
            if (item.isSubmit) {
                proposalTask[item.name] = value[item.name];
                if (item.name === 'support_man_id') {
                    proposalTask.support_man = supportManLabel;
                }
                if (amounts.includes(item.name) && typeof value[item.name] === 'string') {
                    proposalTask[item.name] = Number(value[item.name].replaceAll(',', ''));
                }
            }
        });
        analysisData.forEach((item: ObjType) => {
            if (item.isSubmit) {
                proposalAnalysis[item.name] = value[item.name];
            }
        });

        if (analysisData.length) {
            proposalAnalysis.remark = value.analysis_remark;
            delete proposalAnalysis.analysis_remark;
        }
        if (value.proposal_time) {
            proposalTask.proposal_time = dayjs(value.proposal_time).format('YYYY-MM-DD HH:mm:ss');
        }
        if (value.analysis_start_time) {
            proposalAnalysis.analysis_start_time = dayjs(value.analysis_start_time).format('YYYY-MM-DD HH:mm:ss');
        }
        if (keys.includes('re_product_type')) {
            proposalTask.re_product_type = value.re_product_type;
        }
        if (keys.includes('need_group')) {
            proposalAnalysis.need_group = value.need_group;
        }
        if (keys.includes('is_cloud')) {
            proposalAnalysis.is_cloud = value.is_cloud;
            if (value.is_cloud === 1) {
                proposalAnalysis.cloud_auth = value.cloud_auth;
                proposalAnalysis.cloud_system = value.cloud_system;
            }
        }
        if (keys.includes('pooled_analysis_codes')) {
            proposalAnalysis.pooled_analysis_ids = pooled_analysis_ids;
            proposalAnalysis.pooled_analysis_codes = value.pooled_analysis_codes;
        }
        if (keys.includes('outsource_path')) {
            proposalAnalysis.outsource_path = value.outsource_path;
        }
        if (keys.includes('outsource_auth')) {
            proposalAnalysis.outsource_auth = value.outsource_auth;
        }
        if (keys.includes('outsource_allocation_path')) {
            proposalAnalysis.outsource_allocation_path = value.outsource_allocation_path;
        }

        const projectList: ObjType[] = [];
        proposalProjectInfo.forEach(
            ({
                contract_code,
                project_code,
                proposal_amount,
                increment_amount,
                actual_proposal_amount,
                credit_amount,
            }: ObjType) => {
                projectList.push({
                    contract_code,
                    project_code,
                    proposal_amount,
                    increment_amount,
                    actual_proposal_amount,
                    credit_amount,
                });
            }
        );

        return {
            type: submitTypeMap[type],
            proposalTask,
            proposalAnalysis,
            projectList,
        };
    };
    // 提交
    const submitProposal = async (remark: string) => {
        const { status, msg } = await request.post(apiMap.submitProposal, {
            ...getSubmitData(),
            remark,
        });
        if (status.value === 200) {
            message.success('提交成功！');
            removeTabKeys(type + 'Detail');
            list?.();
        } else {
            message.error(msg);
        }
    };

    // 多订单开题确认
    const multipleProposalConfirm = (setState: (value: boolean) => void) => {
        if (storageCodes.length > 1) {
            Modal.info({
                title: '开题操作',
                content: `即将对 [${storageCodes.join('][')}] 共 ${sampleData.total_size} 个样本开题，请确认!`,
                onOk() {
                    setState(true);
                },
            });
        } else {
            setState(true);
        }
    };

    // 校验
    const submitChange = (setState: (value: boolean) => void) => {
        return () => {
            form.validateFields().then(() => {
                const data = getValidatorFields({ type, proposal_type, isRedo });
                if (!data.length || !sampleData.data.length) {
                    multipleProposalConfirm(setState);
                } else {
                    const arr = sampleData.data.slice(1);
                    const first = sampleData.data[0];
                    for (let i = 0; i < arr.length; i++) {
                        for (let j = 0; j < data.length; j++) {
                            if (first[data[j]] !== arr[i][data[j]]) {
                                message.warning(ValidatorFieldTooltips[data[j]]);
                                return;
                            }
                        }
                    }
                    multipleProposalConfirm(setState);
                }
            });
        };
    };

    return (
        <Fragment>
            <BaseButton
                type="cancel"
                icon="icon-submitc"
                disabled={disabled}
                onClick={submitChange(setOpen)}
                style={{ marginRight: 16 }}
            >
                提交
            </BaseButton>
            {getEmailButton({ type, proposal_type, isRedo }) && (
                <BaseButton type="cancel" icon="icon-mailing" disabled={disabled} onClick={submitChange(setEmailOpen)}>
                    提交并发送
                </BaseButton>
            )}
            {type === 'outsourceProjectProposal' ? (
                <OutsourceProposalEmail
                    id={id}
                    list={list}
                    open={emailOpen}
                    setOpen={setEmailOpen}
                    getSubmitData={getSubmitData}
                />
            ) : (
                (type === 'projectProposal' || type === 'proposalAgency') && (
                    <ProposalEmail
                        id={id}
                        type={type}
                        getSubmitData={getSubmitData}
                        list={list}
                        open={emailOpen}
                        setOpen={setEmailOpen}
                    />
                )
            )}

            <SubmitModal open={open} setOpen={setOpen} list={submitProposal} />
        </Fragment>
    );
};
export default Index;

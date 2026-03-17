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
import TagModal from '@/pages/proposalTask/projectProposal/tagModal';
import CancelTagModal from '@/pages/proposalTask/projectProposal/cancelTagModal';
import { getValidatorFields, validatorFieldTooltips } from '../sampleList/data';

const submitTypeMap: Record<string, number> = {
    0: 0,
    1: 0,
    2: 1,
    3: 4,
    4: 2,
    5: 3,
};

const getAmount = (value: string | number | undefined | null) => {
    return typeof value === 'string' && value ? Number(value.replace(/,/g, '')) : value;
};

const getEmailButton = ({ webOperateType, proposalType, isRedo, outsourceType }: ObjType) => {
    if (webOperateType === 0) {
        return proposalType !== 7;
    } else if (webOperateType === 1 && !isRedo) {
        return proposalType !== 7;
    } else if (webOperateType === 2 && outsourceType === 1) {
        return true;
    }
};

const CustomTooltip = ({ proposal_amount, projectTypeCount }: ObjType) => {
    return (
        <Fragment>
            {proposal_amount === 0 ? (
                <div style={{ color: 'red' }}>
                    *此订单<span style={{ fontSize: 20, fontWeight: 'bold' }}>0</span>元开题，请确认是否有误
                </div>
            ) : undefined}
            {projectTypeCount > 1 ? (
                <div style={{ color: 'red' }}>*样本的建库类型不一致，请确认是否有误</div>
            ) : undefined}
        </Fragment>
    );
};

interface Props {
    id: string;
    form: FormInstance;
    disabled: boolean;
    isRedo: boolean;
    isTag?: boolean;
    ordertaskIds?: string[];
    outsourceType?: number;
    analyzeTodoType?: number;
    isOutsource?: boolean;
    sampleData: ObjType;
    storageCodes: string[];
    proposalProjectInfo: ObjType[];
    proposalType: number;
    webOperateType: number;
    proposalAnalysisId: string;
    pooled_analysis_ids: string;
    supportManLabel?: string;
    productlineCode?: string;
    projectTypeCount: number;
    list?: () => void;
}

const Index = ({
    form,
    id,
    disabled,
    isTag,
    ordertaskIds,
    isRedo,
    outsourceType,
    analyzeTodoType,
    isOutsource,
    sampleData,
    storageCodes,
    proposalType,
    webOperateType,
    proposalProjectInfo,
    pooled_analysis_ids,
    proposalAnalysisId,
    supportManLabel,
    productlineCode,
    projectTypeCount,
    list,
}: Props) => {
    const detailKey = tabsStore.activeKey;
    const { removeTabKeys } = tabsStore;
    const [open, setOpen] = useState(false);
    const [emailOpen, setEmailOpen] = useState(false);

    const getSubmitData = () => {
        const proposalTask: ObjType = { id, proposal_type: proposalType, web_operate_type: webOperateType };
        const proposalAnalysis: ObjType = { id: proposalAnalysisId };
        const {
            project_cycle,
            project_finish_time,
            productline_name,
            approval_cycle,
            proposal_notes,
            groupOrderList,
            storage_codes,
            ...rest
        } = form.getFieldsValue();
        const keys = Object.keys(rest);
        const outsourceData = getOutsourceData({
            webOperateType,
            proposalType,
            outsourceType,
            analyzeTodoType,
            isOutsource,
        });
        const proposalData = getProposalData({
            webOperateType,
            proposalType,
            isRedo,
            outsourceType,
            analyzeTodoType,
            isOutsource,
        });
        const analysisData = getAnalysisData({ webOperateType, proposalType, isRedo, outsourceType });
        outsourceData.forEach((item: ObjType) => {
            if (item.name.endsWith('amount')) {
                proposalTask[item.name] = getAmount(rest[item.name]);
            } else {
                proposalTask[item.name] = rest[item.name];
            }
        });
        proposalData.forEach((item: ObjType) => {
            if (item.name === 'support_man_id') {
                proposalTask.support_man = supportManLabel;
            }
            if (item.name.endsWith('cycle') && rest[item.name]) {
                proposalTask[item.name] = Number(rest[item.name]);
            } else if (item.name.endsWith('amount')) {
                proposalTask[item.name] = getAmount(rest[item.name]);
            } else {
                proposalTask[item.name] = rest[item.name];
            }
        });
        analysisData.forEach((item: ObjType) => {
            if (item.name.endsWith('cycle') && rest[item.name]) {
                proposalAnalysis[item.name] = Number(rest[item.name]);
            } else if (item.name.endsWith('amount')) {
                proposalAnalysis[item.name] = getAmount(rest[item.name]);
            } else {
                proposalAnalysis[item.name] = rest[item.name];
            }
        });

        if (analysisData.length) {
            proposalAnalysis.remark = rest.analysis_remark;
            delete proposalAnalysis.analysis_remark;
        }
        if (rest.proposal_time) {
            proposalTask.proposal_time = dayjs(rest.proposal_time).format('YYYY-MM-DD HH:mm:ss');
        }
        if (rest.analysis_start_time) {
            proposalAnalysis.analysis_start_time = dayjs(rest.analysis_start_time).format('YYYY-MM-DD HH:mm:ss');
        }
        if (keys.includes('re_product_type')) {
            proposalTask.re_product_type = rest.re_product_type;
        }
        if (keys.includes('need_group')) {
            proposalAnalysis.need_group = rest.need_group;
        }
        if (keys.includes('is_cloud')) {
            proposalAnalysis.is_cloud = rest.is_cloud;
            if (rest.is_cloud === 1) {
                proposalAnalysis.cloud_auth = rest.cloud_auth;
                proposalAnalysis.cloud_system = rest.cloud_system;
            }
        }
        if (keys.includes('pooled_analysis_codes')) {
            proposalAnalysis.pooled_analysis_ids = pooled_analysis_ids;
            proposalAnalysis.pooled_analysis_codes = rest.pooled_analysis_codes;
        }
        if (keys.includes('outsource_path')) {
            proposalAnalysis.outsource_path = rest.outsource_path;
        }
        if (keys.includes('outsource_auth')) {
            proposalAnalysis.outsource_auth = rest.outsource_auth;
        }
        if (keys.includes('outsource_allocation_path')) {
            proposalAnalysis.outsource_allocation_path = rest.outsource_allocation_path;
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
                    proposal_amount: getAmount(proposal_amount),
                    increment_amount: getAmount(increment_amount),
                    actual_proposal_amount: getAmount(actual_proposal_amount),
                    credit_amount: getAmount(credit_amount),
                });
            },
        );

        return { type: submitTypeMap[webOperateType], proposalTask, proposalAnalysis, projectList };
    };
    // 提交
    const submitProposal = async (remark: string) => {
        const { status, msg } = await request.post(apiMap.submitProposal, {
            ...getSubmitData(),
            remark,
        });
        if (status.value === 200) {
            removeTabKeys(detailKey);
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
                content: `即将对 [${storageCodes.join('][')}] 共 ${sampleData.total} 个样本开题，请确认!`,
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
                const data = getValidatorFields({ webOperateType, proposalType, isRedo, outsourceType });
                if (!data.length || !sampleData.data.length) {
                    multipleProposalConfirm(setState);
                } else {
                    const arr = sampleData.data.slice(1);
                    const first = sampleData.data[0];
                    for (let i = 0; i < arr.length; i++) {
                        for (let j = 0; j < data.length; j++) {
                            if (first[data[j]] !== arr[i][data[j]]) {
                                message.warning(validatorFieldTooltips[data[j]]);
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
            {isTag && (
                <Fragment>
                    <TagModal
                        style={{ marginRight: 16 }}
                        selectedRows={ordertaskIds!.map((item) => ({ task_id: item }))}
                        list={list!}
                    />
                    <CancelTagModal
                        style={{ marginRight: 16 }}
                        selectedRows={ordertaskIds!.map((item) => ({ task_id: item }))}
                        list={list!}
                    />
                </Fragment>
            )}
            <BaseButton
                type="cancel"
                icon="icon-submitc"
                disabled={disabled}
                onClick={submitChange(setOpen)}
                style={{ marginRight: 16 }}
            >
                提交
            </BaseButton>
            {getEmailButton({ webOperateType, proposalType, isRedo, outsourceType }) && (
                <BaseButton type="cancel" icon="icon-mailing" disabled={disabled} onClick={submitChange(setEmailOpen)}>
                    提交并发送
                </BaseButton>
            )}
            {webOperateType === 2 && outsourceType === 1 ? (
                <OutsourceProposalEmail
                    id={id}
                    list={list}
                    open={emailOpen}
                    setOpen={setEmailOpen}
                    getSubmitData={getSubmitData}
                    content={
                        <CustomTooltip
                            proposal_amount={getAmount(form.getFieldValue('proposal_amount'))}
                            projectTypeCount={projectTypeCount}
                        />
                    }
                />
            ) : (
                (webOperateType === 0 || webOperateType === 1) && (
                    <ProposalEmail
                        id={id}
                        open={emailOpen}
                        setOpen={setEmailOpen}
                        getSubmitData={getSubmitData}
                        proposalType={proposalType}
                        productlineCode={productlineCode}
                        list={list}
                        content={
                            <CustomTooltip
                                proposal_amount={getAmount(form.getFieldValue('proposal_amount'))}
                                projectTypeCount={projectTypeCount}
                            />
                        }
                    />
                )
            )}

            <SubmitModal
                open={open}
                setOpen={setOpen}
                list={submitProposal}
                content={
                    <CustomTooltip
                        proposal_amount={getAmount(form.getFieldValue('proposal_amount'))}
                        projectTypeCount={projectTypeCount}
                    />
                }
            />
        </Fragment>
    );
};
export default Index;

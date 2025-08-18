import React, { Fragment, useState } from 'react';
import { message, FormInstance } from 'antd';
import { BaseButton } from '@/uiComponents';
import Email from '../email';
import { tabsStore } from '@/stores';
import request, { apiMap } from '@/server';
import SubmitModal from '../submitModal';
import { getProposalData } from '../proposalInfo/data';
import { getAnalysisData } from '../analysisInfo/data';

const emailTypeList = ['projectProposal', 'outsourceProjectProposal'];
const getEmailButton = ({ type, proposal_type }: ObjType) => {
    if (type === 'projectProposal' && proposal_type !== 7) {
        return;
    } else if (type === 'outsourceProjectProposal') {
        return true;
    }
};

interface Props {
    id: string;
    type: string;
    form: FormInstance;
    disabled: boolean;
    proposalProjectInfo: ObjType[];
    proposal_type: number;
    pooled_analysis_ids: string;
    list?: () => void;
}

const Index = ({ form, id, type, disabled, proposalProjectInfo, proposal_type, pooled_analysis_ids, list }: Props) => {
    const { removeTabKeys } = tabsStore;
    const [open, setOpen] = useState(false);

    // 提交
    const submitProposal = async (remark: string) => {
        const obj: ObjType = {};
        const proposalTask: ObjType = { id, proposal_type };
        const proposalAnalysis: ObjType = {};
        const value = form.getFieldsValue();
        if (type === 'projectProposal' || type === 'proposalAgency' || type === 'outsourceProjectProposal') {
            const proposalData = getProposalData({ type, proposal_type });
            const analysisData = getAnalysisData({ type, proposal_type });
            proposalData.forEach((item: ObjType) => {
                if (item.isSubmit) {
                    proposalTask[item.name] = value[item.name];
                }
            });
            analysisData.forEach((item: ObjType) => {
                if (item.isSubmit) {
                    proposalAnalysis[item.name] = value[item.name];
                }
            });
            if (proposal_type !== 7) {
                proposalAnalysis.remark = value.analysis_remark;
            }
            if (type === 'proposalAgency' && proposal_type !== 7) {
                proposalTask.re_product_type = value.re_product_type;
            }
            if (type !== 'proposalAgency' && proposalAnalysis.is_cloud === 1) {
                proposalAnalysis.cloud_auth = value.cloud_auth;
                proposalAnalysis.cloud_system = value.cloud_system;
            }
            if (type === 'outsourceProjectProposal') {
                proposalTask.outsource_amount = value.outsource_amount;
                proposalTask.outsource_contract_code = value.outsource_contract_code;
            }
            if (type === 'projectProposal' || type === 'outsourceProjectProposal') {
                proposalAnalysis.pooled_analysis_ids = pooled_analysis_ids;
                proposalAnalysis.pooled_analysis_codes = value.pooled_analysis_codes;
            }

            if (
                type === 'projectProposal' ||
                type === 'outsourceProjectProposal' ||
                (type === 'proposalAgency' && proposal_type === 7)
            ) {
                const projectList: ObjType[] = [];
                proposalProjectInfo.forEach(
                    ({ contract_code, project_code, project_price, proposal_amount, increment_amount }: ObjType) => {
                        projectList.push({
                            contract_code,
                            project_code,
                            project_price,
                            proposal_amount,
                            increment_amount,
                        });
                    }
                );
                obj.projectList = projectList;
            }
        } else if (type === 'outsourceDataReturn') {
            proposalAnalysis.outsource_path = value.outsource_path;
            proposalAnalysis.outsource_auth = value.outsource_auth;
        } else if (type === 'outsourceDataReview') {
            proposalAnalysis.outsource_allocation_path = value.outsource_allocation_path;
        }

        const { status, msg } = await request.post(apiMap.submitProposal, {
            proposalTask,
            proposalAnalysis,
            remark,
            ...obj,
        });
        if (status.value === 200) {
            removeTabKeys(type + 'Detail');
            list?.();
        } else {
            message.error(msg);
        }
    };

    const submitChange = () => {
        form.validateFields().then(() => {
            setOpen(true);
        });
    };

    return (
        <Fragment>
            <BaseButton
                type="cancel"
                icon="icon-submitc"
                disabled={disabled}
                onClick={submitChange}
                style={{ marginRight: 16 }}
            >
                提交
            </BaseButton>
            {getEmailButton({ type, proposal_type }) && (
                <Email
                    type="cancel"
                    text="提交并发送"
                    icon="icon-submitc"
                    disabled={disabled}
                    buttonStyle={{ marginRight: 0 }}
                    biz_src=""
                    selectedRowKeys={[]}
                />
            )}
            <SubmitModal open={open} setOpen={setOpen} list={submitProposal} />
        </Fragment>
    );
};
export default Index;

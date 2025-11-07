import React, { useState, Fragment } from 'react';
import { message, FormInstance } from 'antd';
import dayjs from 'dayjs';
import { BaseButton } from '@/uiComponents';
import SubmitModal from '../submitModal';
import request, { apiMap } from '@/server';
import { tabsStore } from '@/stores';
import { proposalData } from '../data';

interface IProps {
    id: string;
    supportManLabel: string;
    form: FormInstance;
    proposalProjectInfo: ObjType[];
    list?: () => void;
}
const amounts = ['total_proposal_amount', 'actual_proposal_amount', 'actual_total_proposal_amount'];
const Index = ({ id, proposalProjectInfo, supportManLabel, form, list }: IProps) => {
    const { removeTabKeys } = tabsStore;
    const [open, setOpen] = useState(false);
    const getSubmitData = () => {
        const projectList: ObjType[] = [];
        const proposalTask: ObjType = { id, proposal_type: 9, web_operate_type: 6 };
        const data = form.getFieldsValue();

        proposalData.forEach((item: ObjType) => {
            if (item.isSubmit) {
                proposalTask[item.name] = data[item.name];
                if (item.name === 'support_man_id') {
                    proposalTask.support_man = supportManLabel;
                } else if (item.name === 'proposal_time') {
                    proposalTask[item.name] = dayjs(data[item.name]).format('YYYY-MM-DD HH:mm:ss');
                }
                if (amounts.includes(item.name) && typeof data[item.name] === 'string') {
                    proposalTask[item.name] = Number(data[item.name].replaceAll(',', ''));
                }
            }
        });

        proposalProjectInfo.forEach(
            ({ contract_code, project_code, proposal_amount, increment_amount, actual_proposal_amount }: ObjType) => {
                projectList.push({
                    contract_code,
                    project_code,
                    proposal_amount,
                    increment_amount,
                    actual_proposal_amount,
                });
            }
        );

        return { type: 5, proposalTask, projectList };
    };
    // 提交
    const submitProposal = async (remark: string) => {
        const { status, msg } = await request.post(apiMap.submitProposal, {
            ...getSubmitData,
            remark,
        });
        if (status.value === 200) {
            removeTabKeys('sampleOperateSettlementDetail');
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
            <BaseButton type="cancel" icon="icon-present" onClick={submitChange}>
                提交
            </BaseButton>
            <SubmitModal open={open} setOpen={setOpen} list={submitProposal} />
        </Fragment>
    );
};
export default Index;

import React, { Fragment, useState, useEffect } from 'react';
import { Row, Col, Form, Input, InputNumber, Select, DatePicker, FormInstance, SelectProps, message } from 'antd';
import dayjs, { Dayjs } from 'dayjs';
import Big from 'big.js';
import { BaseIcon } from '@/uiComponents';
import UserAllListByDeptNo from '@/components/userAllListByDeptNo';
import ProposalModal from '../proposalModal';
import { numRe, negativeDecimalNumRe } from '@/utils/regular';
import { getExtraDisabled } from './../data';
import { getProposalData, getReProductType } from './data';
import request, { apiMap } from '@/server';
import { getNumThousandth, getAmountThousandth } from '@/utils/tools';

const typeMap: Record<string, React.FC> = {
    input: Input,
    number: InputNumber,
    select: Select,
    search: Input.Search,
    textarea: Input.TextArea,
    time: DatePicker,
    userAllListByDeptNo: UserAllListByDeptNo,
};

const outsourceProposalTypes = [11, 12, 13];

interface Props {
    type: string;
    form: FormInstance;
    proposal_type: number;
    disabled: boolean;
    isRedo: boolean;
    analyzeTodoType: number;
    openProposalCreditAmt: number;
    isOrderOutsource: boolean;
    proposalProjectInfo: ObjType[];
    setSupportManLabel: (value: string) => void;
}

const Index = ({
    type,
    proposal_type,
    disabled,
    isRedo,
    form,
    analyzeTodoType,
    isOrderOutsource,
    proposalProjectInfo,
    openProposalCreditAmt,
    setSupportManLabel,
}: Props) => {
    const [open, setOpen] = useState<boolean>(false);
    const [taskType, setTaskType] = useState<SelectProps['options']>([]);
    const [taskLevel, setTaskLevel] = useState<SelectProps['options']>([]);
    const [chargeType, setChargeType] = useState<SelectProps['options']>([]);
    const [nodeFlow, setNodeFlow] = useState<SelectProps['options']>([]);

    useEffect(() => {
        if (
            ((type === 'projectProposal' || type === 'proposalAgency') && proposal_type === 7) ||
            type === 'terminateOrderSettle'
        ) {
            getDictList('proposal_charge_type', setChargeType);
        }
        if (
            type === 'projectProposal' ||
            type === 'proposalAgency' ||
            (type === 'analyzeTodoList' && analyzeTodoType !== 2) ||
            (type === 'terminateOrderSettle' && !isOrderOutsource) ||
            (type === 'terminateProposalSettle' && !outsourceProposalTypes.includes(proposal_type))
        ) {
            getDictList('proposal_task_type', setTaskType);
        } else if (
            type === 'outsourceProjectProposal' ||
            type === 'outsourceDataReturn' ||
            type === 'outsourceDataReview' ||
            (type === 'analyzeTodoList' && analyzeTodoType === 2) ||
            (type === 'terminateOrderSettle' && isOrderOutsource) ||
            (type === 'terminateProposalSettle' && outsourceProposalTypes.includes(proposal_type))
        ) {
            getDictList('proposal_outsource_task_type', setTaskType);
        }
        // 节点流向
        if (![7, 8, 11, 12, 13].includes(proposal_type)) {
            nodeFlowList();
        }
        getDictList('proposal_task_level', setTaskLevel);
    }, [type, analyzeTodoType, isOrderOutsource, proposal_type]);

    // 基础数据
    const getDictList = async (value: string, setData: (value: SelectProps['options']) => void) => {
        const { data, msg, status } = await request.post(apiMap.getDictList + `?random=${Math.random()}`, {
            datas: {
                type: value,
            },
        });
        if (status.value === 200) {
            const arr: ObjType[] = [];
            data.s_dict.forEach((item: ObjType) => {
                arr.push({
                    label: item.label,
                    value: item.label,
                });
            });
            setData(arr);
        } else {
            message.error(msg);
        }
    };

    // 节点流向
    const nodeFlowList = async () => {
        const { data, status, msg } = await request.post(apiMap.nodeFlowList);
        const arr: ObjType[] = [];
        if (status.value === 200) {
            for (let k in data) {
                arr.push({
                    label: data[k],
                    value: Number(k),
                });
            }
        } else {
            message.error(msg);
        }
        console.log(arr);
        setNodeFlow(arr);
    };

    // 项目开题-开题单号
    // 委外项目开题-开题单号
    // 分析待办-自产复制-开题单号
    const addProposalChange = (value: string, setState?: (value: boolean) => void) => {
        if (setState) {
            setState(true);
        } else {
            form.setFieldValue('task_code', value);
        }
    };

    // 项目开题：高通量、蛋白代谢、基因工程、仅测序-开题时间事件；
    // 开题待办-重生产-高通量、蛋白代谢、基因工程-开题时间事件；
    // 开题待办-新建-高通量、蛋白代谢、基因工程、仅测序-开题时间事件；
    // 分析待办-自产复制-高通量、蛋白代谢、基因工程、仅测序-开题时间事件；
    // 委外项目开题-开题时间事件；
    const taskTimeChange = (value: Dayjs) => {
        const obj: ObjType = {};
        const now = dayjs(value);
        const taskCycle = form.getFieldValue('task_cycle');
        const analysisCycle = form.getFieldValue('analysis_cycle');
        const proposalTime = form.getFieldValue('proposal_time');
        const isTaskCycle = numRe.test(taskCycle);
        const isAnalysisCycle = numRe.test(analysisCycle);

        // 测序截止时间
        if (isTaskCycle && proposalTime) {
            const daysLater = now.add(Number(taskCycle), 'day').format('YYYY-MM-DD HH:mm:ss');
            obj.proposal_finish_time = daysLater;
        }

        // 分析截止时间和审核截止时间
        if (isTaskCycle && isAnalysisCycle) {
            const daysLater = now.add(Number(taskCycle) + Number(analysisCycle), 'day').format('YYYY-MM-DD HH:mm:ss');
            obj.analysis_deadline = daysLater;
            obj.audit_deadline = daysLater;
        }
        form.setFieldsValue({
            ...form.getFieldsValue(),
            ...obj,
            proposal_time: value,
        });
    };

    // 项目开题-高通量、蛋白代谢、基因工程、仅测序-测序周期事件；
    // 开题待办-重生产-高通量、蛋白代谢、基因工程-测序周期事件
    // 开题待办-新建-高通量、蛋白代谢、基因工程、仅测序-测序周期事件；
    // 分析待办-自产复制-高通量、蛋白代谢、基因工程、仅测序-测序周期事件；
    // 委外项目开题-测序周期事件
    const taskCycleChange = (value: string) => {
        if (numRe.test(value)) {
            const taskTime = form.getFieldValue('proposal_time');
            const now = dayjs(taskTime);
            const daysLater = now.add(Number(value), 'day').format('YYYY-MM-DD HH:mm:ss');
            if (taskTime) {
                form.setFieldsValue({
                    ...form.getFieldsValue(),
                    proposal_finish_time: daysLater,
                });
            }
            cycleChange(value);
        } else {
            form.setFieldsValue({
                ...form.getFieldsValue(),
                proposal_finish_time: '',
            });
            cycleChange('');
        }
    };

    // 项目开题-高通量、蛋白代谢、基因工程、仅测序-分析周期、审核周期和项目整体周期；
    // 开题待办-重生产-高通量、蛋白代谢、基因工程-分析周期、审核周期和项目整体周期
    // 开题待办-新建-高通量、蛋白代谢、基因工程、仅测序-分析周期、审核周期和项目整体周期；
    // 分析待办-自产复制-高通量、蛋白代谢、基因工程、仅测序-分析周期、审核周期和项目整体周期；
    // 委外项目开题-分析周期、审核周期和项目整体周期
    const cycleChange = (value: string) => {
        let obj = {
            project_cycle: '',
            analysis_finish_time: '',
            analysis_check_finish_time: '',
        };
        const analysisSycle = form.getFieldValue('analysis_cycle');
        if (value && numRe.test(analysisSycle)) {
            const projectCycle = Number(value) + Number(analysisSycle);
            const taskTime = form.getFieldValue('proposal_time');
            const now = dayjs(taskTime);
            const daysLater = now.add(projectCycle, 'day').format('YYYY-MM-DD HH:mm:ss');
            obj = {
                project_cycle: projectCycle.toString(),
                analysis_finish_time: daysLater,
                analysis_check_finish_time: daysLater,
            };
        }
        form.setFieldsValue({
            ...form.getFieldsValue(),
            ...obj,
        });
    };

    // 项目开题-仅收费、开题待办重结算-开题时间
    const onlyChargedChange = (value: Dayjs) => {
        const now = dayjs(value);
        form.setFieldsValue({
            ...form.getFieldsValue(),
            proposal_time: value,
            proposal_finish_time: now.format('YYYY-MM-DD HH:mm:ss'),
        });
    };

    // 项目开题、开题待办-仅收费、重结算-开题时间
    const onlyChargeTaskTime = (name: string, obj: ObjType) => {
        if (name === 'proposal_time') {
            obj.onChange = onlyChargedChange;
        }
    };

    // 项目开题、开题待办、委外数据返回、分析待办-自产复制-开题时间和测序周期
    const taskTimeTaskCycle = (name: string, obj: ObjType) => {
        if (name === 'proposal_time') {
            obj.onChange = taskTimeChange;
        } else if (name === 'task_cycle') {
            obj.onChange = (e: any) => taskCycleChange(e.target.value);
        }
    };

    // 终止订单结算-开题时间
    const terminateOrderProposalTimeChange = (value: Dayjs) => {
        form.setFieldsValue({
            ...form.getFieldsValue(),
            proposal_time: value,
            proposal_finish_time: dayjs(value).format('YYYY-MM-DD HH:mm:ss'),
        });
    };

    // 开题金额
    const proposalAmountChange = (e: any) => {
        const value = e.target.value.replaceAll(',', '');
        const proposalAmount: number[] = [];
        const incrementAmount: number[] = [];
        // 子项目的可开题金额
        const open_proposal_amt = Number(form.getFieldValue('open_proposal_amt') ?? 0);
        const proposal_amount = negativeDecimalNumRe.test(value) ? value : 0;
        const increment_amount = form.getFieldValue('increment_amount') || 0;
        proposalProjectInfo.forEach((item) => {
            proposalAmount.push(item.proposal_amount || 0);
            incrementAmount.push(item.increment_amount || 0);
        });
        proposalAmount.push(proposal_amount);
        incrementAmount.push(increment_amount);
        const total_proposal_amount = proposalAmount.reduce((pre, cur) => pre.plus(cur), new Big('0')).toString();
        const actual_proposal_amount = new Big(`${proposal_amount}`).plus(`${increment_amount}`).toString();
        const actual_total_proposal_amount = [...proposalAmount, ...incrementAmount]
            .reduce((pre, cur) => pre.plus(cur), new Big('0'))
            .toString();
        const diffValue = new Big(`${proposal_amount}`).minus(`${open_proposal_amt}`).toString();
        const credit_amount =
            open_proposal_amt < proposal_amount && proposal_amount > 0
                ? diffValue > openProposalCreditAmt
                    ? openProposalCreditAmt
                    : diffValue
                : 0;

        form.setFieldsValue({
            ...form.getFieldsValue(),
            credit_amount: getAmountThousandth({ value: credit_amount }),
            total_proposal_amount: getAmountThousandth({ value: total_proposal_amount }),
            actual_proposal_amount: getAmountThousandth({ value: actual_proposal_amount }),
            actual_total_proposal_amount: getAmountThousandth({ value: actual_total_proposal_amount }),
        });
    };

    // 增值金额
    const incrementAmountChange = (e: any) => {
        const amountArr = [];
        const value = e.target.value.replaceAll(',', '');
        const increment_amount = negativeDecimalNumRe.test(value) ? 0 : value;
        const proposal_amount = form.getFieldValue('proposal_amount') || 0;
        proposalProjectInfo.forEach((item) => {
            amountArr.push(item.proposal_amount || 0, item.increment_amount || 0);
        });
        amountArr.push(increment_amount, proposal_amount);
        const actual_proposal_amount = new Big(`${increment_amount}`).plus(`${proposal_amount}`).toString();
        const actual_total_proposal_amount = amountArr.reduce((pre, cur) => pre.plus(cur), new Big('0')).toString();
        form.setFieldsValue({
            ...form.getFieldsValue(),
            actual_proposal_amount: getAmountThousandth({ value: actual_proposal_amount }),
            actual_total_proposal_amount: getAmountThousandth({ value: actual_total_proposal_amount }),
        });
    };

    return (
        <Fragment>
            {type === 'proposalAgency' && proposal_type !== 7 && isRedo && (
                <Row>
                    <Col span={6}>
                        <Form.Item
                            label="重生产类型"
                            name="re_product_type"
                            rules={[{ required: true, message: '请选择重生产类型' }]}
                        >
                            <Select
                                placeholder="请输入任务名称"
                                disabled={disabled}
                                options={getReProductType(proposal_type)}
                            />
                        </Form.Item>
                    </Col>
                </Row>
            )}
            <Row>
                {getProposalData({ type, proposal_type, isRedo, analyzeTodoType, isOrderOutsource }).map(
                    (item: ObjType) => {
                        const { component, props, span, isSubmit, ...rest } = item;
                        const { enterButton } = props;
                        const Com = typeMap[component];
                        const obj: ObjType = {};
                        const customDisabled = getExtraDisabled(type) || disabled || props.disabled;
                        if (rest.name === 'task_code') {
                            if (enterButton) {
                                obj.enterButton = (
                                    <Fragment>
                                        <BaseIcon icon="icon-replace" type="font" />
                                        {enterButton}
                                    </Fragment>
                                );
                                obj.onSearch = (value: string) => addProposalChange(value, setOpen);
                            }
                        } else if (rest.name === 'task_type') {
                            obj.options = taskType;
                        } else if (rest.name === 'task_level') {
                            obj.options = taskLevel;
                        } else if (rest.name === 'charge_type') {
                            obj.options = chargeType;
                        } else if (rest.name === 'proposal_amount') {
                            obj.onBlur = proposalAmountChange;
                        } else if (rest.name === 'increment_amount') {
                            obj.onBlur = incrementAmountChange;
                        } else if (rest.name === 'support_man_id') {
                            obj.setUserName = setSupportManLabel;
                        }
                        // else if (rest.name === 'node_flow') {
                        //     obj.options = nodeFlow;
                        //     obj.optionFilterProp = 'label';
                        // }

                        if (type === 'projectProposal' || type === 'proposalAgency') {
                            // 项目开题和开题待办
                            if (proposal_type === 7) {
                                onlyChargeTaskTime(rest.name, obj);
                            } else {
                                taskTimeTaskCycle(rest.name, obj);
                            }
                        } else if (type === 'outsourceProjectProposal') {
                            // 委外项目开题
                            taskTimeTaskCycle(rest.name, obj);
                        } else if (type === 'analyzeTodoList') {
                            taskTimeTaskCycle(rest.name, obj);
                        } else if (type === 'terminateOrderSettle') {
                            if (rest.name === 'proposal_time') {
                                obj.onChange = terminateOrderProposalTimeChange;
                            }
                        }

                        return (
                            <Col span={span || 6} key={item.name}>
                                <Form.Item label={item.label} {...rest}>
                                    <Com {...props} {...obj} disabled={customDisabled} />
                                </Form.Item>
                            </Col>
                        );
                    }
                )}
            </Row>
            <ProposalModal
                type={type}
                open={open}
                setOpen={setOpen}
                analyzeTodoType={analyzeTodoType}
                onChange={(value) => addProposalChange(value)}
            />
        </Fragment>
    );
};
export default Index;

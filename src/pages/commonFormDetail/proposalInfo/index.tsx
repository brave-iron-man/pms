import React, { Fragment, useState, useEffect } from 'react';
import { Row, Col, Form, Input, InputNumber, Select, DatePicker, FormInstance, SelectProps, message } from 'antd';
import dayjs, { Dayjs } from 'dayjs';
import Big from 'big.js';
import { BaseIcon } from '@/uiComponents';
import UserAllListByDeptNo from '@/components/userAllListByDeptNo';
import ProposalModal from '../proposalModal';
import StorageCodes from '../storageCodes';
import { numRe, negativeDecimalNumRe, decimalNumRe } from '@/utils/regular';
import request, { apiMap } from '@/server';
import { getNumThousandth, getAmountThousandth } from '@/utils/tools';
import { getReProductType, getTaskType } from './data';
import { getProposalData } from './data';

const amountChange = (value: string | number) => {
    if (typeof value === 'string') {
        return value.replace(/,/g, '');
    }
    return value ?? 0;
};

const typeMap: Record<string, React.FC> = {
    input: Input,
    number: InputNumber,
    select: Select,
    search: Input.Search,
    textarea: Input.TextArea,
    time: DatePicker,
    storageCodes: StorageCodes,
    userAllListByDeptNo: UserAllListByDeptNo,
};

interface Props {
    form: FormInstance;
    orderIds: string;
    webOperateType: number;
    proposalType: number;
    outsourceType: number;
    disabled: boolean;
    isRedo: boolean;
    analyzeTodoType: number;
    openProposalCreditAmt: number;
    isOutsource: boolean;
    proposalProjectInfo: ObjType[];
    setSupportManLabel: (value: string) => void;
}

const Index = ({
    form,
    orderIds,
    webOperateType,
    proposalType,
    outsourceType,
    disabled,
    isRedo,
    analyzeTodoType,
    isOutsource,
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
        // 仅收费类型
        if (
            webOperateType === 4 ||
            ((webOperateType === 0 || webOperateType === 1 || webOperateType === 5) && proposalType === 7)
        ) {
            getDictList('proposal_charge_type', setChargeType);
        }

        // 节点流向
        if (![7, 8, 11, 12, 13].includes(proposalType)) {
            nodeFlowList();
        }

        // 任务单类型
        const taskTypeValue = getTaskType({ webOperateType, proposalType, analyzeTodoType, isOutsource });
        getDictList(taskTypeValue, setTaskType);
        // 任务单级别
        getDictList('proposal_task_level', setTaskLevel);
    }, [webOperateType, analyzeTodoType, isOutsource, proposalType]);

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
        setNodeFlow(arr);
    };

    // 项目开题-高通量、蛋白代谢、基因工程、仅测序-测序周期事件；
    // 开题待办-重生产-高通量、蛋白代谢、基因工程-测序周期事件
    // 开题待办-重开题-高通量、蛋白代谢、基因工程、仅测序-测序周期事件
    // 委外项目开题-测序周期事件
    const proposalCycleChange = (value: string) => {
        const proposalCycle = numRe.test(value) ? value : '';
        const proposalTime = form.getFieldValue('proposal_time');
        const now = dayjs(proposalTime);
        const daysLater =
            proposalCycle && proposalTime ? now.add(Number(value), 'day').format('YYYY-MM-DD HH:mm:ss') : '';
        cycleChange(proposalCycle, daysLater);
    };

    // 项目开题-高通量、蛋白代谢、基因工程、仅测序-分析周期、审核周期和项目整体周期
    // 开题待办-重生产-高通量、蛋白代谢、基因工程-分析周期、审核周期和项目整体周期
    // 开题待办-重开题-高通量、蛋白代谢、基因工程、仅测序-分析周期、审核周期和项目整体周期
    // 委外项目开题-分析周期、审核周期和项目整体周期
    const cycleChange = (value: string, proposal_finish_time: string = '') => {
        let obj = {
            project_cycle: '',
            analysis_finish_time: '',
            analysis_check_finish_time: '',
        };
        const proposalTime = form.getFieldValue('proposal_time');
        const analysisSycle = form.getFieldValue('analysis_cycle');
        if (value && proposalTime && numRe.test(analysisSycle)) {
            const now = dayjs(proposalTime);
            const projectCycle = Number(value) + Number(analysisSycle);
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
            proposal_finish_time,
        });
    };

    // 项目开题、开题待办、委外项目开题-开题时间和测序周期
    const proposalTimeTaskProposalCycle = (name: string, obj: ObjType) => {
        if (name === 'proposal_time') {
            obj.onChange = proposalTimeChange;
        } else if (name === 'proposal_cycle') {
            obj.onChange = (e: ObjType) => proposalCycleChange(e.target.value);
        }
    };

    // 分析待办-自产复制（高通量、蛋白代谢、基因工程、仅测序、仅分析）-测序周期
    const analyzeTodoProposalCycleChange = (e: ObjType) => {
        const obj: ObjType = { proposal_finish_time: '' };
        const value = numRe.test(e.target.value) ? e.target.value : '';
        const proposalTime = form.getFieldValue('proposal_time');
        if (proposalTime && value) {
            obj.proposal_finish_time = dayjs(proposalTime).add(Number(value), 'day').format('YYYY-MM-DD HH:mm:ss');
        }
        form.setFieldsValue({
            ...form.getFieldsValue(),
            ...obj,
            proposal_cycle: value,
        });
    };

    // 项目开题：高通量、蛋白代谢、基因工程、仅测序-开题时间事件
    // 开题待办-重生产-高通量、蛋白代谢、基因工程-开题时间事件
    // 开题待办-新建-高通量、蛋白代谢、基因工程、仅测序-开题时间事件
    // 委外项目开题-开题时间事件
    const proposalTimeChange = (value: Dayjs) => {
        const obj: ObjType = {};
        const now = dayjs(value);
        const proposalCycle = form.getFieldValue('proposal_cycle');
        const analysisCycle = form.getFieldValue('analysis_cycle');
        const isProposalCycle = numRe.test(proposalCycle);
        const isAnalysisCycle = numRe.test(analysisCycle);

        // 测序截止时间
        if (isProposalCycle) {
            const daysLater = now.add(Number(proposalCycle), 'day').format('YYYY-MM-DD HH:mm:ss');
            obj.proposal_finish_time = daysLater;
        }

        // 分析截止时间和审核截止时间
        if (isProposalCycle && isAnalysisCycle) {
            const daysLater = now
                .add(Number(proposalCycle) + Number(analysisCycle), 'day')
                .format('YYYY-MM-DD HH:mm:ss');
            obj.analysis_finish_time = daysLater;
            obj.analysis_check_finish_time = daysLater;
        }
        form.setFieldsValue({
            ...form.getFieldsValue(),
            ...obj,
            proposal_time: value,
        });
    };

    // 项目开题-仅收费
    // 开题待办重结算-开题时间
    // 终止订单结算-开题时间
    const onlyChargedProposalTimeChange = (value: Dayjs) => {
        const now = dayjs(value);
        form.setFieldsValue({
            ...form.getFieldsValue(),
            proposal_time: value,
            proposal_finish_time: now.format('YYYY-MM-DD HH:mm:ss'),
        });
    };

    // 分析待办-自产复制（高通量、蛋白代谢、基因工程、仅测序、仅分析）-开题时间
    const analyzeTodoProposalTimeChange = (value: Dayjs) => {
        const obj: ObjType = {
            proposal_finish_time: '',
        };
        const proposalCycle = form.getFieldValue('proposal_cycle');
        if (numRe.test(proposalCycle)) {
            obj.proposal_finish_time = dayjs(value).add(Number(proposalCycle), 'day').format('YYYY-MM-DD HH:mm:ss');
        }
        form.setFieldsValue({
            ...form.getFieldsValue(),
            ...obj,
            proposal_time: value,
        });
    };

    // 开题金额
    const proposalAmountChange = (e: ObjType) => {
        const value = e.target.value.replaceAll(',', '');
        const proposalAmount: number[] = [];
        const incrementAmount: number[] = [];
        // 子项目的可开题金额
        const open_proposal_amt = Number(amountChange(form.getFieldValue('open_proposal_amt')));
        const proposal_amount = negativeDecimalNumRe.test(value) ? value : 0;
        const increment_amount = Number(amountChange(form.getFieldValue('increment_amount')));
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
    const incrementAmountChange = (e: ObjType) => {
        const amountArr = [];
        const value = e.target.value.replaceAll(',', '');
        const increment_amount = decimalNumRe.test(value) ? value : 0;
        const proposal_amount = Number(amountChange(form.getFieldValue('proposal_amount')));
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
            {(webOperateType === 1 || webOperateType === 5) && proposalType !== 7 && isRedo && (
                <Row gutter={16}>
                    <Col span={6}>
                        <Form.Item
                            label="重生产类型"
                            name="re_product_type"
                            rules={[{ required: true, message: '请选择重生产类型' }]}
                        >
                            <Select
                                placeholder="请输入任务名称"
                                disabled={disabled || webOperateType === 5}
                                options={getReProductType(proposalType)}
                            />
                        </Form.Item>
                    </Col>
                </Row>
            )}
            <Row gutter={16}>
                {getProposalData({
                    webOperateType,
                    proposalType,
                    isRedo,
                    outsourceType,
                    analyzeTodoType,
                    isOutsource,
                }).map((item: ObjType) => {
                    const obj: ObjType = {};
                    const { component, props, span, ...rest } = item;
                    const { enterButton } = props;
                    const Com = typeMap[component];
                    const customDisabled = disabled || props.disabled;
                    if (rest.name === 'task_code') {
                        if (enterButton) {
                            obj.enterButton = (
                                <Fragment>
                                    <BaseIcon icon="icon-replace" type="font" />
                                    {enterButton}
                                </Fragment>
                            );
                            obj.onSearch = () => setOpen(true);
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
                    } else if (rest.name === 'node_flow') {
                        obj.options = nodeFlow;
                        obj.optionFilterProp = 'label';
                    } else if (rest.name === 'storage_codes') {
                        obj.orderIds = orderIds;
                    }

                    if (webOperateType === 0 || webOperateType === 1) {
                        // 项目开题和开题待办-仅收费、重结算
                        if (proposalType === 7) {
                            if (rest.name === 'proposal_time') {
                                obj.onChange = onlyChargedProposalTimeChange;
                            }
                        } else {
                            proposalTimeTaskProposalCycle(rest.name, obj);
                        }
                    } else if (webOperateType === 2) {
                        // 委外项目开题
                        proposalTimeTaskProposalCycle(rest.name, obj);
                    } else if (webOperateType === 3 && analyzeTodoType === 2) {
                        if (rest.name === 'proposal_time') {
                            obj.onChange = analyzeTodoProposalTimeChange;
                        } else if (rest.name === 'proposal_cycle') {
                            obj.onChange = analyzeTodoProposalCycleChange;
                        }
                    } else if (webOperateType === 4) {
                        if (rest.name === 'proposal_time') {
                            obj.onChange = onlyChargedProposalTimeChange;
                        }
                    }

                    return (
                        <Col span={span || 6} key={item.name}>
                            <Form.Item label={item.label} {...rest}>
                                <Com {...props} {...obj} disabled={customDisabled} />
                            </Form.Item>
                        </Col>
                    );
                })}
                <Col span={24}>
                    <Form.Item label="开题注意事项" name="proposal_notes">
                        <Input.TextArea placeholder="开题注意事项" disabled />
                    </Form.Item>
                </Col>
            </Row>
            <ProposalModal
                open={open}
                setOpen={setOpen}
                isOutsource={isOutsource}
                webOperateType={webOperateType}
                analyzeTodoType={analyzeTodoType}
                onChange={(value) => form.setFieldValue('task_code', value)}
            />
        </Fragment>
    );
};
export default Index;

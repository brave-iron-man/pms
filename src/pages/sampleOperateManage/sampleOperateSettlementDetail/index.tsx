import React, { Fragment, useState, useEffect } from 'react';
import { Form, Row, Col, Input, InputNumber, Select, SelectProps, DatePicker, message } from 'antd';
import dayjs, { Dayjs } from 'dayjs';
import { observer } from 'mobx-react-lite';
import Big from 'big.js';
import HeaderDetail from '@/components/headerDetail';
import UserAllListByUserDept from '@/components/userAllListByUserDept';
import Collapse from '@/components/collapse';
import SubprojectTable from './subprojectTable';
import SampleList from './sampleList';
import Button from './button';
import request, { apiMap } from '@/server';
import { sampleManageStore } from '@/stores';
import { numRe, negativeDecimalNumRe } from '@/utils/regular';
import { getNumThousandth, getAmountThousandth } from '@/utils/tools';
import { headerStyle, collapseStyle, contractData, subProjectData, proposalData } from './data';

const componentMap: Record<string, React.FC> = {
    input: Input,
    number: InputNumber,
    select: Select,
    search: Input.Search,
    textarea: Input.TextArea,
    time: DatePicker,
    userAllListByUserDept: UserAllListByUserDept,
};

const Index = () => {
    const { sampleSettlement } = sampleManageStore;
    const { taskId = '', orderId = [], disabled, project_code, list } = sampleSettlement;
    const [form] = Form.useForm();
    const [id, setId] = useState<string>('');
    const [taskType, setTaskType] = useState<SelectProps['options']>([]);
    const [taskLevel, setTaskLevel] = useState<SelectProps['options']>([]);
    const [chargeType, setChargeType] = useState<SelectProps['options']>([]);
    const [proposalProjectInfo, setProposalProjectInfo] = useState<ObjType[]>([]);
    const [supportManLabel, setSupportManLabel] = useState<string>(''); // 支持人-名称

    useEffect(() => {
        getDictList('proposal_task_type', setTaskType);
        getDictList('proposal_task_level', setTaskLevel);
        getDictList('proposal_charge_type', setChargeType);
        if (taskId) {
            setId(taskId);
        } else {
            genProposalInfo();
        }
    }, [sampleSettlement]);

    useEffect(() => {
        id && getProposalInfo();
    }, [id]);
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

    // 生成开题单信息
    const genProposalInfo = async () => {
        const { data, status, msg } = await request.post(apiMap.genProposalInfo, {
            ids: orderId,
            // project_code, // 后端自己获取
        });
        if (status.value === 200) {
            setId(data.id);
        } else {
            message.error(msg);
        }
    };

    // 获取开题单详情
    const getProposalInfo = async () => {
        const { data, status, msg } = await request.post(apiMap.getProposalInfo, {
            id,
        });
        if (status.value === 200) {
            const obj: ObjType = {};
            const {
                total_amount,
                total_collected_amount,
                sample_num,
                price,
                project_price,
                proposed_amount,
                open_proposal_amount,
                proposalTask,
                ...rest
            } = data.contractInfo || {};
            const proposal_time = data.proposalTask.proposal_time ? dayjs(data.proposalTask.proposal_time) : dayjs();
            data.proposalTask.proposal_finish_time =
                data.proposalTask.proposal_finish_time || proposal_time.format('YYYY-MM-DD HH:mm:ss');

            proposalData.forEach((item) => {
                obj[item.name] = data.proposalTask[item.name];
            });

            setProposalProjectInfo(data.proposalProjectInfo);
            form.setFieldsValue({
                ...obj,
                ...rest,
                proposal_time,
                proposal_cycle: 0,
                total_amount: getAmountThousandth({ value: total_amount }),
                total_collected_amount: getAmountThousandth({ value: total_collected_amount }),
                sample_num: getNumThousandth({ value: sample_num }),
                price: getNumThousandth({ value: price }),
                project_price: getAmountThousandth({ value: project_price }),
                proposed_amount: getAmountThousandth({ value: proposed_amount }),
                open_proposal_amount: getAmountThousandth({ value: open_proposal_amount }),
            });
        } else {
            message.error(msg);
        }
    };

    // 开题金额
    const proposalAmountChange = (e: any) => {
        const value = e.target.value.replaceAll(',', '');
        const proposalAmount: number[] = [];
        const incrementAmount: number[] = [];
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
        form.setFieldsValue({
            ...form.getFieldsValue(),
            total_proposal_amount: getAmountThousandth({ value: total_proposal_amount }),
            actual_proposal_amount: getAmountThousandth({ value: actual_proposal_amount }),
            actual_total_proposal_amount: getAmountThousandth({ value: actual_total_proposal_amount }),
        });
    };

    // 开题时间
    const proposalTimeChange = (value: Dayjs) => {
        form.setFieldValue('proposal_finish_time', dayjs(value).format('YYYY-MM-DD HH:mm:ss'));
    };

    // 增值金额
    const incrementAmountChange = (e: any) => {
        const amountArr = [];
        const value = e.target.value.replaceAll(',', '');
        const increment_amount = negativeDecimalNumRe.test(value) ? value : 0;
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
        <div className="detail-container">
            <HeaderDetail title="开题单详情" containerStyle={headerStyle}>
                {!disabled && (
                    <Button
                        id={id}
                        supportManLabel={supportManLabel}
                        proposalProjectInfo={proposalProjectInfo}
                        form={form}
                        list={list}
                    />
                )}
            </HeaderDetail>
            <Form form={form} layout="vertical" wrapperCol={{ span: 24 }}>
                <Collapse
                    defaultActiveKey={['1', '2', '3', '4']}
                    items={[
                        {
                            key: '1',
                            label: '合同信息',
                            style: collapseStyle,
                            children: (
                                <Row gutter={16}>
                                    {contractData.map((item) => {
                                        const { props, ...rest } = item;
                                        return (
                                            <Col span={6} key={item.name}>
                                                <Form.Item {...rest}>
                                                    <Input {...props} disabled={true} />
                                                </Form.Item>
                                            </Col>
                                        );
                                    })}
                                </Row>
                            ),
                        },
                        {
                            key: '2',
                            label: '子项目信息',
                            style: collapseStyle,
                            children: (
                                <Fragment>
                                    <Row gutter={16}>
                                        {subProjectData.map((item) => {
                                            const { props, ...rest } = item;
                                            return (
                                                <Col span={6} key={item.name}>
                                                    <Form.Item {...rest}>
                                                        <Input {...props} disabled={true} />
                                                    </Form.Item>
                                                </Col>
                                            );
                                        })}
                                    </Row>
                                    <SubprojectTable
                                        form={form}
                                        disabled={disabled}
                                        proposalProjectInfo={proposalProjectInfo}
                                        setProposalProjectInfo={setProposalProjectInfo}
                                    />
                                </Fragment>
                            ),
                        },
                        {
                            key: '3',
                            label: '开题信息',
                            children: (
                                <Row gutter={16}>
                                    {proposalData.map((item) => {
                                        const obj: ObjType = {};
                                        const { props, span, component, isSubmit, ...rest } = item;
                                        const Com = componentMap[component];
                                        if (rest.name === 'task_type') {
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
                                        } else if (rest.name === 'proposal_time') {
                                            obj.onChange = proposalTimeChange;
                                        }
                                        return (
                                            <Col span={span || 6} key={item.name}>
                                                <Form.Item {...rest}>
                                                    <Com {...props} {...obj} disabled={props.disabled || disabled} />
                                                </Form.Item>
                                            </Col>
                                        );
                                    })}
                                </Row>
                            ),
                        },
                        {
                            key: '4',
                            label: '样本信息',
                            children: <SampleList id={id} />,
                        },
                    ]}
                />
            </Form>
        </div>
    );
};
export default observer(Index);

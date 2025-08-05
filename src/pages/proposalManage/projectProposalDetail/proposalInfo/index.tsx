import React, { Fragment, useState, useEffect } from 'react';
import { Row, Col, Form, Input, InputNumber, Select, DatePicker, FormInstance, SelectProps } from 'antd';
import dayjs, { Dayjs } from 'dayjs';
import { BaseIcon } from '@/uiComponents';
import ProposalModal from './../proposalModal';
import { cycleRe } from '@/utils/regular';
import { taskTimeState } from '@/pages/proposalManage/projectProposalDetail/data';
import { stateMap } from './data';

const typeMap: Record<string, React.FC> = {
    input: Input,
    number: InputNumber,
    select: Select,
    search: Input.Search,
    textarea: Input.TextArea,
    time: DatePicker,
};

interface Props {
    state: number;
    disabled: boolean;
    form: FormInstance;
}

const Index = ({ state, disabled, form }: Props) => {
    const [open, setOpen] = useState<boolean>(false);
    const [taskType, setTaskType] = useState<SelectProps['options']>([]);
    const [support, setSupport] = useState<SelectProps['options']>([]);
    const [taskFlow, setTaskFlow] = useState<SelectProps['options']>([]);
    const [feeType, setFeeType] = useState<SelectProps['options']>([]);

    useEffect(() => {
        if (state === 5) {
            // 仅收费类型-接口
        } else {
            // 节点流向-接口
        }
        // 任务类型、技术支持-接口
    }, []);

    // 开题单号
    const addProposalChange = (value: string, setState?: (value: boolean) => void) => {
        if (setState) {
            setState(true);
        } else {
            form.setFieldValue('task_code', value);
        }
    };

    // 高通量、蛋白代谢、基因工程、仅测序-开题时间事件
    const taskTimeChange = (value: Dayjs) => {
        const obj: ObjType = {};
        const now = dayjs(value);
        const taskCycle = form.getFieldValue('task_cycle');
        const analysisCycle = form.getFieldValue('analysis_cycle');
        const isTaskCycle = cycleRe.test(taskCycle);
        const isAnalysisCycle = cycleRe.test(analysisCycle);

        // 测序截止时间
        if (isTaskCycle) {
            const daysLater = now.add(Number(taskCycle), 'day').format('YYYY-MM-DD HH:mm:ss');
            obj.task_deadline = daysLater;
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
            task_time: value,
        });
    };

    // 高通量、蛋白代谢、基因工程、仅测序-测序周期事件
    const taskCycleChange = (value: string) => {
        if (cycleRe.test(value)) {
            const taskTime = form.getFieldValue('task_time');
            const now = dayjs(taskTime);
            const daysLater = now.add(Number(value), 'day').format('YYYY-MM-DD HH:mm:ss');
            form.setFieldsValue({
                ...form.getFieldsValue(),
                task_deadline: daysLater,
            });
            cycleChange(value);
        } else {
            form.setFieldsValue({
                ...form.getFieldsValue(),
                task_deadline: '',
            });
            cycleChange('');
        }
    };

    // 高通量、蛋白代谢、基因工程、仅测序-分析周期、审核周期和项目整体周期
    const cycleChange = (value: string) => {
        let obj = {
            project_cycle: '',
            analysis_deadline: '',
            audit_deadline: '',
        };
        const analysisSycle = form.getFieldValue('analysis_cycle');
        if (value && cycleRe.test(analysisSycle)) {
            const projectCycle = Number(value) + Number(analysisSycle);
            const taskTime = form.getFieldValue('task_time');
            const now = dayjs(taskTime);
            const daysLater = now.add(projectCycle, 'day').format('YYYY-MM-DD HH:mm:ss');
            obj = {
                project_cycle: projectCycle.toString(),
                analysis_deadline: daysLater,
                audit_deadline: daysLater,
            };
        }
        form.setFieldsValue({
            ...form.getFieldsValue(),
            ...obj,
        });
    };

    // 仅收费、重结算-开题时间
    const onlyChargedChange = (value: Dayjs) => {
        const now = dayjs(value);
        form.setFieldsValue({
            ...form.getFieldsValue(),
            task_time: value,
            deadline: now.format('YYYY-MM-DD HH:mm:ss'),
        });
    };

    return (
        <Fragment>
            <Row>
                {stateMap[state].map((item: ObjType) => {
                    const { type, props, span, ...rest } = item;
                    const { enterButton } = props;
                    const Com = typeMap[type];
                    const obj: ObjType = {};
                    const customDisabled = disabled || props.disabled;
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
                    } else if (rest.name === 'support') {
                        obj.options = support;
                    } else if (rest.name === 'task_flow') {
                        obj.options = taskFlow;
                    } else if (rest.name === 'fee_type') {
                        obj.options = feeType;
                    }

                    if (taskTimeState.includes(state)) {
                        if (rest.name === 'task_time') {
                            obj.onChange = taskTimeChange;
                        } else if (rest.name === 'task_cycle') {
                            obj.onChange = (e: any) => taskCycleChange(e.target.value);
                        }
                    } else if (state === 5 || state === 6) {
                        if (rest.name === 'task_time') {
                            obj.onChange = onlyChargedChange;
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
            </Row>
            <ProposalModal open={open} setOpen={setOpen} onChange={addProposalChange} />
        </Fragment>
    );
};
export default Index;

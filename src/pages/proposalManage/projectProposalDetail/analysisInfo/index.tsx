import React, { Fragment, useState, useEffect } from 'react';
import { Row, Col, Form, Input, InputNumber, Select, DatePicker, FormInstance, SelectProps } from 'antd';
import dayjs, { Dayjs } from 'dayjs';
import FilesUpload from '@/components/filesUpload';
import AnalysisProject from './../analysisProject';
import { cycleRe } from '@/utils/regular';
import { taskTimeState } from '@/pages/proposalManage/projectProposalDetail/data';
import { stateMap, groupData, cloudData } from './data';

const typeMap: ObjType = {
    input: Input,
    number: InputNumber,
    select: Select,
    search: Input.Search,
    textarea: Input.TextArea,
    time: DatePicker,
    file: FilesUpload,
    analysisProject: AnalysisProject,
};

interface Props {
    state: number;
    disabled: boolean;
    form: FormInstance;
}

const Index = ({ state, disabled, form }: Props) => {
    const [analysisType, setAnalysisType] = useState<SelectProps['options']>([]);
    const [cloudSystem, setCloudSystem] = useState<SelectProps['options']>([]);
    const [isNeedGroup, setIsNeedGroup] = useState<boolean>(false);
    const [isCloud, setIsCloud] = useState<boolean>(false);

    useEffect(() => {
        // 仅测序没有云平台系统
        if (state !== 3) {
        }
        // 分析类型-接口
    }, []);

    // 是否需要分组表与是否上云
    const onChange = (value: number, setState: (value: boolean) => void) => {
        setState(value === 1);
    };

    // 高通量、蛋白代谢、基因工程、仅测序-分析周期事件
    const analysisCycleChange = (value: string) => {
        if (cycleRe.test(value)) {
            const taskCycle = form.getFieldValue('task_cycle');
            if (cycleRe.test(taskCycle)) {
                const taskTime = form.getFieldValue('task_time');
                const now = dayjs(taskTime);
                const daysLater = now.add(Number(value) + Number(taskCycle), 'day').format('YYYY-MM-DD HH:mm:ss');
                form.setFieldsValue({
                    ...form.getFieldsValue(),
                    analysis_deadline: daysLater,
                    audit_deadline: daysLater,
                });
            }
            form.setFieldsValue({
                ...form.getFieldsValue(),
                analysis_cycle: value,
                audit_cycle: value,
            });
            projectCycleChange(value);
        } else {
            form.setFieldsValue({
                ...form.getFieldsValue(),
                analysis_cycle: '',
                audit_cycle: '',
                analysis_deadline: '',
                audit_deadline: '',
            });
            projectCycleChange('');
        }
    };

    // 高通量、蛋白代谢、基因工程、仅测序-项目整体周期
    const projectCycleChange = (value: string) => {
        const obj = { project_cycle: '' };
        const taskCycle = form.getFieldValue('task_cycle');
        if (value && cycleRe.test(taskCycle)) {
            obj.project_cycle = (Number(value) + Number(taskCycle)).toString();
        }
        form.setFieldsValue({
            ...form.getFieldsValue(),
            ...obj,
        });
    };

    // 仅分析-分析开始时间
    const analysisStartTimeChange = (value: Dayjs) => {
        let obj = {};
        const now = dayjs(value);
        const daysLater = now.format('YYYY-MM-DD HH:mm:ss');
        const analysisCycle = form.getFieldValue('analysis_cycle');

        if (cycleRe.test(analysisCycle)) {
            const daysLater2 = now.add(Number(analysisCycle), 'day').format('YYYY-MM-DD HH:mm:ss');
            obj = {
                analysis_deadline: daysLater2,
                audit_deadline: daysLater2,
            };
        }

        form.setFieldsValue({
            ...form.getFieldsValue(),
            ...obj,
            analysis_start_time: value,
            task_time: daysLater,
        });
    };

    // 仅分析-分析分析周期
    const onlyAnalysisCycleChange = (value: string) => {
        let obj = {
            analysis_cycle: '',
            analysis_deadline: '',
            audit_deadline: '',
            audit_cycle: '',
            project_cycle: '',
        };
        if (cycleRe.test(value)) {
            const analysisStartTime = form.getFieldValue('analysis_start_time');
            const now = dayjs(analysisStartTime);
            const daysLater = now.add(Number(value), 'day').format('YYYY-MM-DD HH:mm:ss');
            obj = {
                analysis_cycle: value,
                audit_cycle: value,
                project_cycle: value,
                analysis_deadline: daysLater,
                audit_deadline: daysLater,
            };
        }
        form.setFieldsValue({
            ...form.getFieldsValue(),
            ...obj,
        });
    };

    return (
        <Fragment>
            <Row>
                {stateMap[state].map((item: ObjType) => {
                    const { type, props, span, ...rest } = item;
                    const Com = typeMap[type];
                    let obj: ObjType = {};
                    const customDisabled = disabled || props.disabled;
                    if (rest.name === 'analysis_type') {
                        obj.options = analysisType;
                    } else if (rest.name === 'cloud_system') {
                        obj.options = cloudSystem;
                    }

                    if (taskTimeState.includes(state)) {
                        if (rest.name === 'analysis_cycle') {
                            obj.onChange = (e: any) => analysisCycleChange(e.target.value);
                        }
                    } else if (state === 4) {
                        if (rest.name === 'analysis_start_time') {
                            obj.onChange = analysisStartTimeChange;
                        } else if (rest.name === 'analysis_cycle') {
                            obj.onChange = (e: any) => onlyAnalysisCycleChange(e.target.value);
                        }
                    }
                    return (
                        <Col span={span || 6} key={item.name}>
                            <Form.Item {...rest}>
                                <Com {...props} {...obj} disabled={customDisabled} />
                            </Form.Item>
                        </Col>
                    );
                })}
                {state !== 3 && (
                    <Fragment>
                        <Col span={6}>
                            <Form.Item label="是否需要分组表示" name="is_need_group">
                                <Select
                                    options={[
                                        {
                                            label: '是',
                                            value: 1,
                                        },
                                        {
                                            label: '否',
                                            value: -1,
                                        },
                                    ]}
                                    disabled={disabled}
                                    placeholder="请选择是否需要分组表示"
                                    onChange={(value) => onChange(value, setIsNeedGroup)}
                                />
                            </Form.Item>
                        </Col>
                        {isNeedGroup &&
                            groupData.map((item) => {
                                const { type, props, ...rest } = item;
                                const Com = typeMap[type];
                                return (
                                    <Col span={6} key={item.name}>
                                        <Form.Item {...rest}>
                                            <Com {...props} disabled={disabled} />
                                        </Form.Item>
                                    </Col>
                                );
                            })}
                        <Col span={6}>
                            <Form.Item label="是否上云" name="is_cloud">
                                <Select
                                    options={[
                                        {
                                            label: '是',
                                            value: 1,
                                        },
                                        {
                                            label: '否',
                                            value: -1,
                                        },
                                    ]}
                                    disabled={disabled}
                                    placeholder="请选择是否上云"
                                    onChange={(value) => onChange(value, setIsCloud)}
                                />
                            </Form.Item>
                        </Col>
                        {isCloud &&
                            cloudData.map((item) => {
                                const { type, props, ...rest } = item;
                                const Com = typeMap[type];
                                return (
                                    <Col span={6} key={item.name}>
                                        <Form.Item {...rest}>
                                            <Com {...props} disabled={disabled} />
                                        </Form.Item>
                                    </Col>
                                );
                            })}
                        <Col span={23}>
                            <Form.Item label="附件" name="fileInfo" valuePropName="fileInfo">
                                <FilesUpload disabled={disabled} />
                            </Form.Item>
                        </Col>
                        <Col span={23}>
                            <Form.Item label="合并分析项目" name="merge_project" valuePropName="merge_project">
                                <AnalysisProject disabled={disabled} />
                            </Form.Item>
                        </Col>
                    </Fragment>
                )}

                <Col span={23}>
                    <Form.Item label="分析备注" name="analysis_remark">
                        <Input.TextArea disabled={disabled} placeholder="请输入分析备注" />
                    </Form.Item>
                </Col>
            </Row>
        </Fragment>
    );
};
export default Index;

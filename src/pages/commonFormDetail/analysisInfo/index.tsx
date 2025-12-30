import React, { Fragment, useState, useEffect } from 'react';
import { Row, Col, Form, Input, InputNumber, Select, DatePicker, FormInstance, SelectProps, message } from 'antd';
import dayjs, { Dayjs } from 'dayjs';
import FilesUpload from '@/components/filesUpload';
import AnalysisProject from '../analysisProject';
import GroupTablePath from '../groupTablePath';
import { numRe } from '@/utils/regular';
import request, { apiMap } from '@/server';
import { getExtraDisabled } from './../data';
import { groupData, cloudData, getAnalysisData, getGroupCloudFile, getOutsourceAllocationPath } from './data';

const outsourceProposalTypes = [11, 12, 13];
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
    id: string;
    type: string;
    disabled: boolean;
    isRedo: boolean;
    form: FormInstance;
    proposal_type: number;
    isNeedGroup: boolean;
    isCloud: boolean;
    analyzeTodoType: number;
    isOrderOutsource: boolean;
    pooled_analysis_ids: string;
    setPooledAnalysisIds: (value: string) => void;
    setIsNeedGroup: (value: boolean) => void;
    setIsCloud: (value: boolean) => void;
}

const Index = ({
    id,
    disabled,
    isRedo,
    form,
    type,
    proposal_type,
    isNeedGroup,
    setIsNeedGroup,
    isCloud,
    setIsCloud,
    isOrderOutsource,
    analyzeTodoType,
    pooled_analysis_ids,
    setPooledAnalysisIds,
}: Props) => {
    const [analysisType, setAnalysisType] = useState<SelectProps['options']>([]);
    const [cloudSystem, setCloudSystem] = useState<SelectProps['options']>([]);

    useEffect(() => {
        if (
            type === 'projectProposal' ||
            type === 'proposalAgency' ||
            (type === 'analyzeTodoList' && analyzeTodoType !== 2) ||
            (type === 'terminateOrderSettle' && !isOrderOutsource) ||
            (type === 'terminateProposalSettle' && !outsourceProposalTypes.includes(proposal_type))
        ) {
            getDictList('proposal_analysis_type', setAnalysisType);
        } else if (
            type === 'outsourceProjectProposal' ||
            type === 'outsourceDataReturn' ||
            type === 'outsourceDataReview' ||
            (type === 'analyzeTodoList' && analyzeTodoType === 2) ||
            (type === 'terminateOrderSettle' && isOrderOutsource) ||
            (type === 'terminateProposalSettle' && outsourceProposalTypes.includes(proposal_type))
        ) {
            getDictList('proposal_outsource_analysis_type', setAnalysisType);
        }
        getDictList('proposal_cloud_system', setCloudSystem);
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

    // 项目开题-高通量、蛋白代谢、基因工程、仅分析；
    // 开题待办-重生产-高通量、蛋白代谢、基因工程；
    // 开题待办-新建-高通量、蛋白代谢、基因工程、仅分析；
    // 委外项目开题-是否需要分组表与是否上云
    const onChange = (value: number, setState: (value: boolean) => void) => {
        setState(value === 1);
    };

    // 项目开题-高通量、蛋白代谢、基因工程、仅测序；
    // 开题待办-重结算-高通量、蛋白代谢、基因工程；
    // 开题待办-新建-高通量、蛋白代谢、基因工程、仅测序；
    // 委外项目开题-分析周期事件
    const analysisCycleChange = (value: string) => {
        if (numRe.test(value)) {
            const taskCycle = form.getFieldValue('task_cycle');
            if (numRe.test(taskCycle)) {
                const taskTime = form.getFieldValue('proposal_time');
                const now = dayjs(taskTime);
                const daysLater = now.add(Number(value) + Number(taskCycle), 'day').format('YYYY-MM-DD HH:mm:ss');
                form.setFieldsValue({
                    ...form.getFieldsValue(),
                    analysis_finish_time: daysLater,
                    analysis_check_finish_time: daysLater,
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
                analysis_finish_time: '',
                analysis_check_finish_time: '',
            });
            projectCycleChange('');
        }
    };

    // 项目开题-高通量、蛋白代谢、基因工程、仅测序；
    // 开题待办-重结算-高通量、蛋白代谢、基因工程；
    // 开题待办-新建-高通量、蛋白代谢、基因工程、仅测序；
    // 委外项目开题-项目整体周期
    const projectCycleChange = (value: string) => {
        const obj = { project_cycle: '' };
        const taskCycle = form.getFieldValue('task_cycle');
        if (value && numRe.test(taskCycle)) {
            obj.project_cycle = (Number(value) + Number(taskCycle)).toString();
        }
        form.setFieldsValue({
            ...form.getFieldsValue(),
            ...obj,
        });
    };

    // 项目开题-仅分析-分析开始时间
    // 开题待办-新建-仅分析-分析开始时间
    const analysisStartTimeChange = (value: Dayjs) => {
        let obj = {};
        const now = dayjs(value);
        const daysLater = now.format('YYYY-MM-DD HH:mm:ss');
        const analysisCycle = form.getFieldValue('analysis_cycle');

        if (numRe.test(analysisCycle)) {
            const daysLater2 = now.add(Number(analysisCycle), 'day').format('YYYY-MM-DD HH:mm:ss');
            obj = {
                analysis_finish_time: daysLater2,
                analysis_check_finish_time: daysLater2,
                audit_cycle: analysisCycle,
                project_cycle: analysisCycle,
            };
        }

        form.setFieldsValue({
            ...form.getFieldsValue(),
            ...obj,
            analysis_start_time: value,
            proposal_time: daysLater,
        });
    };

    // 项目开题-仅分析-分析周期
    // 开题待办-新建-仅分析-分析周期
    const onlyAnalysisCycleChange = (value: string) => {
        let obj = {
            analysis_cycle: '',
            analysis_finish_time: '',
            analysis_check_finish_time: '',
            audit_cycle: '',
            project_cycle: '',
        };
        if (numRe.test(value)) {
            const analysisStartTime = form.getFieldValue('analysis_start_time');
            const now = dayjs(analysisStartTime);
            const daysLater = analysisStartTime ? now.add(Number(value), 'day').format('YYYY-MM-DD HH:mm:ss') : '';
            const auditCycle = analysisStartTime ? value : '';
            obj = {
                analysis_cycle: value,
                audit_cycle: auditCycle,
                project_cycle: auditCycle,
                analysis_finish_time: daysLater,
                analysis_check_finish_time: daysLater,
            };
        }
        form.setFieldsValue({
            ...form.getFieldsValue(),
            ...obj,
        });
    };

    // 分析待办-分析开始时间
    const analysisStartTime = (value: Dayjs) => {
        let obj: ObjType = {};
        const analysis_cycle = form.getFieldValue('analysis_cycle');
        if (analysis_cycle) {
            const now = dayjs(value).add(Number(analysis_cycle), 'day').format('YYYY-MM-DD');
            obj = {
                analysis_finish_time: now,
                analysis_check_finish_time: now,
            };
        }
        form.setFieldsValue({
            ...form.getFieldsValue(),
            ...obj,
            analysis_start_time: value,
        });
    };

    // 分析待办-分析周期
    const analysisTodoCycleOnchange = (value: string) => {
        let obj: ObjType = {};
        const analysis_start_time = form.getFieldValue('analysis_start_time');
        if (numRe.test(value)) {
            const cycle = Number(value);
            const now = dayjs(analysis_start_time);
            const time = now.add(cycle, 'day').format('YYYY-MM-DD HH:mm:ss');
            obj.analysis_cycle = cycle;
            obj.audit_cycle = cycle;
            if (analysis_start_time) {
                obj.analysis_finish_time = time;
                obj.analysis_check_finish_time = time;
            }
        }
    };

    return (
        <Fragment>
            <Row>
                {getAnalysisData({ type, proposal_type, isRedo }).map((item: ObjType) => {
                    const { component, props, span, isSubmit, ...rest } = item;
                    const Com = typeMap[component];
                    let obj: ObjType = {};
                    const customDisabled = getExtraDisabled(type) || disabled || props.disabled;
                    if (rest.name === 'analysis_type') {
                        obj.options = analysisType;
                    }

                    if (type === 'projectProposal') {
                        if (proposal_type === 4) {
                            if (rest.name === 'analysis_start_time') {
                                obj.onChange = analysisStartTimeChange;
                            } else if (rest.name === 'analysis_cycle') {
                                obj.onChange = (e: any) => onlyAnalysisCycleChange(e.target.value);
                            }
                        } else {
                            if (rest.name === 'analysis_cycle') {
                                obj.onChange = (e: any) => analysisCycleChange(e.target.value);
                            }
                        }
                    } else if (type === 'proposalAgency') {
                        if (isRedo) {
                            if (rest.name === 'analysis_cycle') {
                                obj.onChange = (e: any) => analysisCycleChange(e.target.value);
                            }
                        } else {
                            if (proposal_type === 4) {
                                if (rest.name === 'analysis_start_time') {
                                    obj.onChange = analysisStartTimeChange;
                                } else if (rest.name === 'analysis_cycle') {
                                    obj.onChange = (e: any) => onlyAnalysisCycleChange(e.target.value);
                                }
                            } else {
                                if (rest.name === 'analysis_cycle') {
                                    obj.onChange = (e: any) => analysisCycleChange(e.target.value);
                                }
                            }
                        }
                    } else if (type === 'outsourceProjectProposal') {
                        if (rest.name === 'analysis_cycle') {
                            obj.onChange = (e: any) => analysisCycleChange(e.target.value);
                        }
                    } else if (type === 'analyzeTodoList') {
                        if (rest.name === 'analysis_start_time') {
                            obj.onChange = analysisStartTime;
                        } else if (rest.name === 'analysis_cycle') {
                            obj.onChange = (e: any) => analysisTodoCycleOnchange(e.target.value);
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
                {getGroupCloudFile({ type, proposal_type, isRedo }) && (
                    <Fragment>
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
                                    disabled={getExtraDisabled(type) || disabled}
                                    placeholder="请选择是否上云"
                                    onChange={(value) => onChange(value, setIsCloud)}
                                />
                            </Form.Item>
                        </Col>
                        {isCloud &&
                            cloudData.map((item) => {
                                const obj: ObjType = {};
                                const { component, props, ...rest } = item;
                                const Com = typeMap[component];
                                if (rest.name === 'cloud_system') {
                                    obj.options = cloudSystem;
                                }
                                return (
                                    <Col span={6} key={item.name}>
                                        <Form.Item {...rest}>
                                            <Com {...props} {...obj} disabled={getExtraDisabled(type) || disabled} />
                                        </Form.Item>
                                    </Col>
                                );
                            })}
                        <Col span={6}>
                            <Form.Item label="是否需要分组表" name="need_group">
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
                                    disabled={getExtraDisabled(type) || disabled}
                                    placeholder="请选择是否需要分组审核"
                                    onChange={(value) => onChange(value, setIsNeedGroup)}
                                />
                            </Form.Item>
                        </Col>
                        {isNeedGroup && (
                            <Fragment>
                                {groupData.map((item) => {
                                    const { component, props, ...rest } = item;
                                    const Com = typeMap[component];
                                    return (
                                        <Col span={6} key={item.name}>
                                            <Form.Item {...rest}>
                                                <Com {...props} disabled={getExtraDisabled(type) || disabled} />
                                            </Form.Item>
                                        </Col>
                                    );
                                })}
                                <Col span={23}>
                                    <Form.Item label="分组信息" name="group_info" valuePropName="group_info">
                                        <GroupTablePath />
                                    </Form.Item>
                                </Col>
                            </Fragment>
                        )}
                        <Col span={23}>
                            <Form.Item label="附件" name="fileInfo" valuePropName="fileInfo">
                                <FilesUpload
                                    id={id}
                                    disabled={getExtraDisabled(type) || disabled}
                                    path="pms.proposal.analysis"
                                />
                            </Form.Item>
                        </Col>
                        <Col span={23}>
                            <Form.Item
                                label="合并分析项目"
                                name="pooled_analysis_codes"
                                valuePropName="pooled_analysis_codes"
                            >
                                <AnalysisProject
                                    type={type}
                                    analyzeTodoType={analyzeTodoType}
                                    disabled={getExtraDisabled(type) || disabled}
                                    pooled_analysis_ids={pooled_analysis_ids}
                                    setPooledAnalysisIds={setPooledAnalysisIds}
                                />
                            </Form.Item>
                        </Col>
                    </Fragment>
                )}
                {(type === 'outsourceDataReturn' || type === 'outsourceDataReview') && (
                    <Fragment>
                        <Col span={23}>
                            <Form.Item
                                label="委外数据路径"
                                name="outsource_path"
                                rules={[
                                    {
                                        required: true,
                                        message: '请输入委外数据路径!',
                                    },
                                ]}
                            >
                                <Input disabled={disabled} placeholder="请输入委外数据路径" />
                            </Form.Item>
                        </Col>
                        <Col span={23}>
                            <Form.Item
                                label=" 供应商账号密码"
                                name="outsource_auth"
                                rules={[
                                    {
                                        required: true,
                                        message: '请输入供应商账号密码!',
                                    },
                                ]}
                            >
                                <Input disabled={disabled} placeholder="请输入供应商账号密码" />
                            </Form.Item>
                        </Col>
                    </Fragment>
                )}
                {getOutsourceAllocationPath({ type, analyzeTodoType }) && (
                    <Col span={23}>
                        <Form.Item
                            label=" 委外数据分配路径"
                            name="outsource_allocation_path"
                            rules={[
                                {
                                    required: true,
                                    message: '请输入委外数据分配路径!',
                                },
                            ]}
                        >
                            <Input disabled={disabled} placeholder="outsourceDataReview" />
                        </Form.Item>
                    </Col>
                )}
                <Col span={23}>
                    <Form.Item label="分析备注" name="analysis_remark">
                        <Input.TextArea disabled={getExtraDisabled(type) || disabled} placeholder="请输入分析备注" />
                    </Form.Item>
                </Col>
            </Row>
        </Fragment>
    );
};
export default Index;

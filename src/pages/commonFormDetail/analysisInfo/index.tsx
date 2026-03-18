import React, { Fragment, useState, useEffect } from 'react';
import { Row, Col, Form, Input, InputNumber, Select, DatePicker, FormInstance, SelectProps, message } from 'antd';
import dayjs, { Dayjs } from 'dayjs';
import FilesUpload from '@/components/filesUpload';
import AnalysisProject from '../analysisProject';
import GroupOrderList from '../groupOrderList';
import { numRe } from '@/utils/regular';
import request, { apiMap } from '@/server';
import { getGroupCloudFile, getExtraDisabled, getAnalysisType } from './data';
import { groupData, cloudData, getAnalysisData } from './data';

const typeMap: ObjType = {
    input: Input,
    number: InputNumber,
    select: Select,
    search: Input.Search,
    textarea: Input.TextArea,
    time: DatePicker,
    file: FilesUpload,
};

interface Props {
    id: string;
    form: FormInstance;
    webOperateType: number;
    outsourceType: number;
    disabled: boolean;
    isRedo: boolean;
    isOutsource: boolean;
    proposalType: number;
    isNeedGroup: boolean;
    isCloud: boolean;
    analyzeTodoType: number;
    pooledAnalysisIds: string;
    setPooledAnalysisIds: (value: string) => void;
    setIsNeedGroup: (value: boolean) => void;
    setIsCloud: (value: boolean) => void;
}

const Index = ({
    form,
    id,
    disabled,
    isRedo,
    isOutsource,
    webOperateType,
    proposalType,
    outsourceType,
    isNeedGroup,
    isCloud,
    analyzeTodoType,
    pooledAnalysisIds,
    setIsNeedGroup,
    setIsCloud,
    setPooledAnalysisIds,
}: Props) => {
    const [analysisType, setAnalysisType] = useState<SelectProps['options']>([]);
    const [cloudSystem, setCloudSystem] = useState<SelectProps['options']>([]);

    useEffect(() => {
        const analysisTypeValue = getAnalysisType({ webOperateType, proposalType, analyzeTodoType, isOutsource });
        getDictList(analysisTypeValue, setAnalysisType);
        getDictList('proposal_cloud_system', setCloudSystem);
    }, [webOperateType, analyzeTodoType, proposalType]);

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

    // 项目开题-高通量、蛋白代谢、基因工程、仅测序
    // 开题待办-重结算-高通量、蛋白代谢、基因工程
    // 开题待办-重开题-高通量、蛋白代谢、基因工程、仅测序
    // 委外项目开题-分析周期
    const analysisCycleChange = (value: string) => {
        let obj = {
            analysis_cycle: '',
            approval_cycle: '',
            project_cycle: '',
            analysis_finish_time: '',
            analysis_check_finish_time: '',
        };
        if (numRe.test(value)) {
            const proposalTime = form.getFieldValue('proposal_time');
            const proposalCycle = form.getFieldValue('proposal_cycle');
            obj.analysis_cycle = value;
            obj.approval_cycle = value;
            obj.project_cycle = numRe.test(proposalCycle) ? (Number(value) + Number(proposalCycle)).toString() : '';
            if (numRe.test(proposalCycle) && proposalTime) {
                const now = dayjs(proposalTime);
                const daysLater = now.add(Number(value) + Number(proposalCycle), 'day').format('YYYY-MM-DD HH:mm:ss');
                obj.analysis_finish_time = daysLater;
                obj.analysis_check_finish_time = daysLater;
            }
        }
        form.setFieldsValue({
            ...form.getFieldsValue(),
            ...obj,
        });
    };

    // 项目开题-仅分析-分析周期
    // 开题待办-重开题-仅分析-分析周期
    const onlyAnalysisCycleChange = (value: string) => {
        let obj = {
            analysis_finish_time: '',
            analysis_check_finish_time: '',
            analysis_cycle: '',
            approval_cycle: '',
            project_cycle: '',
        };
        if (numRe.test(value)) {
            const analysisStartTime = form.getFieldValue('analysis_start_time');
            const now = dayjs(analysisStartTime);
            const daysLater = analysisStartTime ? now.add(Number(value), 'day').format('YYYY-MM-DD HH:mm:ss') : '';
            const auditCycle = analysisStartTime ? value : '';
            obj = {
                analysis_cycle: value,
                approval_cycle: auditCycle,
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

    // 分析待办-分析周期
    const analysisTodoCycleOnchange = (value: string) => {
        let obj: ObjType = {
            analysis_cycle: '',
            approval_cycle: '',
            analysis_finish_time: '',
            analysis_check_finish_time: '',
        };
        if (numRe.test(value)) {
            const analysisStartTime = form.getFieldValue('analysis_start_time');
            const now = dayjs(analysisStartTime);
            const timeValue = analysisStartTime ? now.add(Number(value), 'day').format('YYYY-MM-DD HH:mm:ss') : '';
            obj = {
                analysis_cycle: value,
                approval_cycle: value,
                analysis_finish_time: timeValue,
                analysis_check_finish_time: timeValue,
            };
        }
        form.setFieldsValue({
            ...form.getFieldsValue(),
            ...obj,
        });
    };

    // 项目开题-仅分析-分析开始时间
    // 开题待办-重开题-仅分析-分析开始时间
    // 分析待办-分析开始时间
    const analysisStartTimeChange = (value: Dayjs) => {
        let obj = {
            // analysis_finish_time: '',
            // analysis_check_finish_time: '',
        };
        const now = dayjs(value);
        const analysisCycle = form.getFieldValue('analysis_cycle');
        if (numRe.test(analysisCycle)) {
            const daysLater = now.add(Number(analysisCycle), 'day').format('YYYY-MM-DD HH:mm:ss');
            obj = {
                analysis_finish_time: daysLater,
                analysis_check_finish_time: daysLater,
            };
        }

        form.setFieldsValue({
            ...form.getFieldsValue(),
            ...obj,
            analysis_start_time: value,
            ...(webOperateType === 3 ? undefined : { proposal_time: value }),
        });
    };

    return (
        <Fragment>
            <Row gutter={16}>
                {getAnalysisData({ webOperateType, proposalType, isRedo, outsourceType }).map((item: ObjType) => {
                    let obj: ObjType = {};
                    const { component, props, span, ...rest } = item;
                    const Com = typeMap[component];
                    const customDisabled = disabled || props.disabled;
                    if (rest.name === 'analysis_type') {
                        obj.options = analysisType;
                    }

                    if (webOperateType === 0 || webOperateType === 1) {
                        if (proposalType === 4) {
                            if (rest.name === 'analysis_start_time') {
                                obj.onChange = analysisStartTimeChange;
                            } else if (rest.name === 'analysis_cycle') {
                                obj.onChange = (e: ObjType) => onlyAnalysisCycleChange(e.target.value);
                            }
                        } else {
                            if (rest.name === 'analysis_cycle') {
                                obj.onChange = (e: ObjType) => analysisCycleChange(e.target.value);
                            }
                        }
                    } else if (webOperateType === 2) {
                        if (rest.name === 'analysis_cycle') {
                            obj.onChange = (e: ObjType) => analysisCycleChange(e.target.value);
                        }
                    } else if (webOperateType === 3) {
                        if (rest.name === 'analysis_start_time') {
                            obj.onChange = analysisStartTimeChange;
                        } else if (rest.name === 'analysis_cycle') {
                            obj.onChange = (e: ObjType) => analysisTodoCycleOnchange(e.target.value);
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
                {getGroupCloudFile({ webOperateType, proposalType, isRedo }) && (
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
                                    placeholder="请选择是否上云"
                                    onChange={(value) => setIsCloud(value === 1)}
                                    disabled={getExtraDisabled({ webOperateType, outsourceType, disabled })}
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
                                            <Com
                                                {...props}
                                                {...obj}
                                                disabled={getExtraDisabled({ webOperateType, outsourceType, disabled })}
                                            />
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
                                    placeholder="请选择是否需要分组审核"
                                    onChange={(value) => setIsNeedGroup(value === 1)}
                                    disabled={getExtraDisabled({ webOperateType, outsourceType, disabled })}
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
                                                <Com
                                                    {...props}
                                                    disabled={getExtraDisabled({
                                                        webOperateType,
                                                        outsourceType,
                                                        disabled,
                                                    })}
                                                />
                                            </Form.Item>
                                        </Col>
                                    );
                                })}
                                <Col span={24}>
                                    <Form.Item label="分组信息" name="groupOrderList" valuePropName="groupOrderList">
                                        <GroupOrderList />
                                    </Form.Item>
                                </Col>
                            </Fragment>
                        )}
                        <Col span={24}>
                            <Form.Item label="附件" name="fileInfo" valuePropName="fileInfo">
                                <FilesUpload
                                    id={id}
                                    path="pms.proposal.analysis"
                                    disabled={getExtraDisabled({ webOperateType, outsourceType, disabled })}
                                />
                            </Form.Item>
                        </Col>
                        <Col span={24}>
                            <Form.Item
                                label="合并分析项目"
                                name="pooled_analysis_codes"
                                valuePropName="pooled_analysis_codes"
                            >
                                <AnalysisProject
                                    webOperateType={webOperateType}
                                    analyzeTodoType={analyzeTodoType}
                                    pooled_analysis_ids={pooledAnalysisIds}
                                    setPooledAnalysisIds={setPooledAnalysisIds}
                                    disabled={getExtraDisabled({ webOperateType, outsourceType, disabled })}
                                />
                            </Form.Item>
                        </Col>
                    </Fragment>
                )}
                {webOperateType === 2 && outsourceType !== 1 && (
                    <Fragment>
                        <Col span={24}>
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
                        <Col span={24}>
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
                {((webOperateType === 2 && outsourceType === 3) || (webOperateType === 3 && analyzeTodoType === 3)) && (
                    <Col span={24}>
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
                            <Input disabled={disabled} placeholder="委外数据分配路径" />
                        </Form.Item>
                    </Col>
                )}
                <Col span={24}>
                    <Form.Item label="分析备注" name="analysis_remark">
                        <Input.TextArea
                            placeholder="请输入分析备注"
                            disabled={getExtraDisabled({ webOperateType, outsourceType, disabled })}
                        />
                    </Form.Item>
                </Col>
            </Row>
        </Fragment>
    );
};
export default Index;

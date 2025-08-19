import React, { Fragment, useEffect, useState } from 'react';
import { Form, Row, Col, Input, message } from 'antd';
import dayjs from 'dayjs';
import Collapse from '@/components/collapse';
import HeaderDetail from '@/components/headerDetail';
import Button from './button';
import SubprojectTable from './subprojectTable';
import ProposalInfo from './proposalInfo';
import AnalysisInfo from './analysisInfo';
import SampleList from './sampleList';
import OutsourceInfo from './outsourceInfo';
import request, { apiMap } from '@/server';
import {
    headerStyle,
    contractData,
    subProjectData,
    collapseStyle,
    getSubprojectTable,
    getAnalysisInfo,
    getSampleList,
} from './data';
import { getProposalData, excludeProposalFields } from './proposalInfo/data';
import { getAnalysisData, excludeAnalysisFields } from './analysisInfo/data';

/**
 * 页面开题单类型
 * 开题单类型：1-蛋白代谢、2-高通量、3-委外、4-仅分析、5-仅测序、6-基因工程、7-仅收费/重结算、11-外包测序、12-全外包、13-外包仅分析
 * 开题待办-新建开题单（高通量、蛋白代谢、基因工程、仅测序、仅分析）、重结算、重生产
 * 重生产类型：
 * 高通量：1-重提重测、2-重扩重测、3-重建库重测、4-只补测
 * 蛋白代谢：5-重质谱上机搜库、6-重新搜库、7-重上机
 * 基因工程：1-重提重测、2-重扩重测、3-重建库重测、4-只补测、8-重定量、9-重提
 */
/**
 * 页面类型
 * projectProposal-项目开题
 * proposalAgency-开题待办
 * outsourceProjectProposal-委外项目开题
 * outsourceDataReturn-委外数据返回
 * outsourceDataReview-委外数据审核
 * analyzeTodoList-分析待办
 * terminateOrderSettle-终止结算订单
 * terminateProposalSettle-终止开题结算
 */
interface Props {
    type: string; // 页面类型
    project_code?: string; // 项目编号
    disabled?: boolean; // true-已提交、false-待提交
    isCharge?: boolean; // 项目开题-仅收费
    ordertaskIds?: string[]; // 订单任务id（入库单）
    isRedo?: boolean; // 开题待办-重结算和重生产
    isCopy?: boolean;
    proposalId?: string;
    proposalType?: number;
    list?: () => void;
}

const Index = ({
    type = 'projectProposal',
    project_code,
    ordertaskIds = [],
    disabled = false,
    isCharge = false,
    isRedo = false,
    isCopy = false,
    proposalId,
    proposalType,
    // project_code = 'TP202005013-01',
    // ordertaskIds = ['e7612ee4-7429-11f0-86c0-000c29c80609'],
    list,
}: Props) => {
    const [form] = Form.useForm();
    const [id, setId] = useState<string>(''); // 开题单id
    const [mixInfo, setMixInfo] = useState<ObjType[]>([]); // 混样关系表
    const [proposalProjectInfo, setProposalProjectInfo] = useState<ObjType[]>([]); // 子项目列表
    const [proposal_type, setProposalType] = useState<number>(2);
    const [pooled_analysis_ids, setPooledAnalysisIds] = useState<string>('');
    const [isNeedGroup, setIsNeedGroup] = useState<boolean>(false);
    const [isCloud, setIsCloud] = useState<boolean>(false);

    useEffect(() => {
        if (type === 'projectProposal' && (ordertaskIds.length || isCharge)) {
            genProposalInfo();
        }
    }, [...ordertaskIds]);

    useEffect(() => {
        if (proposalId) {
            setId(proposalId);
            getProposalInfo(proposalId);
        }
    }, [proposalId]);

    // 生成开题单信息
    const genProposalInfo = async () => {
        const { data, status, msg } = await request.post(apiMap.genProposalInfo, {
            ids: ordertaskIds,
            project_code,
        });
        if (status.value === 200) {
            setId(data.id);
            getProposalInfo(data.id);
        } else {
            message.error(msg);
        }
    };

    // 获取开题单详情
    const getProposalInfo = async (value: string) => {
        const { data, status, msg } = await request.post(apiMap.getProposalInfo, {
            id: value,
        });
        if (status.value === 200) {
            const timeCycle = () => {
                if (data.proposalTask.proposal_type === 7) {
                    const proposal_time = dayjs(data.proposalTask.proposal_time);
                    form.setFieldValue('proposal_time', proposal_time);
                } else {
                    const proposal_time = dayjs(data.proposalTask.proposal_time);
                    const proposal_finish_time = dayjs(data.proposalTask.proposal_finish_time);
                    const analysis_finish_time = dayjs(data.proposalAnalysis.analysis_finish_time);
                    const task_cycle = proposal_finish_time.diff(proposal_time, 'day');
                    const analysis_cycle = analysis_finish_time.diff(proposal_finish_time, 'day');
                    form.setFieldValue('proposal_time', proposal_time);
                    form.setFieldValue('task_cycle', task_cycle);
                    form.setFieldValue('analysis_cycle', analysis_cycle);
                    form.setFieldValue('audit_cycle', analysis_cycle);
                    form.setFieldValue('project_cycle', task_cycle + analysis_cycle);
                }
            };

            if (type === 'outsourceDataReturn' || type === 'outsourceDataReview') {
                timeCycle();
            }

            if (disabled) {
                if (type === 'projectProposal') {
                    if (data.proposalTask.proposal_type === 4) {
                        // 开题时间与分析开始时间相同
                        const proposal_time = dayjs(data.proposalTask.proposal_time);
                        const analysis_finish_time = dayjs(data.proposalAnalysis.analysis_finish_time);
                        const analysis_cycle = analysis_finish_time.diff(proposal_time, 'day');
                        form.setFieldValue('audit_cycle', analysis_cycle);
                        form.setFieldValue('project_cycle', analysis_cycle);
                        form.setFieldValue('analysis_start_time', dayjs(proposal_time));
                    } else {
                        timeCycle();
                    }
                } else if (type === 'proposalAgency') {
                    if (isRedo) {
                        timeCycle();
                    } else {
                        if (data.proposalTask.proposal_type === 4) {
                            // 开题时间与分析开始时间相同
                            const proposal_time = dayjs(data.proposalTask.proposal_time);
                            const analysis_finish_time = dayjs(data.proposalAnalysis.analysis_finish_time);
                            const analysis_cycle = analysis_finish_time.diff(proposal_time, 'day');
                            form.setFieldValue('audit_cycle', analysis_cycle);
                            form.setFieldValue('project_cycle', analysis_cycle);
                            form.setFieldValue('analysis_start_time', dayjs(proposal_time));
                        } else {
                            timeCycle();
                        }
                    }
                } else if (type === 'outsourceProjectProposal') {
                    timeCycle();
                }
            } else {
                const now = dayjs();
                if (type === 'projectProposal') {
                    // 项目开题
                    data.proposalTask.proposal_type = isCharge ? 7 : data.proposalTask.proposal_type ?? 2;
                    if (data.proposalTask.proposal_type === 7) {
                        form.setFieldValue('project_cycle', '0');
                        form.setFieldValue('proposal_finish_time', now.format('YYYY-MM-DD HH:mm:ss'));
                    }
                    if (data.proposalTask.proposal_type === 4) {
                        form.setFieldValue('analysis_start_time', now);
                        form.setFieldValue('proposal_time', now.format('YYYY-MM-DD HH:mm:ss'));
                    } else {
                        form.setFieldValue('proposal_time', now);
                    }
                    setProposalType(data.proposalTask.proposal_type);
                } else if (type === 'proposalAgency') {
                    // 开题待办
                    // 重结算和重生产
                    if (isRedo) {
                        data.proposalTask.proposal_type = data.proposalTask.proposal_type ?? 2;
                        data.proposalTask.re_product_type = data.proposalTask.re_product_type ?? 1;
                        if (data.proposalTask.proposal_type === 7) {
                            form.setFieldValue('proposal_time', now);
                            form.setFieldValue('project_cycle', '0');
                            form.setFieldValue('proposal_finish_time', now.format('YYYY-MM-DD HH:mm:ss'));
                        } else {
                            form.setFieldValue('proposal_time', now);
                        }
                    } else {
                        data.proposalTask.proposal_type = data.proposalTask.proposal_type ?? 2;
                        if (data.proposalTask.proposal_type === 4) {
                            form.setFieldValue('analysis_start_time', now);
                            form.setFieldValue('proposal_time', now.format('YYYY-MM-DD HH:mm:ss'));
                        } else {
                            form.setFieldValue('proposal_time', now);
                        }
                    }
                    setProposalType(data.proposalTask.proposal_type);
                } else if (type === 'outsourceProjectProposal') {
                    // 委外项目开题
                    form.setFieldValue('proposal_time', now);
                    setProposalType(proposalType || 12);
                } else if (type === 'outsourceDataReturn' || type === 'outsourceDataReview') {
                    setProposalType(data.proposalTask.proposal_type);
                }
            }

            const obj: ObjType = {};
            setMixInfo(data.mixInfo);
            setProposalProjectInfo(data.proposalProjectInfo);
            setPooledAnalysisIds(data.proposalAnalysis?.pooled_analysis_ids || '');
            const propsData = getProposalData({ type, proposal_type: data.proposalTask.proposal_type, isRedo });
            const analysisData = getAnalysisData({ type, proposal_type: data.proposalTask.proposal_type, isRedo });
            propsData.forEach((item: ObjType) => {
                if (!excludeProposalFields.includes(item.name)) {
                    obj[item.name] = data.proposalTask[item.name];
                }
            });
            analysisData.forEach((item: ObjType) => {
                if (!excludeAnalysisFields.includes(item.name)) {
                    obj[item.name] = data.proposalTask[item.name];
                }
            });
            form.setFieldsValue({
                ...obj,
                ...data.contractInfo,
                fileInfo: data.fileInfo,
                need_group: data.proposalAnalysis?.need_group,
                group_info: data.proposalAnalysis?.group_info,
                is_group_audit: data.proposalAnalysis?.is_group_audit,
                is_cloud: data.proposalAnalysis?.is_cloud,
                cloud_auth: data.proposalAnalysis?.cloud_auth,
                cloud_system: data.proposalAnalysis?.cloud_system,
                pooled_analysis_codes: data.proposalAnalysis?.pooled_analysis_codes,
                outsource_path: data.proposalAnalysis?.outsource_path,
                outsource_auth: data.proposalAnalysis?.outsource_auth,
                outsource_allocation_path: data.proposalAnalysis?.outsource_allocation_path,
                analysis_remark: data.proposalAnalysis?.remark,
            });
        } else {
            message.error(msg);
        }
    };

    return (
        <div className="detail-container">
            <HeaderDetail title="开题单详情" containerStyle={headerStyle}>
                <Button
                    id={id}
                    type={type}
                    form={form}
                    disabled={disabled}
                    proposal_type={proposal_type}
                    proposalProjectInfo={proposalProjectInfo}
                    pooled_analysis_ids={pooled_analysis_ids}
                    list={list}
                />
            </HeaderDetail>
            <Form form={form} layout="vertical" wrapperCol={{ span: 23 }}>
                <Collapse
                    defaultActiveKey={['1', '2', '3', '4', '5', '6']}
                    items={[
                        {
                            key: '1',
                            label: '合同信息',
                            style: collapseStyle,
                            children: (
                                <Row>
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
                                    <Row>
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
                                    {getSubprojectTable({
                                        type,
                                        proposal_type,
                                        isRedo,
                                        isCopy,
                                    }) && (
                                        <SubprojectTable
                                            form={form}
                                            type={type}
                                            isRedo={isRedo}
                                            disabled={disabled}
                                            proposal_type={proposal_type}
                                            proposalProjectInfo={proposalProjectInfo}
                                            setProposalProjectInfo={setProposalProjectInfo}
                                        />
                                    )}
                                </Fragment>
                            ),
                        },
                        ...(type === 'outsourceProjectProposal' || type === 'outsourceDataReturn'
                            ? [
                                  {
                                      key: '3',
                                      label: '委外信息',
                                      style: collapseStyle,
                                      children: <OutsourceInfo type={type} disabled={disabled} />,
                                  },
                              ]
                            : []),
                        {
                            key: '4',
                            label: '开题信息',
                            style: collapseStyle,
                            children: (
                                <ProposalInfo
                                    form={form}
                                    type={type}
                                    isRedo={isRedo}
                                    disabled={disabled}
                                    proposal_type={proposal_type}
                                />
                            ),
                        },
                        ...(getAnalysisInfo({ type, proposal_type })
                            ? [
                                  {
                                      key: '5',
                                      label: '分析信息',
                                      style: collapseStyle,
                                      children: (
                                          <AnalysisInfo
                                              id={id}
                                              form={form}
                                              type={type}
                                              isRedo={isRedo}
                                              disabled={disabled}
                                              proposal_type={proposal_type}
                                              isNeedGroup={isNeedGroup}
                                              isCloud={isCloud}
                                              setIsNeedGroup={setIsNeedGroup}
                                              setIsCloud={setIsCloud}
                                              pooled_analysis_ids={pooled_analysis_ids}
                                              setPooledAnalysisIds={setPooledAnalysisIds}
                                          />
                                      ),
                                  },
                              ]
                            : []),
                        ...(getSampleList({ type, proposal_type, isRedo, isCopy })
                            ? [
                                  {
                                      key: '6',
                                      label: '样本信息',
                                      style: collapseStyle,
                                      children: (
                                          <SampleList
                                              id={id}
                                              type={type}
                                              disabled={disabled}
                                              proposal_type={proposal_type}
                                              mixInfo={mixInfo}
                                              setMixInfo={setMixInfo}
                                          />
                                      ),
                                  },
                              ]
                            : []),
                    ]}
                />
            </Form>
        </div>
    );
};
export default Index;

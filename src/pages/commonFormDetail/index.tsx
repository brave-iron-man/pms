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
import LibIndexList from './libIndexList';
import OutsourceInfo from './outsourceInfo';
import request, { apiMap } from '@/server';
import { getNumThousandth, getAmountThousandth } from '@/utils/tools';
import {
    headerStyle,
    contractData,
    subProjectData,
    collapseStyle,
    getSubprojectTable,
    getOutsourceInfo,
    getAnalysisInfo,
    getSampleList,
    outsourceTypeMap,
} from './data';
import { getProposalData, excludeProposalFields } from './proposalInfo/data';
import { getAnalysisData, excludeAnalysisFields } from './analysisInfo/data';

/**
 * 页面开题单类型
 * 开题单类型：1-蛋白代谢、2-高通量、3-委外、4-仅分析、5-仅测序、6-基因工程、7-仅收费/重结算、11-外包测序、12-全外包、13-外包仅分析、8-终止订单开题（自产和委外一样）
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
    project_code?: string; // 子项目编号-针对仅收费
    disabled?: boolean; // true-已提交、false-待提交
    ordertaskIds?: string[]; // 订单任务id（入库单）
    storageCodes?: string[]; // 入库单编号
    isRedo?: boolean; // 开题待办-重结算和重生产
    analyzeTodoType?: number; // 0-自产、1-自产复制、2-委外
    proposalId?: string; // 开题单id
    proposalType?: number; // 开题单类型
    web_operate_type?: number;
    list?: () => void;
}

const Index = ({
    type = 'projectProposal',
    project_code,
    ordertaskIds = [],
    storageCodes = [],
    disabled = false,
    isRedo = true,
    analyzeTodoType = 0,
    proposalId,
    proposalType,
    web_operate_type,
    list,
}: Props) => {
    const [form] = Form.useForm();
    const [id, setId] = useState<string>(''); // 开题单id
    const [mixInfo, setMixInfo] = useState<ObjType[]>([]); // 混样关系表
    const [sampleData, setSampleData] = useState<ObjType>({ data: [], total: 0 }); // 样本数据
    const [proposalProjectInfo, setProposalProjectInfo] = useState<ObjType[]>([]); // 子项目列表
    const [proposal_type, setProposalType] = useState<number>(2); // 开题单类型
    const [pooled_analysis_ids, setPooledAnalysisIds] = useState<string>(''); // 合并分析项目开题单id
    const [isNeedGroup, setIsNeedGroup] = useState<boolean>(false); // 是否需要分组审核
    const [isCloud, setIsCloud] = useState<boolean>(false); // 是否上云
    const [proposalAnalysisId, setProposalAnalysisId] = useState<string>(''); // 开题分析id
    const [isOrderOutsource, setIsOrderOutsource] = useState<boolean>(false); // 终止订单-是否委外
    const [supportManLabel, setSupportManLabel] = useState<string>(''); // 支持人-名称
    const [openProposalCreditAmt, setOpenProposalCreditAmt] = useState<number>(0); // 可开题信用金额

    useEffect(() => {
        if (
            (type === 'projectProposal' || type === 'outsourceProjectProposal' || type === 'terminateOrderSettle') &&
            (ordertaskIds.length || proposalType)
        ) {
            genProposalInfo();
        }
    }, [...ordertaskIds, list]);

    useEffect(() => {
        if (proposalId) {
            setId(proposalId);
            getProposalInfo(proposalId);
        }
    }, [proposalId, list]);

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
            const {
                total_amount,
                total_collected_amount,
                sample_num,
                price,
                project_price,
                proposed_amount,
                open_proposal_amount,
                open_proposal_amt,
                ...rest
            } = data.contractInfo || {};

            // 分析待办和终止订单/开题不好给默认值-类型太多(分析待办-自产、自产复制、委外；终止-自产和委外)
            if (type === 'projectProposal') {
                data.proposalTask.proposal_type = proposalType ?? data.proposalTask.proposal_type?.value ?? 2;
            } else if (type === 'proposalAgency') {
                data.proposalTask.proposal_type = data.proposalTask.proposal_type?.value ?? 2;
            } else if (type === 'outsourceProjectProposal') {
                data.proposalTask.proposal_type = proposalType ?? data.proposalTask.proposal_type?.value ?? 12;
            } else {
                data.proposalTask.proposal_type = proposalType ?? data.proposalTask.proposal_type?.value;
            }

            const obj: ObjType = {};
            const now = dayjs();
            const proposal_time = data.proposalTask.proposal_time ? dayjs(data.proposalTask.proposal_time) : now;
            const analysis_start_time = data.proposalAnalysis.analysis_start_time
                ? dayjs(data.proposalAnalysis.analysis_start_time)
                : now;
            form.setFieldValue('proposal_time', proposal_time);
            form.setFieldValue('analysis_start_time', analysis_start_time);

            if (data.proposalTask.proposal_type === 7) {
                // if (data.proposalTask.proposal_type === 7 || data.proposalTask.proposal_type === 8) {
                // form.setFieldValue('project_cycle', '0');
                // form.setFieldValue('task_type', '仅收费');
                // form.setFieldValue('task_level', '无');
                // form.setFieldValue('proposal_finish_time', proposal_time.format('YYYY-MM-DD HH:mm:ss'));
                data.proposalTask.task_type = '仅收费';
                data.proposalTask.task_level = '无';
                data.proposalTask.project_cycle = '0';
                data.proposalTask.proposal_finish_time = proposal_time.format('YYYY-MM-DD HH:mm:ss');
            } else {
                const proposal_finish_time = dayjs(data.proposalTask.proposal_finish_time);
                const analysis_finish_time = dayjs(data.proposalAnalysis.analysis_finish_time);
                const task_cycle = proposal_finish_time.diff(proposal_time, 'day');
                const analysis_cycle = analysis_finish_time.diff(proposal_finish_time, 'day');
                if (data.proposalTask.proposal_finish_time) {
                    form.setFieldValue('task_cycle', task_cycle);
                    if (data.proposalAnalysis.analysis_finish_time) {
                        form.setFieldValue('analysis_cycle', analysis_cycle);
                        form.setFieldValue('audit_cycle', analysis_cycle);
                        form.setFieldValue('project_cycle', task_cycle + analysis_cycle);
                    }
                }
            }

            // 终止订单-委外
            if (type === 'terminateOrderSettle') {
                setIsOrderOutsource(!!data.proposalTask?.outsource_code);
                data.proposalTask.task_type = proposalType
                    ? outsourceTypeMap[proposalType]
                    : data.proposalTask.task_type;
                data.proposalTask.project_cycle = 0;
                data.proposalTask.task_level = '无';
                data.proposalTask.task_type = '终止结算';
                data.proposalTask.proposal_finish_time =
                    data.proposalTask.task_finish_time || proposal_time.format('YYYY-MM-DD HH:mm:ss');
            }

            const propsData = getProposalData({
                type,
                proposal_type: data.proposalTask.proposal_type,
                isRedo,
            });
            const analysisData = getAnalysisData({
                type,
                proposal_type: data.proposalTask.proposal_type,
                isRedo,
            });
            propsData.forEach((item: ObjType) => {
                if (!excludeProposalFields.includes(item.name)) {
                    let value = data.proposalTask[item.name];
                    if (item.name === 'node_flow') {
                        value = value?.value;
                    } else if (item.name.includes('amount')) {
                        value = value ?? 0;
                    }
                    obj[item.name] = value;
                }
            });
            analysisData.forEach((item: ObjType) => {
                if (!excludeAnalysisFields.includes(item.name)) {
                    let value = data.proposalAnalysis[item.name];
                    obj[item.name] = item.name.includes('amount') ? (value ?? 0) : value;
                }
            });
            setMixInfo(data.mixInfo);
            setProposalAnalysisId(data.proposalAnalysis?.id);
            setProposalProjectInfo(data.proposalProjectInfo);
            setProposalType(data.proposalTask.proposal_type);
            setPooledAnalysisIds(data.proposalAnalysis?.pooled_analysis_ids || '');
            setIsNeedGroup(data.proposalAnalysis?.need_group === 1);
            setIsCloud(data.proposalAnalysis?.is_cloud === 1);
            setOpenProposalCreditAmt(data.contractInfo.open_proposal_credit_amt ?? 0);

            form.setFieldsValue({
                ...obj,
                ...rest,
                total_amount: getAmountThousandth({ value: total_amount }),
                total_collected_amount: getAmountThousandth({
                    value: total_collected_amount,
                }),
                sample_num: getNumThousandth({ value: sample_num }),
                price: getNumThousandth({ value: price }),
                project_price: getAmountThousandth({ value: project_price }),
                proposed_amount: getAmountThousandth({ value: proposed_amount }),
                open_proposal_amount: getAmountThousandth({
                    value: open_proposal_amount,
                }),
                open_proposal_amt: getAmountThousandth({ value: open_proposal_amt }),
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
                outsource_amount: getAmountThousandth({
                    value: data.proposalTask?.outsource_amount,
                }),
                outsource_contract_code: data.proposalTask?.outsource_contract_code,
                name_cn: data.outsourceInfo?.name_cn,
                contact_name: data.outsourceInfo?.contact_name,
                address: data.outsourceInfo?.address,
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
                    isRedo={isRedo}
                    disabled={disabled}
                    sampleData={sampleData}
                    storageCodes={storageCodes}
                    proposal_type={proposal_type}
                    web_operate_type={web_operate_type}
                    proposalAnalysisId={proposalAnalysisId}
                    proposalProjectInfo={proposalProjectInfo}
                    pooled_analysis_ids={pooled_analysis_ids}
                    supportManLabel={supportManLabel}
                    list={list}
                />
            </HeaderDetail>
            <Form form={form} layout="vertical" wrapperCol={{ span: 23 }}>
                <Collapse
                    defaultActiveKey={['1', '2', '3', '4', '5', '6', '7']}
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
                                        analyzeTodoType,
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
                        ...(getOutsourceInfo({
                            type,
                            proposal_type,
                            analyzeTodoType,
                            isOrderOutsource,
                        })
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
                                    isOrderOutsource={isOrderOutsource}
                                    analyzeTodoType={analyzeTodoType}
                                    proposalProjectInfo={proposalProjectInfo}
                                    setSupportManLabel={setSupportManLabel}
                                    openProposalCreditAmt={openProposalCreditAmt}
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
                                              isOrderOutsource={isOrderOutsource}
                                              analyzeTodoType={analyzeTodoType}
                                              setIsNeedGroup={setIsNeedGroup}
                                              setIsCloud={setIsCloud}
                                              pooled_analysis_ids={pooled_analysis_ids}
                                              setPooledAnalysisIds={setPooledAnalysisIds}
                                          />
                                      ),
                                  },
                              ]
                            : []),
                        ...(getSampleList({ type, proposal_type, isRedo })
                            ? [
                                  {
                                      key: '6',
                                      label: '样本信息',
                                      style: collapseStyle,
                                      children: (
                                          <SampleList
                                              id={id}
                                              type={type}
                                              isRedo={isRedo}
                                              disabled={disabled}
                                              proposal_type={proposal_type}
                                              mixInfo={mixInfo}
                                              setMixInfo={setMixInfo}
                                              setSampleData={setSampleData}
                                          />
                                      ),
                                  },
                              ]
                            : []),
                        ...(getSampleList({ type, proposal_type, isRedo })
                            ? [
                                  {
                                      key: '6',
                                      label: '样本信息',
                                      style: collapseStyle,
                                      children: (
                                          <SampleList
                                              id={id}
                                              type={type}
                                              isRedo={isRedo}
                                              disabled={disabled}
                                              proposal_type={proposal_type}
                                              mixInfo={mixInfo}
                                              setMixInfo={setMixInfo}
                                              setSampleData={setSampleData}
                                          />
                                      ),
                                  },
                              ]
                            : []),
                        ...(proposal_type === 5
                            ? [
                                  {
                                      key: '7',
                                      label: '子文库Index信息',
                                      style: collapseStyle,
                                      children: (
                                          <LibIndexList id={id} disabled={disabled} ordertaskIds={ordertaskIds} />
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

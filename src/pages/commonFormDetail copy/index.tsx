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
 * 开题单类型：
 * 1-蛋白代谢、2-高通量、3-委外、4-仅分析、5-仅测序、6-基因工程、7-仅收费/重结算、
 * 11-外包测序、12-全外包、13-外包仅分析、8-终止订单开题（自产和委外一样）
 *
 * 重生产类型：
 * 高通量：1-重提重测、2-重扩重测、3-重建库重测、4-只补测
 * 蛋白代谢：5-重质谱上机搜库、6-重新搜库、7-重上机
 * 基因工程：1-重提重测、2-重扩重测、3-重建库重测、4-只补测、8-重定量、9-重提
 */
/**
 * 页面类型
 * 0-项目开题
 * 1-开题待办
 * 2-委外项目开题
 * 2-委外数据返回
 * 2-委外数据审核
 * 3-分析待办
 * 4-终止结算订单
 * 5-终止开题结算
 */
interface Props {
    project_code?: string; // 子项目编号-针对仅收费
    ordertaskIds?: string[]; // 订单任务id（入库单）
    proposalId?: string; // 开题单id
    proposal_type?: number; // 开题单类型-仅收费
    web_operate_type?: number; // 节点类型：项目开题-0 开题待办-1 委外项目开题-2 分析待办-3 终止订单-4 终止开题-5
    disabled?: boolean; // true-已提交、false-待提交
    storageCodes?: string[]; // 入库单编号
    isRedo?: boolean; // 开题待办-重结算和重生产
    analyzeTodoType?: number; // 0-自产、1-自产复制、2-委外
    list?: () => void;
}

const Index = ({
    project_code,
    ordertaskIds = [],
    storageCodes = [],
    disabled = false,
    isRedo = true,
    analyzeTodoType = 0,
    proposalId,
    proposal_type,
    web_operate_type,
    list,
}: Props) => {
    const [form] = Form.useForm();
    const [id, setId] = useState<string>(''); // 开题单id
    const [mixInfo, setMixInfo] = useState<ObjType[]>([]); // 混样关系表
    const [sampleData, setSampleData] = useState<ObjType>({ data: [], total: 0 }); // 样本数据
    const [proposalProjectInfo, setProposalProjectInfo] = useState<ObjType[]>([]); // 子项目列表
    const [proposalType, setProposalType] = useState<number>(2); // 开题单类型
    const [pooledAnalysisIds, setPooledAnalysisIds] = useState<string>(''); // 合并分析项目开题单id
    const [isNeedGroup, setIsNeedGroup] = useState<boolean>(false); // 是否需要分组审核
    const [isCloud, setIsCloud] = useState<boolean>(false); // 是否上云
    const [proposalAnalysisId, setProposalAnalysisId] = useState<string>(''); // 开题分析id
    const [isOrderOutsource, setIsOrderOutsource] = useState<boolean>(false); // 终止订单-是否委外
    const [supportManLabel, setSupportManLabel] = useState<string>(''); // 支持人-名称
    const [openProposalCreditAmt, setOpenProposalCreditAmt] = useState<number>(0); // 可开题信用金额
    const [webOperateType, setWebOperateType] = useState<number>(0);

    useEffect(() => {
        // 创建
        if (ordertaskIds.length || project_code) {
            genProposalInfo();
        }
    }, [ordertaskIds, list]);

    useEffect(() => {
        // 获取详情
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
            const now = dayjs();
            const obj: ObjType = {};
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
            // 页面节点类型
            data.proposalTask.web_operate_type = web_operate_type ?? data.proposalTask.web_operate_type;
            // 开题单类型
            data.proposalTask.proposal_type = proposal_type ?? data.proposalTask.proposal_type?.value;
            // 开题时间
            data.proposalTask.proposal_time = data.proposalTask.proposal_time
                ? dayjs(data.proposalTask.proposal_time)
                : now;
            data.proposalAnalysis.analysis_start_time = data.proposalAnalysis.analysis_start_time
                ? dayjs(data.proposalAnalysis.analysis_start_time)
                : now;

            // 项目开题
            if (data.proposalTask.web_operate_type === 0) {
                if (data.proposalTask.proposal_type === 7) {
                    // 仅收费
                    data.proposalTask.task_type = '仅收费';
                    data.proposalTask.task_level = '无';
                    data.proposalTask.proposal_cycle = 0;
                    data.proposalTask.credit_amount = 0;
                    data.proposalTask.proposal_finish_time = dayjs(data.proposalTask.proposal_time).format(
                        'YYYY-MM-DD HH:mm:ss'
                    );
                    // } else if (data.proposalTask.proposal_type === 4) {
                    // 仅分析-项目整体周期
                    // data.proposalAnalysis.project_cycle = data.proposalAnalysis.analysis_cycle;
                } else if ([2, 1, 6, 5].includes(data.proposalTask.proposal_type)) {
                    // 高通量、蛋白代谢、基因工程、仅测序-项目整体周期
                    if (!Number.isNaN(data.proposalTask.proposal_cycle + data.proposalAnalysis.analysis_cycle)) {
                        data.proposalAnalysis.project_cycle =
                            data.proposalTask.proposal_cycle + data.proposalAnalysis.analysis_cycle;
                    }
                }
            }

            setMixInfo(data.mixInfo);
            setProposalProjectInfo(data.proposalProjectInfo);
            setProposalAnalysisId(data.proposalAnalysis?.id);
            setProposalType(data.proposalTask.proposal_type);
            setWebOperateType(data.proposalTask.web_operate_type);
            setIsCloud(data.proposalAnalysis?.is_cloud === 1);
            setIsNeedGroup(data.proposalAnalysis?.need_group === 1);
            setPooledAnalysisIds(data.proposalAnalysis?.pooled_analysis_ids || '');
            setOpenProposalCreditAmt(data.contractInfo.open_proposal_credit_amt ?? 0);

            // form.setFieldsValue({
            //     ...obj,
            //     ...rest,
            //     total_amount: getAmountThousandth({ value: total_amount }),
            //     total_collected_amount: getAmountThousandth({ value: total_collected_amount }),
            //     sample_num: getNumThousandth({ value: sample_num }),
            //     price: getNumThousandth({ value: price }),
            //     project_price: getAmountThousandth({ value: project_price }),
            //     proposed_amount: getAmountThousandth({ value: proposed_amount }),
            //     open_proposal_amount: getAmountThousandth({ value: open_proposal_amount }),
            //     open_proposal_amt: getAmountThousandth({ value: open_proposal_amt }),
            //     fileInfo: data.fileInfo,
            //     need_group: data.proposalAnalysis?.need_group,
            //     group_info: data.proposalAnalysis?.group_info,
            //     is_group_audit: data.proposalAnalysis?.is_group_audit,
            //     is_cloud: data.proposalAnalysis?.is_cloud,
            //     cloud_auth: data.proposalAnalysis?.cloud_auth,
            //     cloud_system: data.proposalAnalysis?.cloud_system,
            //     pooled_analysis_codes: data.proposalAnalysis?.pooled_analysis_codes,
            //     outsource_path: data.proposalAnalysis?.outsource_path,
            //     outsource_auth: data.proposalAnalysis?.outsource_auth,
            //     outsource_allocation_path: data.proposalAnalysis?.outsource_allocation_path,
            //     analysis_remark: data.proposalAnalysis?.remark,
            //     outsource_amount: getAmountThousandth({ value: data.proposalTask?.outsource_amount }),
            //     outsource_contract_code: data.proposalTask?.outsource_contract_code,
            //     outsource_unit: data.outsourceInfo?.outsource_unit,
            //     outsource_contact: data.outsourceInfo?.outsource_contact,
            //     outsource_address: data.outsourceInfo?.outsource_address,
            // });
        } else {
            message.error(msg);
        }
    };

    return (
        <div className="detail-container">
            {/* <HeaderDetail title="开题单详情" containerStyle={headerStyle}>
                <Button
                    id={id}
                    type={type}
                    form={form}
                    isRedo={isRedo}
                    disabled={disabled}
                    sampleData={sampleData}
                    storageCodes={storageCodes}
                    proposal_type={proposalType}
                    web_operate_type={web_operate_type}
                    proposalAnalysisId={proposalAnalysisId}
                    proposalProjectInfo={proposalProjectInfo}
                    pooled_analysis_ids={pooledAnalysisIds}
                    supportManLabel={supportManLabel}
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
                                        proposal_type: proposalType,
                                        isRedo,
                                        analyzeTodoType,
                                    }) && (
                                        <SubprojectTable
                                            form={form}
                                            type={type}
                                            isRedo={isRedo}
                                            disabled={disabled}
                                            proposal_type={proposalType}
                                            proposalProjectInfo={proposalProjectInfo}
                                            setProposalProjectInfo={setProposalProjectInfo}
                                        />
                                    )}
                                </Fragment>
                            ),
                        },
                        ...(getOutsourceInfo({ type, proposal_type: proposalType, analyzeTodoType, isOrderOutsource })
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
                                    proposal_type={proposalType}
                                    isOrderOutsource={isOrderOutsource}
                                    analyzeTodoType={analyzeTodoType}
                                    proposalProjectInfo={proposalProjectInfo}
                                    setSupportManLabel={setSupportManLabel}
                                    openProposalCreditAmt={openProposalCreditAmt}
                                />
                            ),
                        },
                        ...(getAnalysisInfo({ type, proposal_type: proposalType })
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
                                              proposal_type={proposalType}
                                              isNeedGroup={isNeedGroup}
                                              isCloud={isCloud}
                                              isOrderOutsource={isOrderOutsource}
                                              analyzeTodoType={analyzeTodoType}
                                              setIsNeedGroup={setIsNeedGroup}
                                              setIsCloud={setIsCloud}
                                              pooled_analysis_ids={pooledAnalysisIds}
                                              setPooledAnalysisIds={setPooledAnalysisIds}
                                          />
                                      ),
                                  },
                              ]
                            : []),
                        ...(getSampleList({ type, proposal_type: proposalType, isRedo })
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
                                              proposal_type={proposalType}
                                              mixInfo={mixInfo}
                                              setMixInfo={setMixInfo}
                                              setSampleData={setSampleData}
                                          />
                                      ),
                                  },
                              ]
                            : []),
                    ]}
                />
            </Form> */}
        </div>
    );
};
export default Index;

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
import { headerStyle, collapseStyle, contractData, subProjectData } from './data';
import { getSubprojectTable } from './subprojectTable/data';
import { getProposalData } from './proposalInfo/data';
import { getAnalysisData } from './analysisInfo/data';
import { getOutsourceData } from './outsourceInfo/data';
import { getColumns } from './sampleList/data';

/**
 * 开题单类型：
 * 1-蛋白代谢、2-高通量、4-仅分析、5-仅测序、6-基因工程、7-仅收费/重结算、8-终止订单
 * 11-委外测序、12-全外包、13-委外仅分析、8-终止订单开题（自产和委外一样）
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
    isTag?: boolean; // 只允许在项目开题这块显示
    project_code?: string; // 子项目编号-针对仅收费
    ordertaskIds?: string[]; // 订单任务id（入库单）
    proposal_id?: string; // 开题单id
    proposal_type?: number; // 开题单类型
    web_operate_type?: number; // 节点类型：项目开题-0、开题待办-1、委外项目开题-2、分析待办-3、终止订单-4、终止开题-5
    disabled?: boolean; // true-已提交、false-待提交
    storageCodes?: string[]; // 入库单编号
    // isRedo?: boolean; // 开题待办和终止开题单-重结算和重生产
    outsourceType?: number; // 委外开题类型：1-委外开题、2-委外返回、3-委外审核
    // analyzeTodoType?: number; // 分析待办：1-自产、2-自产复制、3-委外
    // isOutsource?: boolean; // 终止订单-是否委外（自产和委外）
    list?: () => void;
}

const Index = ({
    isTag,
    // isRedo = false,
    project_code,
    proposal_id,
    proposal_type,
    // isOutsource,
    // analyzeTodoType,
    web_operate_type,
    outsourceType = 1,
    ordertaskIds = [],
    storageCodes = [],
    disabled = false,
    list,
}: Props) => {
    const [form] = Form.useForm();
    const [id, setId] = useState<string>(''); // 开题单id
    const [mixInfo, setMixInfo] = useState<ObjType[]>([]); // 混样关系表
    const [sampleData, setSampleData] = useState<ObjType>({ data: [], total: 0 }); // 样本数据
    const [proposalProjectInfo, setProposalProjectInfo] = useState<ObjType[]>([]); // 子项目列表
    const [proposalType, setProposalType] = useState<number | undefined>(undefined); // 开题单类型
    const [pooledAnalysisIds, setPooledAnalysisIds] = useState<string>(''); // 合并分析项目开题单id
    const [isNeedGroup, setIsNeedGroup] = useState<boolean>(false); // 是否需要分组审核
    const [isCloud, setIsCloud] = useState<boolean>(false); // 是否上云
    const [proposalAnalysisId, setProposalAnalysisId] = useState<string>(''); // 开题分析id
    const [supportManLabel, setSupportManLabel] = useState<string>(''); // 支持人-名称
    const [openProposalCreditAmt, setOpenProposalCreditAmt] = useState<number>(0); // 可开题信用金额
    const [webOperateType, setWebOperateType] = useState<number | undefined>(undefined);
    const [isRedo, setIsRedo] = useState<boolean>(false); // 开题待办和终止开题单-重结算和重生产
    const [isOutsource, setIsOutsource] = useState<boolean>(false); // 终止订单-是否委外（自产和委外）
    const [analyzeTodoType, setAnalyzeTodoType] = useState<number | undefined>(undefined); // 分析待办：1-自产、2-自产复制、3-委外
    const [productlineCode, setProductlineCode] = useState<string>(''); // 产品线编号
    const [projectTypeCount, setProjectTypeCount] = useState<number>(0); // 建库类型数量
    const [orderIds, setOrderIds] = useState<string>(''); // 订单id用于预览订单信息

    useEffect(() => {
        // 获取详情
        if (proposal_id) {
            setId(proposal_id);
            getProposalInfo(proposal_id);
        } else {
            // 创建
            genProposalInfo();
        }
    }, [list]);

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
                completed_amount,
                ...rest
            } = data.contractInfo || {};
            //  防止分析信息proposalAnalysis字段不存在
            if (!data.proposalAnalysis) {
                data.proposalAnalysis = {};
            }

            // 页面节点类型
            data.proposalTask.web_operate_type = web_operate_type ?? data.proposalTask.web_operate_type;
            // 开题单类型
            data.proposalTask.proposal_type = proposal_type ?? data.proposalTask.proposal_type?.value;
            // 开题时间
            data.proposalTask.proposal_time = data.proposalTask.proposal_time
                ? dayjs(data.proposalTask.proposal_time)
                : now;
            // 分析开始时间
            data.proposalAnalysis.analysis_start_time = data.proposalAnalysis.analysis_start_time
                ? dayjs(data.proposalAnalysis.analysis_start_time)
                : now;

            data.proposalTask.task_level = data.proposalTask.task_level ?? '无';

            if (data.proposalTask.proposal_type === 7) {
                // 项目开题-仅收费
                // 开题待办-重结算
                // 终止开题单-重结算
                data.proposalTask.proposal_cycle = 0;
                data.proposalTask.credit_amount = 0;
                // data.proposalTask.task_level = '无';
                data.proposalTask.task_type = '仅收费';
                data.proposalTask.proposal_finish_time = dayjs(data.proposalTask.proposal_time).format(
                    'YYYY-MM-DD HH:mm:ss',
                );
            } else if (data.proposalTask.proposal_type === 4) {
                // 项目开题-仅分析-项目整体周期
                // 开题待办-仅分析-项目整体周期
                // 分析待办-仅分析/复制仅分析-项目整体周期
                // 终止开题单-项目开题、开题待办、分析待办（自产和自产复制）-仅分析-项目整体周期
                data.proposalAnalysis.project_cycle = data.proposalAnalysis.analysis_cycle;
                data.proposalAnalysis.approval_cycle = data.proposalAnalysis.analysis_cycle ?? undefined;
            } else if ([2, 1, 6, 5, 11, 12, 13].includes(data.proposalTask.proposal_type)) {
                // 项目开题-高通量、蛋白代谢、基因工程、仅测序-项目整体周期
                // 开题待办-高通量、蛋白代谢、基因工程、仅测序-项目整体周期
                // 开题待办-重生产-高通量、蛋白代谢、基因工程-项目整体周期
                // 委外项目开题-全委外、委外测序、委外仅分析-项目整体周期
                // 分析待办-高通量、蛋白代谢、基因工程、仅测序、重生产(高通量、蛋白代谢、基因工程)、委外（全委外、委外测序、委外仅分析）-项目整体周期
                // 终止开题单-项目开题、开题待办、委外项目开题、委外数据返回、分析待办-项目整体周期
                if (!Number.isNaN(data.proposalTask.proposal_cycle + data.proposalAnalysis.analysis_cycle)) {
                    data.proposalAnalysis.project_cycle =
                        data.proposalTask.proposal_cycle + data.proposalAnalysis.analysis_cycle;
                }
                data.proposalAnalysis.approval_cycle = data.proposalAnalysis.analysis_cycle ?? undefined;
            }

            // 开题待办-重生产
            // 终止开题单-重生产
            // 分析待办-自产复制
            if (
                ([1, 5].includes(data.proposalTask.web_operate_type) &&
                    data.proposalTask.proposal_type !== 7 &&
                    isRedo) ||
                (data.proposalTask.web_operate_type === 3 && analyzeTodoType === 2)
            ) {
                data.proposalTask.proposal_amount = 0;
                data.proposalTask.increment_amount = 0;
                data.proposalTask.credit_amount = 0;
                data.proposalTask.total_proposal_amount = 0;
                data.proposalTask.actual_proposal_amount = 0;
                data.proposalTask.actual_total_proposal_amount = 0;
                if (isRedo) {
                    data.proposalAnalysis.analysis_amount = 0;
                }
            }
            // 分析待办-项目到期时间
            if (data.proposalTask.web_operate_type === 3) {
                data.proposalAnalysis.project_finish_time = data.proposalAnalysis.analysis_finish_time;
            }

            // 终止订单结算-自产
            if (data.proposalTask.web_operate_type === 4) {
                data.proposalTask.proposal_cycle = 0;
                data.proposalTask.credit_amount = 0;
                // data.proposalTask.task_level = '无';
                data.proposalTask.task_type = '终止结算';
                data.proposalTask.proposal_finish_time =
                    data.proposalTask.proposal_finish_time ||
                    dayjs(data.proposalTask.proposal_time).format('YYYY-MM-DD HH:mm:ss');
            }

            // 开题信息
            getProposalData({
                webOperateType: data.proposalTask.web_operate_type,
                proposalType: data.proposalTask.proposal_type,
                isRedo,
                outsourceType,
                analyzeTodoType,
                isOutsource,
            }).forEach((item: ObjType) => {
                obj[item.name] = item.name.endsWith('amount')
                    ? getAmountThousandth({ value: data.proposalTask[item.name] ?? 0 })
                    : (data.proposalTask[item.name]?.value ?? data.proposalTask[item.name]);
            });

            // 分析信息
            getAnalysisData({
                webOperateType: data.proposalTask.web_operate_type,
                proposalType: data.proposalTask.proposal_type,
                isRedo,
                outsourceType,
            }).forEach((item: ObjType) => {
                obj[item.name] = item.name.endsWith('amount')
                    ? getAmountThousandth({ value: data.proposalAnalysis[item.name] ?? 0 })
                    : data.proposalAnalysis[item.name];
            });

            setOrderIds(data.proposalTask?.order_ids);
            setProductlineCode(data.contractInfo?.productline_code);
            setMixInfo(data.mixInfo);
            setSupportManLabel(data.proposalTask.support_man || data.contractInfo?.support_man);
            setProposalProjectInfo(data.proposalProjectInfo);
            setProposalAnalysisId(data.proposalAnalysis?.id);
            setProposalType(data.proposalTask.proposal_type);
            setWebOperateType(data.proposalTask.web_operate_type);
            setIsCloud(data.proposalAnalysis?.is_cloud === 1);
            setIsNeedGroup(data.proposalAnalysis?.need_group === 1);
            setPooledAnalysisIds(data.proposalAnalysis?.pooled_analysis_ids || '');
            setOpenProposalCreditAmt(data.contractInfo.open_proposal_credit_amt ?? 0);
            setIsOutsource(data.proposalTask.is_outsource === 1);
            setIsRedo(['重生产', '重结算'].includes(data.proposalTask.exception_type));
            setAnalyzeTodoType(data.proposalTask.is_outsource === 1 ? 3 : data.proposalTask.is_copy === 1 ? 2 : 1);

            form.setFieldsValue({
                ...obj,
                ...rest,
                total_amount: getAmountThousandth({ value: total_amount }),
                total_collected_amount: getAmountThousandth({ value: total_collected_amount }),
                sample_num: getNumThousandth({ value: sample_num }),
                price: getNumThousandth({ value: price }),
                project_price: getAmountThousandth({ value: project_price }),
                proposed_amount: getAmountThousandth({ value: proposed_amount }),
                open_proposal_amount: getAmountThousandth({ value: open_proposal_amount }),
                completed_amount: getAmountThousandth({ value: completed_amount }),
                open_proposal_amt: getAmountThousandth({ value: open_proposal_amt }),
                fileInfo: data.fileInfo,
                is_group_audit: data.is_group_audit,
                groupOrderList: data.groupOrderList,
                need_group: data.proposalAnalysis?.need_group,
                is_cloud: data.proposalAnalysis?.is_cloud,
                cloud_auth: data.proposalAnalysis?.cloud_auth,
                cloud_system: data.proposalAnalysis?.cloud_system,
                pooled_analysis_codes: data.proposalAnalysis?.pooled_analysis_codes,
                outsource_path: data.proposalAnalysis?.outsource_path,
                outsource_auth: data.proposalAnalysis?.outsource_auth,
                outsource_allocation_path: data.proposalAnalysis?.outsource_allocation_path,
                analysis_remark: data.proposalAnalysis?.remark,
                outsource_amount: getAmountThousandth({ value: data.proposalTask?.outsource_amount }),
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
                    form={form}
                    isTag={isTag}
                    isRedo={isRedo!}
                    ordertaskIds={ordertaskIds}
                    disabled={disabled}
                    outsourceType={outsourceType}
                    analyzeTodoType={analyzeTodoType}
                    isOutsource={isOutsource}
                    sampleData={sampleData}
                    storageCodes={storageCodes}
                    proposalType={proposalType!}
                    webOperateType={webOperateType!}
                    proposalAnalysisId={proposalAnalysisId}
                    proposalProjectInfo={proposalProjectInfo}
                    pooled_analysis_ids={pooledAnalysisIds}
                    supportManLabel={supportManLabel}
                    productlineCode={productlineCode}
                    projectTypeCount={projectTypeCount}
                    list={list}
                />
            </HeaderDetail>
            <Form form={form} layout="vertical" wrapperCol={{ span: 24 }}>
                <Collapse
                    defaultActiveKey={['1', '2', '3', '4', '5', '6', '7']}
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
                                    {getSubprojectTable({
                                        webOperateType,
                                        isRedo,
                                        proposalType,
                                        analyzeTodoType,
                                    }) && (
                                        <SubprojectTable
                                            form={form}
                                            isRedo={isRedo}
                                            disabled={disabled}
                                            outsourceType={outsourceType}
                                            proposalType={proposalType}
                                            webOperateType={webOperateType}
                                            proposalProjectInfo={proposalProjectInfo}
                                            setProposalProjectInfo={setProposalProjectInfo}
                                        />
                                    )}
                                </Fragment>
                            ),
                        },
                        ...(getOutsourceData({
                            webOperateType,
                            proposalType,
                            outsourceType,
                            analyzeTodoType,
                            isOutsource,
                        }).length
                            ? [
                                  {
                                      key: '3',
                                      label: '委外信息',
                                      style: collapseStyle,
                                      children: (
                                          <OutsourceInfo
                                              disabled={disabled}
                                              outsourceType={outsourceType!}
                                              webOperateType={webOperateType!}
                                              proposalType={proposalType!}
                                              analyzeTodoType={analyzeTodoType!}
                                              isOutsource={isOutsource!}
                                          />
                                      ),
                                  },
                              ]
                            : []),
                        {
                            key: '4',
                            label: '开题信息',
                            style: collapseStyle,
                            children: !!getProposalData({
                                webOperateType,
                                proposalType,
                                isRedo,
                                outsourceType,
                                analyzeTodoType,
                                isOutsource,
                            }).length && (
                                <ProposalInfo
                                    form={form}
                                    orderIds={orderIds}
                                    webOperateType={webOperateType!}
                                    outsourceType={outsourceType!}
                                    isRedo={isRedo!}
                                    disabled={disabled}
                                    proposalType={proposalType!}
                                    isOutsource={isOutsource!}
                                    analyzeTodoType={analyzeTodoType!}
                                    proposalProjectInfo={proposalProjectInfo}
                                    setSupportManLabel={setSupportManLabel}
                                    openProposalCreditAmt={openProposalCreditAmt}
                                />
                            ),
                        },
                        ...(getAnalysisData({ webOperateType, proposalType, isRedo, outsourceType }).length
                            ? [
                                  {
                                      key: '5',
                                      label: '分析信息',
                                      style: collapseStyle,
                                      children: (
                                          <AnalysisInfo
                                              id={id}
                                              form={form}
                                              webOperateType={webOperateType!}
                                              outsourceType={outsourceType!}
                                              isRedo={isRedo!}
                                              disabled={disabled}
                                              proposalType={proposalType!}
                                              isNeedGroup={isNeedGroup}
                                              isCloud={isCloud}
                                              isOutsource={isOutsource!}
                                              analyzeTodoType={analyzeTodoType!}
                                              setIsNeedGroup={setIsNeedGroup}
                                              setIsCloud={setIsCloud}
                                              pooledAnalysisIds={pooledAnalysisIds}
                                              setPooledAnalysisIds={setPooledAnalysisIds}
                                          />
                                      ),
                                  },
                              ]
                            : []),
                        ...(getColumns({ webOperateType, proposalType }).length
                            ? [
                                  {
                                      key: '6',
                                      label: '样本信息',
                                      style: collapseStyle,
                                      children: (
                                          <SampleList
                                              id={id}
                                              webOperateType={webOperateType!}
                                              proposalType={proposalType!}
                                              outsourceType={outsourceType!}
                                              isRedo={isRedo!}
                                              disabled={disabled}
                                              mixInfo={mixInfo}
                                              setMixInfo={setMixInfo}
                                              setSampleData={setSampleData}
                                              setProjectTypeCount={setProjectTypeCount}
                                          />
                                      ),
                                  },
                              ]
                            : []),
                        // ...(proposalType === 5
                        //     ? [
                        //           {
                        //               key: '7',
                        //               label: '子文库Index信息',
                        //               style: collapseStyle,
                        //               children: (
                        //                   <LibIndexList id={id} disabled={disabled} ordertaskIds={ordertaskIds} />
                        //               ),
                        //           },
                        //       ]
                        //     : []),
                    ]}
                />
            </Form>
        </div>
    );
};
export default Index;

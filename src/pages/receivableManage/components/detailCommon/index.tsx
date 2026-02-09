import React, { useEffect, useState } from 'react';
import { Form, message, Spin } from 'antd';
import HeaderDetail from '@/components/headerDetail';
import Collapse from '@/components/collapse';
import WorkflowPreview from '@/components/workflowPreview';
import Button from './button';
import ApplyContent from './applyContent';
import TableComponent from './tableComponent';
import request, { apiMap } from '@/server';
import { getItem } from '@/utils/tools';
import { marginBottom, IProps, headerStyle, projectColumns, invoiceColumns } from './data';

const Index = (props: IProps) => {
    const [form] = Form.useForm();
    const [spinning, setSpinning] = useState<boolean>(false);
    const [contractData, setContractData] = useState<ObjType[]>([]);
    const [invoiceData, setInvoiceData] = useState<ObjType[]>([]);
    const [invoiceSelectedRowKeys, setInvoiceSelectedRowKeys] = useState<React.Key[]>([]);
    const [contractSelectedRowKeys, setContractSelectedRowKeys] = useState<React.Key[]>([]);
    const [contractIds, setContractIds] = useState<string[]>([]);
    const [saleNameInfo, setSaleNameInfo] = useState<ObjType>({});
    const [isEdit, setIsEdit] = useState<boolean>(false);

    useEffect(() => {
        setIsEdit(false);
        const { id, type, module, activeKey, workflow_node } = props;
        if (type === 'create') {
            form.resetFields();
            if (module === 'sale') {
                // 当遇到多个部门时取第一个值，产品要求的
                const { deptList = [], userInfo = {} } = getItem('userStore');
                form.setFieldsValue({
                    ...form.getFieldsValue(),
                    sale_id: userInfo?.id,
                    dept_name: deptList[0].name_cn,
                    // dept_name: deptList.length > 1 ? '' : deptList[0].name_cn,
                });
                setSaleNameInfo({
                    sale_name: userInfo.name_cn,
                    dept_name_id: deptList[0].id,
                    // dept_name_id: deptList.length > 1 ? '' : deptList[0].id,
                });
            }
        } else {
            badDebtApplyDetail(id);
        }

        // 根据审批流只有商务总监且是待办的可以修改
        if (id && workflow_node && type === 'review' && module === 'business' && activeKey === '0') {
            workflowNodePreview();
        }
    }, [props]);

    useEffect(() => {
        const arr: string[] = [];
        contractData.forEach((item: ObjType) => {
            if (item.invoice_rec_amount > 0) {
                arr.push(item.id || item.new_id);
            }
        });
        setContractIds(arr);
        if (!arr.length) {
            setInvoiceData([]);
            setInvoiceSelectedRowKeys([]);
        }
    }, [contractData]);

    // 获取申请单详情
    const badDebtApplyDetail = async (id = '') => {
        const { data, status, msg } = await request.get(apiMap.badDebtApplyDetail + id);
        if (status.value === 200) {
            form.setFieldsValue({
                application_code: data.p_baddebt.application_code,
                bad_debt_amount: data.p_baddebt.bad_debt_amount,
                dept_name: data.p_baddebt.dept_name,
                sale_id: data.p_baddebt.sale_id,
                reason: data.p_baddebt.reason,
                fileInfo: data.fileInfo,
            });
            const contractList: ObjType[] = [];
            const invoiceList: ObjType[] = [];
            data.p_baddebt_contract.forEach((item: ObjType) => {
                if ((props.type === 'apply' || props.type === 'create') && props.activeKey === '0') {
                    const obj: ObjType = { id: item.p_baddebt_contract.id };
                    projectColumns.slice(1).forEach((col) => {
                        const value = col?.props?.tableName
                            ? item[col.props.tableName][col.alias || col.dataIndex]
                            : item[col.dataIndex];
                        obj[col.dataIndex] = value;
                        // obj[col.dataIndex] = value?.value ?? value;
                    });
                    contractList.push(obj);
                } else {
                    contractList.push(item.p_baddebt_contract);
                }
            });

            data.p_baddebt_invoice.forEach((item: ObjType) => {
                if ((props.type === 'apply' || props.type === 'create') && props.activeKey === '0') {
                    const obj: ObjType = { id: item.p_baddebt_invoice.id };
                    invoiceColumns.slice(1).forEach((col) => {
                        if (col.dataIndex === 'bad_debt_amount') {
                            obj.bad_debt_amount =
                                item.p_baddebt_invoice.bad_debt_amount ?? item.p_baddebt_invoice.rec_amount;
                        } else if (col.dataIndex === 'contract_code') {
                            obj.contract_code = item.p_baddebt_invoice.contract_code;
                        } else {
                            const value = item[col.props.tableName][col.alias || col.dataIndex];
                            obj[col.dataIndex] = value;
                            // obj[col.dataIndex] = value?.value ?? value;
                        }
                    });
                    invoiceList.push(obj);
                } else {
                    const value = item.p_baddebt_invoice.bad_debt_amount ?? item.p_baddebt_invoice.rec_amount;
                    item.p_baddebt_invoice.bad_debt_amount = value;
                    invoiceList.push(item.p_baddebt_invoice);
                }
            });
            setContractData(contractList);
            setInvoiceData(invoiceList);
            setSaleNameInfo({
                sale_name: data.p_baddebt.sale_name,
                dept_name_id: data.p_baddebt.dept_name_id,
            });
        } else {
            message.error(msg);
        }
    };

    // 审批数据
    const workflowNodePreview = () => {
        request
            .post(apiMap.workflowNodePreview + `?random=${Math.random()}`, {
                businessId: props.id,
                workflowId: props.workflow_node,
                userId: getItem('userStore')?.userInfo?.id,
            })
            .then(({ code, msg, data }: ObjType) => {
                if (code === 200) {
                    const { userInfo = {} } = getItem('userStore');
                    // 流程固定死的第四个节点是商务总监，所有只要判断第三个节点是否通过或跳过且第四个节点在待审核
                    setIsEdit(
                        (data[0][2].state === 2 || data[0][2].state === 4) &&
                            data[0][3].state === 0 &&
                            userInfo.name_cn === data[0][3].deal_user_name,
                    );
                } else {
                    message.error(msg);
                }
            })
            .catch(() => {});
    };

    return (
        <Spin spinning={spinning}>
            <div className="detail-container">
                <WorkflowPreview business_id={props.id!} workflow_id={props.workflow_node!} />
                <HeaderDetail
                    title={`坏账${props.type === 'review' ? '审核' : '申请'}详情`}
                    containerStyle={headerStyle}
                >
                    <Button
                        {...props}
                        form={form}
                        setSpinning={setSpinning}
                        contractData={contractData}
                        invoiceData={invoiceData}
                        saleNameInfo={saleNameInfo}
                        badDebtApplyDetail={badDebtApplyDetail}
                    />
                </HeaderDetail>
                <Collapse
                    defaultActiveKey={['1', '2', '3']}
                    items={[
                        {
                            key: '1',
                            label: '申请内容',
                            children: (
                                <ApplyContent
                                    form={form}
                                    module={props.module}
                                    type={props.type}
                                    activeKey={props.activeKey}
                                    setSaleNameInfo={setSaleNameInfo}
                                    setContractSelectedRowKeys={setContractSelectedRowKeys}
                                    setInvoiceSelectedRowKeys={setInvoiceSelectedRowKeys}
                                    setContractData={setContractData}
                                    setInvoiceData={setInvoiceData}
                                />
                            ),
                            style: marginBottom,
                        },
                        ...(contractIds.length
                            ? [
                                  {
                                      key: '2',
                                      label: '坏账项目列表',
                                      children: (
                                          <TableComponent
                                              form={form}
                                              isEdit={isEdit}
                                              type={props.type}
                                              tableType="project"
                                              ids={contractIds}
                                              activeKey={props.activeKey}
                                              contractData={contractData}
                                              invoiceData={invoiceData}
                                              setContractData={setContractData}
                                              setInvoiceData={setInvoiceData}
                                              selectedRowKeys={contractSelectedRowKeys}
                                              setSelectedRowKeys={setContractSelectedRowKeys}
                                              scroll={{ x: 6200, y: 600 }}
                                          />
                                      ),
                                      style: marginBottom,
                                  },
                                  {
                                      key: '3',
                                      label: '发票坏账列表',
                                      children: (
                                          <TableComponent
                                              form={form}
                                              isEdit={isEdit}
                                              type={props.type}
                                              tableType="invoice"
                                              ids={contractIds}
                                              activeKey={props.activeKey}
                                              contractData={contractData}
                                              invoiceData={invoiceData}
                                              setContractData={setContractData}
                                              setInvoiceData={setInvoiceData}
                                              selectedRowKeys={invoiceSelectedRowKeys}
                                              setSelectedRowKeys={setInvoiceSelectedRowKeys}
                                              scroll={{ x: 1000, y: 600 }}
                                          />
                                      ),
                                  },
                              ]
                            : [
                                  {
                                      key: '2',
                                      label: '坏账项目列表',
                                      children: (
                                          <TableComponent
                                              form={form}
                                              isEdit={isEdit}
                                              type={props.type}
                                              tableType="project"
                                              ids={contractIds}
                                              activeKey={props.activeKey}
                                              contractData={contractData}
                                              invoiceData={invoiceData}
                                              setContractData={setContractData}
                                              setInvoiceData={setInvoiceData}
                                              selectedRowKeys={contractSelectedRowKeys}
                                              setSelectedRowKeys={setContractSelectedRowKeys}
                                              scroll={{ x: 6120, y: 600 }}
                                          />
                                      ),
                                      style: marginBottom,
                                  },
                              ]),
                    ]}
                />
            </div>
        </Spin>
    );
};
export default Index;

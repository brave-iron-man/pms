import React, {useCallback, useEffect, useMemo, useState} from "react";
import {BaseTabs} from "@/uiComponents";
import request, {apiMap} from "@/server";
import Table from "@/components/table";
import {useLoading} from "@/hooks";
import BaseModalButton from "@/components/baseModalButton";
import ApprovedModalButton from "./approvedModalButton";
import Email from "./email";
import {columns} from "./data";
import {getPermission} from "@/utils/tools";

const Index = () => {
    const [activeKey, setActiveKey] = useState<string>("1");
    const [loading, withLoading] = useLoading();
    const [dataSource, setDataSource] = useState<ObjType[]>([]);
    const [listData, setListData] = useState<TableListType>();
    const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
    const [pagesObj, setPagesObj] = useState<PageSizeType>({
        page: 1,
        size: 100,
    });
    const [selectedRows, setSelectedRows] = useState<ObjType[]>([]);
    const [requestParams, setRequestParams] = useState<ObjType>({
        pl_operaterecord: {
            operate_time: {
                order_type: "DESC",
            },
        },
    });

    // 待提交列表
    const getReviewList = useCallback(async () => {
        try {
            const res = await request.post(apiMap.qualityList + activeKey, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestParams,
            });
            const {status, data} = res;
            if (status.value === 200) {
                console.log(data);
                const dataArr = data.result.map((item: ObjType) => {
                    // 安全获取嵌套对象属性，添加空值检查和默认值
                    const o_ordertask = item.o_ordertask || {};
                    const l_sampleorder = item.l_sampleorder || {};
                    const m_product = item.m_product || {};
                    const m_outsource = item.m_outsource || {};
                    const pl_operaterecord = item.pl_operaterecord || {};
                    const l_outorder = item.l_outorder || {};

                    return {
                        id: o_ordertask.id || "",
                        storage_code: o_ordertask.storage_code || "",
                        contract_code: item.m_contract?.contract_code,
                        project_code: item.m_project?.project_code,
                        customer_name: item.m_contact?.name_cn,
                        sale_man: item.m_contract.sale_man,
                        sale_dept: item.m_contract.sale_dept,
                        total_num: l_sampleorder.total_num || 0,
                        finish_num: l_sampleorder.total_num || 0,
                        product_name: item.m_product?.name_cn,
                        outsource_name: item.m_outsource?.name_cn,
                        contact_name: m_outsource.contact_name || "",
                        operate_user_name: pl_operaterecord.operate_user_name || "",
                        operate_remark: pl_operaterecord.operate_remark || "",
                        operate_time: pl_operaterecord.operate_time || "",
                        is_send: o_ordertask.is_send || 0,
                        detection_time: o_ordertask.detection_time || "",
                        result: o_ordertask.result || "",
                        out_send_time: l_outorder.out_send_time || "",
                        out_express_code: l_outorder.out_express_code || "",
                        order_id: item.l_sampleorder?.id,
                        out_contract_code: o_ordertask?.out_contract_code || "",
                    };
                });
                setDataSource(dataArr);
                setListData(data);
            }
        } catch (err) {
            console.log(err);
        }
    }, [pagesObj, requestParams, activeKey]);

    const tabChange = useCallback((key: string) => {
        setActiveKey(key);
        setRequestParams({});
        setSelectedRowKeys([]);
        setSelectedRows([]);
        setPagesObj({
            page: 1,
            size: 100,
        });
    }, []);

    const onSelectChange = (
        selectedRowKeys: any,
        selectedRowDatas: ObjType[],
    ) => {
        setSelectedRowKeys(selectedRowKeys);
        setSelectedRows(selectedRowDatas);
    };

    const downloadList = async () => {
        try {
            const {status, data} = await request.post(apiMap.qualityExport, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestParams,
            });
            if (status.value === 200) {
                window.open(data.url, "_self");
            }
        } catch (err) {
            console.log(err);
        }
    };

    const tabItems = useMemo(() => {
        return [
            {
                key: "1",
                label: "待审核",
                children: (
                    <Table
                        style={{marginTop: "20px"}}
                        columns={columns("1")}
                        loading={loading}
                        listData={listData}
                        pageSize={pagesObj}
                        onRefresh={getReviewList}
                        onDownload={downloadList}
                        requestParams={requestParams}
                        setRequestParams={setRequestParams}
                        paginationPosition={"bottom"}
                        dataSource={dataSource}
                        scroll={{x: 1800, y: screen.availHeight - 480}}
                        rowSelection={{
                            selectedRowKeys: selectedRowKeys,
                            onChange: onSelectChange,
                        }}
                        setPagesObj={setPagesObj}
                    >
                        {getPermission(
                            "pms_operation_outsourcing_order_quality_approve",
                        ) && (
                            <ApprovedModalButton
                                ids={selectedRowKeys}
                                refreshList={getReviewList}
                                resetKeys={() => setSelectedRowKeys([])}
                            />
                        )}

                        {getPermission("pms_operation_outsourcing_order_quality_send") && (
                            <Email
                                selectedRowKeys={selectedRowKeys}
                                list={getReviewList}
                            />
                        )}

                        {getPermission(
                            "pms_operation_outsourcing_order_quality_terminate",
                        ) && (
                            <BaseModalButton
                                buttonType={"danger"}
                                buttonName={"终止并结算"}
                                buttonIcon={"icon-delete"}
                                modalTitleIcon={"icon-r_termination"}
                                modalTitle={"终止并结算操作"}
                                modalText={"确定要终止并结算该单据吗？"}
                                requestUrl={apiMap.qualitySettle}
                                is_remark={true}
                                inputField={"remark"}
                                refreshList={getReviewList}
                                selectedKeys={selectedRowKeys}
                                operateText={"终止并结算"}
                                resetKeys={() => setSelectedRowKeys([])}
                            />
                        )}
                    </Table>
                ),
            },
            {
                key: "2",
                label: "已审核",
                children: (
                    <Table
                        style={{marginTop: "20px"}}
                        columns={columns("2")}
                        loading={loading}
                        listData={listData}
                        pageSize={pagesObj}
                        onRefresh={getReviewList}
                        requestParams={requestParams}
                        setRequestParams={setRequestParams}
                        paginationPosition={"bottom"}
                        dataSource={dataSource}
                        scroll={{x: 1800, y: screen.availHeight - 480}}
                        rowSelection={{
                            selectedRowKeys: selectedRowKeys,
                            onChange: onSelectChange,
                        }}
                        setPagesObj={setPagesObj}
                    >
                        {getPermission("pms_operation_outsourcing_order_quality_email") && (
                            <Email
                                buttonIcon="icon-mailing"
                                buttonText="发送邮件"
                                title="发送邮件"
                                okText="发送邮件"
                                isNeedSubmitButton={false}
                                selectedRowKeys={selectedRowKeys}
                                list={getReviewList}
                            />
                        )}
                    </Table>
                ),
            },
            {
                key: "3",
                label: "已终止",
                children: (
                    <Table
                        style={{marginTop: "20px"}}
                        columns={columns("3")}
                        loading={loading}
                        listData={listData}
                        pageSize={pagesObj}
                        onRefresh={getReviewList}
                        requestParams={requestParams}
                        setRequestParams={setRequestParams}
                        paginationPosition={"bottom"}
                        dataSource={dataSource}
                        scroll={{x: 1800, y: screen.availHeight - 480}}
                        rowSelection={{
                            selectedRowKeys: selectedRowKeys,
                            onChange: onSelectChange,
                        }}
                        setPagesObj={setPagesObj}
                    />
                ),
            },
        ];
    }, [
        dataSource,
        columns,
        loading,
        setPagesObj,
        getReviewList,
        selectedRowKeys,
        pagesObj,
        listData,
    ]);

    useEffect(() => {
        withLoading(getReviewList());
    }, [pagesObj, requestParams]);

    return (
        <div className="global-container">
            <BaseTabs
                activeKey={activeKey}
                onChange={tabChange}
                items={tabItems}
            />
        </div>
    );
};

export default Index;

import React, {
    Fragment,
    useCallback,
    useEffect,
    useMemo,
    useState,
} from "react";
import {message, Popover} from "antd";
import {BaseButton, BaseTabs} from "@/uiComponents";
import request, {apiMap} from "@/server";
import Table from "@/components/table";
import {useLoading} from "@/hooks";
import {tabsStore, proposalManageStore} from "@/stores";
import ButtonModal from "./buttonModal";
import ChaingProjectButton from "./chaingProjectButton";
import ChargeProposalButton from "./chargeProposalButton";
import BackOrderButton from "./backOrderButton";
import ProposalButton from "./proposalButton";
import TagModal from "./tagModal";
import CancelTagModal from "./cancelTagModal";
import {columns, tagLevelMap} from "./data";
import {getPermission} from "@/utils/tools";
import DeleteButton from "./deleteButton";

const Index = () => {
    const {addTabKeys} = tabsStore;
    const {setProjectProposal} = proposalManageStore;
    const [activeKey, setActiveKey] = useState<string>("1");
    const [loading, withLoading] = useLoading();
    const [dataSource, setDataSource] = useState<ObjType[]>([]);
    const [listData, setListData] = useState<TableListType>();
    const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
    const [selectedRows, setSelectedRows] = useState<ObjType[]>([]);
    const [pagesObj, setPagesObj] = useState<PageSizeType>({
        page: 1,
        size: 100,
    });
    const [requestParams, setRequestParams] = useState<ObjType>({
        pl_operaterecord: {
            tab_status: {
                value: 100,
                is_null: -1,
                is_precision: 1,
            },
            operate_time: {
                order_type: "DESC",
            },
        },
    });

    const requestData = useMemo(() => {
        const values = JSON.parse(JSON.stringify(requestParams));
        if (values?.m_productline?.productline_name) {
            values.m_productline["name_cn"] = values.m_productline.productline_name;
            delete values.m_productline.productline_name;
        }
        if (values?.m_product?.product_name) {
            values.m_product["name_cn"] = values.m_product.product_name;
            delete values.m_product.product_name;
        }
        if (values?.m_contact?.customer_name) {
            values.m_contact["name_cn"] = values.m_contact.customer_name;
            delete values.m_contact.customer_name;
        }
        return values;
    }, [requestParams]);

    const getProjectList = useCallback(async () => {
        try {
            const res = await request.post(apiMap.proposalPage, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestData,
            });
            const {status, data} = res;
            if (status.value === 200) {
                const dataArr = data.result.map((item: ObjType) => {
                    return {
                        task_id: item.o_ordertask.id,
                        order_id: item.o_ordertask.order_id,
                        id: item.pl_operaterecord.id,
                        storage_code: item.o_ordertask.storage_code,
                        tag_content: getContent(
                            item.o_ordertask.tag_content,
                            item.o_ordertask?.tag_level?.value,
                        ),
                        contract_code: item.m_contract.contract_code,
                        name_cn: item.m_contract.name_cn,
                        project_code: item.l_sampleorder.project_code,
                        customer_name: item.m_contact.name_cn,
                        sale_man: item.m_contract.sale_man,
                        sale_dept: item.m_contract.sale_dept,
                        total_num: item.l_sampleorder.total_num,
                        sample_num: item.o_ordertask.sample_num,
                        proposal_finish_num: item.o_ordertask.proposal_finish_num,
                        result: item.o_ordertask.result,
                        detection_time: item.o_ordertask.detection_time,
                        is_topspeed: item.l_sampleorder.is_topspeed,
                        product_name: item.m_product.name_cn,
                        productline_name: item.m_productline.name_cn,
                        order_type: item.l_sampleorder.order_type,
                        node_flow: item.m_product.node_flow,
                        seq_type: item.m_product.seq_type,
                        seq_machine: item.m_product.seq_machine,
                        un_proposal_num: item.o_ordertask.un_proposal_num,
                        pms_proj_type_dict: item.pms_proj_type_dict,
                        analysis_type: item.m_product_relation.analysis_type,
                        operate_user_name: item.pl_operaterecord.operate_user_name,
                        operate_remark: item.pl_operaterecord.operate_remark,
                        operate_time: item.pl_operaterecord.operate_time,
                        source_tab_status: item.pl_operaterecord?.source_tab_status?.label,
                        task_platform: item.o_ordertask?.task_platform,
                        proposal_codes: getProposalCodes(
                            item.o_ordertask.proposal_codes,
                            item.o_ordertask.proposal_ids,
                        ),
                    };
                });
                setSelectedRowKeys([]);
                setSelectedRows([]);
                setDataSource(dataArr);
                setListData(data);
            }
        } catch (err) {
            console.log(err);
        }
    }, [activeKey, pagesObj, requestParams]);

    const getPreProjectList = async () => {
        try {
            const res = await request.post(apiMap.getPreProposalList, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestData,
            });
            const {status, data} = res;
            if (status.value === 200) {
                const dataArr = data.result.map((item: ObjType) => {
                    return {
                        id: item.o_proposaltask.id,
                        exception_type: item.p_proposaltodo.exception_type,
                        contract_num: item.o_proposaltask.contract_num,
                        sub_project_code: item.o_proposaltask.sub_project_code,
                        storage_codes: item.o_proposaltask.storage_codes,
                        task_code: item.o_proposaltask?.task_code,
                        name_cn: item.m_contract.name_cn,
                        sale_man: item.m_contract.sale_man,
                        sale_dept: item.m_contract.sale_dept,
                        sample_num: item.o_proposaltask.sample_num,
                        task_level: item.o_proposaltask.task_level,
                        project_status: item.project_status,
                        product_name: item.m_product.name_cn,
                        sign_type: item.m_contract.sign_type,
                        total_amount: item.m_contract.total_amount,
                        proposal_amount: item.o_proposaltask.proposal_amount,
                        credit_amount: item.o_proposaltask.credit_amount,
                        operate_user_name: item.pl_operaterecord.operate_user_name,
                        operate_time: item.pl_operaterecord.operate_time,
                        deal_time: item.p_proposaltodo.deal_time,
                        return_status: item.m_contract.return_status?.label,
                        project_price: item.m_project.project_price,
                        customer_name: item.m_contact.name_cn,
                        total_collected_amount: item.m_contract.total_collected_amount,
                    };
                });
                setSelectedRowKeys([]);
                setSelectedRows([]);
                setDataSource(dataArr);
                setListData(data);
            }
        } catch (err) {
            console.log(err);
        }
    };

    const downloadList = async () => {
        try {
            const {status, data} = await request.post(
                activeKey === "3"
                    ? apiMap.preProposalListExport
                    : apiMap.proposalPageExport,
                {
                    page: pagesObj.page,
                    page_size: pagesObj.size,
                    data_params: requestData,
                },
            );
            if (status.value === 200) {
                window.open(data.url, "_self");
            }
        } catch (err) {
            console.log(err);
        }
    };

    const getContent = (content: string, level: string) => {
        return (
            <Popover content={content}>
                <span style={{color: tagLevelMap[level]}}>{content}</span>
            </Popover>
        );
    };
    const getProposalCodes = (proposalCodes: string, proposalIds: string) => {
        const codes = proposalCodes?.split(";") || [];
        const ids = proposalIds?.split(";") || [];
        const arr = codes.map((item, i) => (
            <div style={{color: "#1677ff"}}>
                <a
                    key={item}
                    onClick={(e) => {
                        e.preventDefault();
                        setProjectProposal({
                            disabled: true,
                            proposal_id: ids[i],
                        });
                        addTabKeys("projectProposalDetail");
                    }}
                >
                    {item}
                </a>
                {codes.length - 1 === i ? "" : ";"}
            </div>
        ));
        return (
            <Popover content={<Fragment>{arr}</Fragment>}>
                <a
                    style={{
                        display: "inline-block",
                        width: "100%",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                    }}
                >
                    {proposalCodes?.replace(/;/g, "; ")}
                </a>
            </Popover>
        );
    };

    const tabChange = useCallback((key: string) => {
        const TAB_MAP: ObjType = {
            "1": 100,
            "2": 101,
            "3": 104,
            "4": 102,
            "5": 103,
        };
        setActiveKey(key);
        setRequestParams({});
        setSelectedRowKeys([]);
        setSelectedRows([]);
        setPagesObj({
            page: 1,
            size: 100,
        });
        setRequestParams({
            pl_operaterecord: {
                tab_status: {
                    value: TAB_MAP[key],
                    is_null: -1,
                    is_precision: 1,
                },
                operate_time: {
                    order_type: "DESC",
                },
            },
        });
    }, []);

    const onSelectChange = useCallback(
        (selectedRowKeys: any, selectedRows: any) => {
            setSelectedRows(selectedRows);
            setSelectedRowKeys(selectedRowKeys);
        },
        [],
    );

    const tabItems = [
        {
            key: "1",
            label: "待开题",
            children: (
                <Table
                    style={{marginTop: "20px"}}
                    columns={columns("1")}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getProjectList}
                    onDownload={downloadList}
                    requestParams={requestParams}
                    setRequestParams={setRequestParams}
                    paginationPosition={"bottom"}
                    dataSource={dataSource}
                    scroll={{x: 3450, y: screen.availHeight - 480}}
                    rowSelection={{
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                >
                    {getPermission("pms_operation_proposal_task_project_start") && (
                        <ProposalButton
                            selectedRows={selectedRows}
                            tab_status={100}
                            list={getProjectList}
                        />
                    )}

                    {getPermission("pms_operation_proposal_task_project_terminate") && (
                        <ButtonModal
                            buttonType={"danger"}
                            buttonName={"终止并结算"}
                            buttonIcon={"icon-termination"}
                            modalTitleIcon={"icon-r_termination"}
                            modalTitle={"终止并结算"}
                            modalText={"确定对单据进行终止并结算吗？"}
                            requestUrl={apiMap.finishOrderTask}
                            is_remark={true}
                            inputField={"remark"}
                            refreshList={getProjectList}
                            selectedKeys={selectedRows.map((item) => item.task_id)}
                            operateText={"终止并结算"}
                            resetKeys={() => setSelectedRowKeys([])}
                        />
                    )}

                    {getPermission("pms_operation_proposal_task_project_change") && (
                        <ChaingProjectButton
                            ids={selectedRows.map((item) => item.task_id)}
                            resetKeys={() => setSelectedRowKeys([])}
                            refreshList={getProjectList}
                        />
                    )}

                    {getPermission("pms_operation_proposal_task_project_charge_only") && (
                        <ChargeProposalButton
                            ids={selectedRows.map((item) => item.task_id)}
                            resetKeys={() => setSelectedRowKeys([])}
                            refreshList={getProjectList}
                        />
                    )}

                    {getPermission("pms_operation_proposal_task_project_reject") && (
                        <BackOrderButton
                            selectedKeys={selectedRows.map((item) => item.task_id)}
                            resetKeys={() => setSelectedRowKeys([])}
                            refreshList={getProjectList}
                            requestUrl={apiMap.back2OrderTask}
                        />
                    )}
                    {getPermission("pms_operation_proposal_task_project_addTag") && (
                        <TagModal
                            selectedRows={selectedRows}
                            list={getProjectList}
                        />
                    )}
                    {getPermission("pms_operation_proposal_task_project_cancelTag") && (
                        <CancelTagModal
                            selectedRows={selectedRows}
                            list={getProjectList}
                        />
                    )}
                </Table>
            ),
        },
        {
            key: "2",
            label: "部分开题",
            children: (
                <Table
                    style={{marginTop: "20px"}}
                    columns={columns("2")}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getProjectList}
                    onDownload={downloadList}
                    requestParams={requestParams}
                    setRequestParams={setRequestParams}
                    paginationPosition={"bottom"}
                    dataSource={dataSource}
                    rowSelection={{
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                    scroll={{x: 4070, y: screen.availHeight - 480}}
                >
                    {getPermission("pms_operation_proposal_task_project_start") && (
                        <ProposalButton
                            selectedRows={selectedRows}
                            tab_status={101}
                            list={getProjectList}
                        />
                    )}

                    {getPermission("pms_operation_proposal_task_project_terminate") && (
                        <ButtonModal
                            buttonType={"danger"}
                            buttonName={"终止并结算"}
                            buttonIcon={"icon-termination"}
                            modalTitleIcon={"icon-r_termination"}
                            modalTitle={"终止并结算"}
                            modalText={"确定对单据进行终止并结算吗？"}
                            requestUrl={apiMap.finishOrderTask}
                            is_remark={true}
                            inputField={"remark"}
                            refreshList={getProjectList}
                            selectedKeys={selectedRows.map((item) => item.task_id)}
                            operateText={"终止并结算"}
                            resetKeys={() => setSelectedRowKeys([])}
                        />
                    )}
                    <DeleteButton
                        buttonType={"danger"}
                        buttonName={"删除"}
                        buttonIcon={"icon-del3"}
                        modalTitleIcon={"icon-del3"}
                        modalTitle={"删除"}
                        modalText={"确定对单据进行删除吗？"}
                        requestUrl={apiMap.deleteOrderTask}
                        refreshList={getProjectList}
                        selectedKeys={selectedRows.map((item) => item.task_id)}
                        resetKeys={() => setSelectedRowKeys([])}
                    />
                    {getPermission("pms_operation_proposal_task_project_addTag") && (
                        <TagModal
                            selectedRows={selectedRows}
                            list={getProjectList}
                        />
                    )}
                    {getPermission("pms_operation_proposal_task_project_cancelTag") && (
                        <CancelTagModal
                            selectedRows={selectedRows}
                            list={getProjectList}
                        />
                    )}
                </Table>
            ),
        },
        {
            key: "3",
            label: "预开题",
            children: (
                <Table
                    style={{marginTop: "20px"}}
                    columns={columns("3")}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getPreProjectList}
                    onDownload={downloadList}
                    requestParams={requestParams}
                    setRequestParams={setRequestParams}
                    paginationPosition={"bottom"}
                    dataSource={dataSource}
                    rowSelection={{
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                    scroll={{x: 3580, y: screen.availHeight - 480}}
                >
                    {getPermission("pms_operation_proposal_task_project_terminate") && (
                        <ButtonModal
                            buttonType={"danger"}
                            buttonName={"终止并结算"}
                            buttonIcon={"icon-termination"}
                            modalTitleIcon={"icon-r_termination"}
                            modalTitle={"终止并结算"}
                            modalText={"确定对单据进行终止并结算吗？"}
                            requestUrl={apiMap.finishPreProposalTask}
                            is_remark={true}
                            inputField={"remark"}
                            refreshList={getPreProjectList}
                            selectedKeys={selectedRowKeys}
                            operateText={"终止并结算"}
                            resetKeys={() => setSelectedRowKeys([])}
                        />
                    )}
                    {getPermission("pms_operation_proposal_task_project_reject") && (
                        <BackOrderButton
                            selectedKeys={selectedRowKeys}
                            resetKeys={() => setSelectedRowKeys([])}
                            requestUrl={apiMap.backToProposalTask}
                            refreshList={getPreProjectList}
                        />
                    )}
                    <BaseButton
                        type={"primary"}
                        onClick={() => {
                            message.warning("暂时未开放");
                        }}
                    >
                        催办
                    </BaseButton>
                </Table>
            ),
        },
        {
            key: "4",
            label: "已开题",
            children: (
                <Table
                    style={{marginTop: "20px"}}
                    columns={columns("4")}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getProjectList}
                    onDownload={downloadList}
                    requestParams={requestParams}
                    setRequestParams={setRequestParams}
                    paginationPosition={"bottom"}
                    dataSource={dataSource}
                    rowSelection={{
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                    scroll={{x: 3790, y: screen.availHeight - 480}}
                />
            ),
        },
        {
            key: "5",
            label: "已终止",
            children: (
                <Table
                    style={{marginTop: "20px"}}
                    columns={columns("5")}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getProjectList}
                    onDownload={downloadList}
                    requestParams={requestParams}
                    setRequestParams={setRequestParams}
                    paginationPosition={"bottom"}
                    dataSource={dataSource}
                    rowSelection={{
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                    scroll={{x: 3720, y: screen.availHeight - 480}}
                />
            ),
        },
    ];

    useEffect(() => {
        withLoading(activeKey === "3" ? getPreProjectList() : getProjectList());
    }, [pagesObj, requestParams, activeKey]);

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

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { BaseButton, BaseTabs } from "@/uiComponents";
import request, { apiMap } from "@/server";
import Table from "@/components/table";
import { useLoading } from "@/hooks";
import { contractManageStore, tabsStore } from "@/stores";
import BaseModalButton from "@/components/baseModalButton";
import { columns } from "./data";

const Index = () => {
  const { setBillApplicationDetail } = contractManageStore;
  const { addTabKeys } = tabsStore;
  const [activeKey, setActiveKey] = useState<string>("1");
  const [loading, withLoading] = useLoading();
  const [dataSource, setDataSource] = useState<ObjType[]>([]);
  const [listData, setListData] = useState<TableListType>();
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
  const [pagesObj, setPagesObj] = useState<PageSizeType>({
    page: 1,
    size: 100,
  });
  const [requestParams, setRequestParams] = useState<ObjType>({});

  // 待提交列表
  const getReviewList = useCallback(async () => {
    try {
      const TAB_MAP: Record<string, string> = {
        "1": "1",
        "2": "0",
      };

      const res = await request.post(
        apiMap.writeOffApplyList + TAB_MAP[activeKey],
        {
          page: pagesObj.page,
          page_size: pagesObj.size,
          data_params: requestParams,
        }
      );
      const { status, data } = res;
      if (status.value === 200) {
        console.log(data);
        const dataArr = data.result.map((item: ObjType) => {
          return {
            id: item.p_cancelverification.id,
            application_code: item.p_cancelverification.application_code,
            sale_name: item.p_cancelverification.sale_name,
            cancel_contract_code:
              item.p_cancelverification.cancel_contract_code,
            cancel_customer_name:
              item.p_cancelverification.cancel_customer_name,
            cancel_group_name: item.p_cancelverification.cancel_group_name,
            cancel_contact_name: item.p_cancelverification.cancel_contact_name,
            cancel_invoice_no: item.p_cancelverification.cancel_invoice_no,
            cancel_amount: item.p_cancelverification.cancel_amount,
            is_redo: item.p_cancelverification.is_redo,
            redo_customer_name: item.p_cancelverification.redo_customer_name,
            redo_invoice_no: item.p_cancelverification.redo_invoice_no,
            redo_amount: item.p_cancelverification.redo_amount,
            reason: item.p_cancelverification.reason,
            operate_user_name: item.pl_operaterecord.operate_user_name,
            remark: item.p_cancelverification.remark,
            operate_time: item.pl_operaterecord.operate_time,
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
    setPagesObj({
      page: 1,
      size: 100,
    });
  }, []);

  const onSelectChange = useCallback((selectedRowKeys: any) => {
    setSelectedRowKeys(selectedRowKeys);
  }, []);

  const tabItems = useMemo(() => {
    return [
      {
        key: "1",
        label: "待开题",
        children: (
          <Table
            style={{ marginTop: "20px" }}
            columns={columns}
            loading={loading}
            listData={listData}
            pageSize={pagesObj}
            onRefresh={getReviewList}
            requestParams={requestParams}
            setRequestParams={setRequestParams}
            paginationPosition={"bottom"}
            dataSource={dataSource}
            scroll={{ x: 1800, y: "calc(100vh - 340px)" }}
            rowSelection={{
              selectedRowKeys: selectedRowKeys,
              onChange: onSelectChange,
            }}
            setPagesObj={setPagesObj}
          >
            <BaseModalButton
              buttonType={"primary"}
              buttonName={"复制订单"}
              buttonIcon={"icon-approve"}
              modalTitleIcon={"icon-statement_submit"}
              modalTitle={"审核操作"}
              modalText={"确定要通过审核吗？"}
              requestUrl={apiMap.writeOffReview}
              is_remark={true}
              inputField={"remark"}
              otherParams={{ tab_status: 0 }}
              refreshList={getReviewList}
              selectedKeys={selectedRowKeys}
              operateText={"审核"}
              resetKeys={() => setSelectedRowKeys([])}
            />

            <BaseModalButton
              buttonType={"cancel"}
              buttonName={"开题"}
              buttonIcon={"icon-del1"}
              modalTitleIcon={"icon-del1"}
              modalTitle={"删除操作"}
              modalText={"确定要删除此单据吗？"}
              requestUrl={apiMap.writeOffReview}
              is_remark={true}
              inputField={"remark"}
              otherParams={{ tab_status: -1 }}
              refreshList={getReviewList}
              selectedKeys={selectedRowKeys}
              operateText={"删除"}
              resetKeys={() => setSelectedRowKeys([])}
            />

            <BaseModalButton
              buttonType={"danger"}
              buttonName={"终止并结算"}
              buttonIcon={"icon-del1"}
              modalTitleIcon={"icon-del1"}
              modalTitle={"删除操作"}
              modalText={"确定要删除此单据吗？"}
              requestUrl={apiMap.writeOffReview}
              is_remark={true}
              inputField={"remark"}
              otherParams={{ tab_status: -1 }}
              refreshList={getReviewList}
              selectedKeys={selectedRowKeys}
              operateText={"删除"}
              resetKeys={() => setSelectedRowKeys([])}
            />

            <BaseModalButton
              buttonType={"danger"}
              buttonName={"更改挂链项目"}
              buttonIcon={"icon-del1"}
              modalTitleIcon={"icon-del1"}
              modalTitle={"删除操作"}
              modalText={"确定要删除此单据吗？"}
              requestUrl={apiMap.writeOffReview}
              is_remark={true}
              inputField={"remark"}
              otherParams={{ tab_status: -1 }}
              refreshList={getReviewList}
              selectedKeys={selectedRowKeys}
              operateText={"删除"}
              resetKeys={() => setSelectedRowKeys([])}
            />

            <BaseModalButton
              buttonType={"danger"}
              buttonName={"退回"}
              buttonIcon={"icon-del1"}
              modalTitleIcon={"icon-del1"}
              modalTitle={"删除操作"}
              modalText={"确定要删除此单据吗？"}
              requestUrl={apiMap.writeOffReview}
              is_remark={true}
              inputField={"remark"}
              otherParams={{ tab_status: -1 }}
              refreshList={getReviewList}
              selectedKeys={selectedRowKeys}
              operateText={"删除"}
              resetKeys={() => setSelectedRowKeys([])}
            />
          </Table>
        ),
      },
      {
        key: "2",
        label: "部分开题",
        children: (
          <Table
            style={{ marginTop: "20px" }}
            columns={columns}
            loading={loading}
            listData={listData}
            pageSize={pagesObj}
            onRefresh={getReviewList}
            requestParams={requestParams}
            setRequestParams={setRequestParams}
            paginationPosition={"bottom"}
            dataSource={dataSource}
            scroll={{ x: 1800, y: "calc(100vh - 340px)" }}
            rowSelection={{
              selectedRowKeys: selectedRowKeys,
              onChange: onSelectChange,
            }}
            setPagesObj={setPagesObj}
          >
            <BaseModalButton
              buttonType={"primary"}
              buttonName={"开题"}
              buttonIcon={"icon-approve"}
              modalTitleIcon={"icon-statement_submit"}
              modalTitle={"审核操作"}
              modalText={"确定要通过审核吗？"}
              requestUrl={apiMap.writeOffReview}
              is_remark={true}
              inputField={"remark"}
              otherParams={{ tab_status: 0 }}
              refreshList={getReviewList}
              selectedKeys={selectedRowKeys}
              operateText={"审核"}
              resetKeys={() => setSelectedRowKeys([])}
            />
            <BaseModalButton
              buttonType={"cancel"}
              buttonName={"终止并结算"}
              buttonIcon={"icon-del1"}
              modalTitleIcon={"icon-del1"}
              modalTitle={"删除操作"}
              modalText={"确定要删除此单据吗？"}
              requestUrl={apiMap.writeOffReview}
              is_remark={true}
              inputField={"remark"}
              otherParams={{ tab_status: -1 }}
              refreshList={getReviewList}
              selectedKeys={selectedRowKeys}
              operateText={"删除"}
              resetKeys={() => setSelectedRowKeys([])}
            />
          </Table>
        ),
      },
      {
        key: "3",
        label: "已开题",
        children: (
          <Table
            style={{ marginTop: "20px" }}
            columns={columns}
            loading={loading}
            listData={listData}
            pageSize={pagesObj}
            onRefresh={getReviewList}
            requestParams={requestParams}
            setRequestParams={setRequestParams}
            paginationPosition={"bottom"}
            dataSource={dataSource}
            scroll={{ x: 1800, y: "calc(100vh - 340px)" }}
            rowSelection={{
              selectedRowKeys: selectedRowKeys,
              onChange: onSelectChange,
            }}
            setPagesObj={setPagesObj}
          />
        ),
      },
      {
        key: "4",
        label: "已终止",
        children: (
          <Table
            style={{ marginTop: "20px" }}
            columns={columns}
            loading={loading}
            listData={listData}
            pageSize={pagesObj}
            onRefresh={getReviewList}
            requestParams={requestParams}
            setRequestParams={setRequestParams}
            paginationPosition={"bottom"}
            dataSource={dataSource}
            scroll={{ x: 1800, y: "calc(100vh - 340px)" }}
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

  const getTableList = () => {
    const DATA_MAP: Record<string, () => Promise<void>> = {
      "1": getReviewList,
      "2": getReviewList,
    };
    if (DATA_MAP[activeKey]) {
      withLoading(DATA_MAP[activeKey]());
    }
  };

  useEffect(() => {
    getTableList();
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

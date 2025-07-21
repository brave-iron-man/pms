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
  const [requestParams, setRequestParams] = useState<ObjType>({
    p_cancelverification: {},
  });

  const getSubmitList = useCallback(async () => {
    try {
      const TAB_MAP: Record<string, string> = {
        "1": "-1",
        "2": "1",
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
            // contract_code: item.m_contract.contract_code,
            // invoice_no: item.m_invoice.invoice_no,
            cancel_amount: item.p_cancelverification.cancel_amount,
            is_redo: item.p_cancelverification.is_redo,
            redo_customer_name: item.p_cancelverification.redo_customer_name,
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
  }, [activeKey, pagesObj, requestParams]);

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

  const createApply = () => {
    addTabKeys("reverseWriteOffApplyDetail");
  };

  const tabItems = useMemo(() => {
    return [
      {
        key: "1",
        label: "待提交",
        children: (
          <Table
            style={{ marginTop: "20px" }}
            columns={columns("1")}
            loading={loading}
            listData={listData}
            pageSize={pagesObj}
            onRefresh={getSubmitList}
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
            <BaseButton
              type="primary"
              onClick={createApply}
              icon={"icon-counter_write_off_apply_for"}
              style={{ marginRight: "10px" }}
            >
              新建申请
            </BaseButton>
            <BaseModalButton
              buttonType={"cancel"}
              buttonName={"提交"}
              buttonIcon={"icon-statement_submit"}
              modalTitleIcon={"icon-statement_submit"}
              modalTitle={"提交操作"}
              modalText={"确定要把单据提交到下一个页面吗？"}
              requestUrl={apiMap.submitFromList}
              is_remark={true}
              inputField={"remark"}
              refreshList={getSubmitList}
              selectedKeys={selectedRowKeys}
              operateText={"提交"}
              resetKeys={() => setSelectedRowKeys([])}
            />
            <BaseModalButton
              buttonType={"danger"}
              buttonName={"删除"}
              buttonIcon={"icon-del1"}
              modalTitleIcon={"icon-del1"}
              modalTitle={"删除操作"}
              modalText={"确定要删除此单据吗？"}
              requestUrl={apiMap.writeOffApplyDelete}
              is_remark={true}
              inputField={"remark"}
              refreshList={getSubmitList}
              selectedKeys={selectedRowKeys}
              operateText={"删除"}
              resetKeys={() => setSelectedRowKeys([])}
            />
          </Table>
        ),
      },
      {
        key: "2",
        label: "已提交",
        children: (
          <Table
            style={{ marginTop: "20px" }}
            columns={columns("2")}
            loading={loading}
            listData={listData}
            pageSize={pagesObj}
            onRefresh={getSubmitList}
            requestParams={requestParams}
            setRequestParams={setRequestParams}
            paginationPosition={"bottom"}
            dataSource={dataSource}
            rowSelection={{
              selectedRowKeys: selectedRowKeys,
              onChange: onSelectChange,
            }}
            setPagesObj={setPagesObj}
            scroll={{ x: 1800, y: "calc(100vh - 340px)" }}
          >
            <BaseModalButton
              buttonType={"cancel"}
              buttonName={"撤回"}
              buttonIcon={"icon-statement_submit"}
              modalTitleIcon={"icon-statement_submit"}
              modalTitle={"撤回操作"}
              modalText={"确定要把单据撤回吗？"}
              requestUrl={apiMap.unsubmit}
              is_remark={true}
              inputField={"remark"}
              refreshList={getSubmitList}
              selectedKeys={selectedRowKeys}
              operateText={"撤回"}
              resetKeys={() => setSelectedRowKeys([])}
            />
          </Table>
        ),
      },
    ];
  }, [
    dataSource,
    columns,
    loading,
    setPagesObj,
    getSubmitList,
    selectedRowKeys,
    pagesObj,
    listData,
  ]);

  const getTableList = () => {
    withLoading(getSubmitList());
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

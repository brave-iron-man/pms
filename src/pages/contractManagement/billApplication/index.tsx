import React, { useCallback, useEffect, useMemo, useState } from "react";
import { BaseButton, BaseTabs } from "@/uiComponents";
import request, { apiMap } from "@/server";
import Table from "@/components/table";
import { useLoading } from "@/hooks";
import SubmitModalButton from "./submitModalButton";
import { column } from "./data";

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
  const [requestParams, setRequestParams] = useState<ObjType>({
    m_contract: {},
  });

  const tableChange = useCallback((pagesObj?: PageSizeType) => {
    if (pagesObj) {
      setPagesObj(pagesObj);
    }
    // console.log(params);
    // setRequestParams(params);
  }, []);

  const getPrimerList = useCallback(async () => {
    try {
      const res = await request.post(apiMap.getContractInfoList, {
        page: pagesObj.page,
        page_size: pagesObj.size,
        data_params: requestParams,
      });
      const { status, data } = res;
      if (status.value === 200) {
        setListData(data);
        const dataArr: ObjType[] = data.result.map((item: ObjType) => {
          return {
            id: item.m_contract.id,
            name_cn: item.m_contact.name_cn,
            group_director: item.m_group.group_director,
            contract_code: item.m_contract.contract_code,
            service_content: item.m_contract.service_content,
            effective_date: item.m_contract.effective_date,
            sale_man: item.m_contract.sale_man,
            part_b_company: item.m_contract.part_b_company,
            sign_username: item.m_contract.sign_username,
            total_amount: item.m_contract.total_amount,
            invoiced_amount: item.m_contract.invoiced_amount,
            collected_amount: item.m_contract.collected_amount,
            transfer_out_amount: item.m_contract.transfer_out_amount,
            transfer_in_amount: item.m_contract.transfer_in_amount,
            total_collected_amount: item.m_contract.total_collected_amount,
            proposed_amount: item.m_contract.proposed_amount,
            completed_amount: item.m_contract.completed_amount,
            invoice_rec_amount: item.m_contract.invoice_rec_amount,
            pre_rec_amount: item.m_contract.pre_rec_amount,
            increment_amount: item.m_contract.increment_amount,
            open_increment_amount: item.m_contract.open_increment_amount,
          };
        });
        setDataSource(dataArr);
      }
    } catch (err) {
      console.log(err);
    }
  }, [pagesObj, requestParams]);

  const tabChange = useCallback((key: string) => {
    setActiveKey(key);
    setRequestParams({});
    setSelectedRowKeys([]);
  }, []);

  const onSelectChange = useCallback((selectedRowKeys: any) => {
    setSelectedRowKeys(selectedRowKeys);
  }, []);

  const tabItems = useMemo(() => {
    return [
      {
        key: "1",
        label: "待申请",
        children: (
          <Table
            style={{ marginTop: "20px" }}
            columns={column}
            loading={loading}
            listData={listData}
            pageSize={pagesObj}
            onRefresh={getPrimerList}
            requestParams={requestParams}
            setRequestParams={setRequestParams}
            paginationPosition={"bottom"}
            dataSource={dataSource}
            scroll={{ x: 1800, y: "calc(100vh - 340px)" }}
            rowSelection={{
              selectedRowKeys: selectedRowKeys,
              onChange: onSelectChange,
            }}
            onParamsChange={tableChange}
          >
            <BaseButton
              type="cancel"
              icon="icon-primer"
            >
              生成对账单
            </BaseButton>
          </Table>
        ),
      },
      {
        key: "2",
        label: "待提交",
        children: (
          <Table
            style={{ marginTop: "20px" }}
            columns={column}
            loading={loading}
            listData={listData}
            pageSize={pagesObj}
            onRefresh={getPrimerList}
            requestParams={requestParams}
            setRequestParams={setRequestParams}
            paginationPosition={"bottom"}
            dataSource={dataSource}
            rowSelection={{
              selectedRowKeys: selectedRowKeys,
              onChange: onSelectChange,
            }}
            onParamsChange={tableChange}
            scroll={{ x: 1800, y: "calc(100vh - 340px)" }}
          >
            <SubmitModalButton selectedKeys={["primer"]} />
            <BaseButton
              type="cancel"
              icon="icon-primer"
            >
              删除
            </BaseButton>
          </Table>
        ),
      },
      {
        key: "3",
        label: "已提交",
        children: (
          <Table
            style={{ marginTop: "20px" }}
            columns={column}
            loading={loading}
            listData={listData}
            pageSize={pagesObj}
            requestParams={requestParams}
            setRequestParams={setRequestParams}
            onRefresh={getPrimerList}
            paginationPosition={"bottom"}
            dataSource={dataSource}
            rowSelection={{
              selectedRowKeys: selectedRowKeys,
              onChange: onSelectChange,
            }}
            onParamsChange={tableChange}
            scroll={{ x: 1800, y: "calc(100vh - 340px)" }}
          >
            <BaseButton
              type="cancel"
              icon="icon-primer"
              style={{ marginRight: "10px" }}
            >
              撤回
            </BaseButton>
            <BaseButton
              type="cancel"
              icon="icon-primer"
              style={{ marginRight: "10px" }}
            >
              发送对账单
            </BaseButton>
            <BaseButton
              type="cancel"
              icon="icon-primer"
              style={{ marginRight: "10px" }}
            >
              预览对账单
            </BaseButton>
            <BaseButton
              type="cancel"
              icon="icon-primer"
            >
              导出对账单
            </BaseButton>
          </Table>
        ),
      },
      {
        key: "4",
        label: "已发送",
        children: (
          <Table
            style={{ marginTop: "20px" }}
            columns={column}
            loading={loading}
            listData={listData}
            pageSize={pagesObj}
            requestParams={requestParams}
            setRequestParams={setRequestParams}
            onRefresh={getPrimerList}
            paginationPosition={"bottom"}
            dataSource={dataSource}
            rowSelection={{
              selectedRowKeys: selectedRowKeys,
              onChange: onSelectChange,
            }}
            onParamsChange={tableChange}
            scroll={{ x: 1800, y: "calc(100vh - 340px)" }}
          >
            <BaseButton
              type="cancel"
              icon="icon-primer"
            >
              导出对账单
            </BaseButton>
          </Table>
        ),
      },
    ];
  }, [
    dataSource,
    column,
    loading,
    tableChange,
    getPrimerList,
    selectedRowKeys,
    pagesObj,
    listData,
  ]);

  useEffect(() => {
    withLoading(getPrimerList());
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

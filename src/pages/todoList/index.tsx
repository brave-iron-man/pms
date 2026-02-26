import React, { useCallback, useEffect, useState } from "react";
import { BaseTabs } from "@/uiComponents";
import request, { apiMap } from "@/server";
import Table from "@/components/table";
import { useLoading } from "@/hooks";
import { columns } from "./data";
import { getPermission } from "@/utils/tools";

const Index = () => {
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
    o_ordertask: {
      data_status: {
        value: 0,
        is_null: -1,
        is_precision: 1,
      },
      is_outsource: {
        value: -1,
        is_null: -1,
        is_precision: 1,
      },
    },
  });

  // 待提交列表
  const getOrderList = useCallback(async () => {
    try {
      const res = await request.post(apiMap.getOrderList, {
        page: pagesObj.page,
        page_size: pagesObj.size,
        data_params: requestParams,
      });
      const { status, data } = res;
      if (status.value === 200) {
        const dataArr = data.result.map((item: ObjType) => {
          return {
            id: item.o_ordertask.id,
            storage_code: item.l_sampleorder.storage_code,
            refer_receive_username: item?.p_credittask?.refer_receive_username,
            is_receive: item.o_ordertask.is_receive,
            receive_type: item.o_ordertask.receive_type,
            receive_username: item.o_ordertask.receive_username,
            proposal_status: item.o_ordertask.proposal_status,
            contract_code: item.m_contract.contract_code,
            name_cn: item.m_contract.name_cn,
            project_code: item.m_project.project_code,
            customer_name: item.l_sampleorder.customer_name,
            sale_name: item.l_sampleorder.sale_name,
            total_num: item.l_sampleorder.total_num,
            sample_num: item.o_ordertask.sample_num,
            result: item.o_ordertask.result,
            insert_time: item.o_ordertask.insert_time,
            is_topspeed: item.l_sampleorder.is_topspeed,
            product_name: item.m_product.name_cn,
            productline_name: item.m_productline.name_cn,
            order_type: item.l_sampleorder.order_type,
            task_platform: item.o_ordertask.task_platform,
            seq_name: item.o_ordertask.seq_name,
            pms_proj_type: item.m_product.pms_proj_type,
            analysis_type: item.m_product.analysis_type,
            update_username: item.o_ordertask.update_username,
            remark: item.o_ordertask.remark,
            update_time: item.o_ordertask.update_time,
            sale_area: item.l_sampleorder.sale_area,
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

  const onSelectChange = (selectedRowKeys: any[], rows: ObjType[]) => {
    setSelectedRowKeys(selectedRowKeys);
    setSelectedRows(rows);
  };

  const downloadList = async () => {
    try {
      const { status, data } = await request.post(apiMap.excelOrderList, {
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

  const tabItems = [
    {
      key: "1",
      label: "待办列表",
      children: (
        <Table
          style={{ marginTop: "20px" }}
          columns={columns}
          loading={loading}
          listData={listData}
          pageSize={pagesObj}
          onRefresh={getOrderList}
          onDownload={downloadList}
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

  useEffect(() => {
    withLoading(getOrderList());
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

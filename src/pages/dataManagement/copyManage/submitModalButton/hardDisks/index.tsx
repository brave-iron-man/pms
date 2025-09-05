import React, { useCallback, useEffect, useState } from "react";
import { Input } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { BaseModal } from "@/uiComponents";
import Table from "@/components/table";
import { useLoading } from "@/hooks";
import request, { apiMap } from "@/server";

interface IProps {
  value?: string;
  onChange?: (value: string) => void;
}

const Index: React.FC<IProps> = (props) => {
  const { value, onChange } = props;
  const [visible, setVisible] = useState<boolean>(false);
  const [loading, withLoading] = useLoading();
  const [data, setData] = useState<string | undefined>(value);
  const [listData, setListData] = useState<TableListType>();
  const [dataSource, setDataSource] = useState<ObjType[]>([]);
  const [pagesObj, setPagesObj] = useState<PageSizeType>({
    page: 1,
    size: 100,
  });
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
  const [selectedRows, setSelectedRows] = useState<ObjType[]>([]);
  const [requestParams, setRequestParams] = useState<ObjType>({
    m_harddisk: {},
  });

  const columns = [
    {
      title: "硬盘编号",
      dataIndex: "code",
      width: 120,
    },
    {
      title: "派森诺硬盘编号",
      dataIndex: "psn_code",
      width: 180,
    },
    {
      title: "销售区域",
      dataIndex: "sale_area",
      width: 120,
    },
    {
      title: "硬盘类型",
      dataIndex: "type",
      width: 120,
    },
    {
      title: "运营人员",
      //   dataIndex: "action",
      //   key: "action",
    },
    {
      title: "创建人",
      //   dataIndex: "action",
      //   key: "action",
    },
  ];

  const onSelectChange = useCallback(
    (selectedRowKeys: any, selectedRows: any) => {
      setSelectedRowKeys(selectedRowKeys);
      setSelectedRows(selectedRows);
    },
    []
  );

  const getHardDiskList = useCallback(async () => {
    try {
      const { data, status } = await request.post(apiMap.hardDiskList + "237", {
        page: pagesObj.page,
        page_size: pagesObj.size,
        data_params: requestParams,
      });
      if (status.value === 200) {
        setListData(data);
        const dataArr = data.result.map((item: ObjType) => item.m_harddisk);
        setDataSource(dataArr);
      }
    } catch (error) {
      console.log(error);
    }
  }, [visible]);

  const handleOK = () => {
    if (selectedRows[0]) {
      onChange?.(selectedRows[0]?.code);
      setData(selectedRows[0]?.code);
    }
    setVisible(false);
  };

  useEffect(() => {
    setData(value);
  }, [value]);

  useEffect(() => {
    if (visible) {
      withLoading(getHardDiskList());
    }
  }, [visible]);

  return (
    <>
      <Input
        value={data}
        placeholder={"请选择硬盘编号"}
        addonAfter={<PlusOutlined onClick={() => setVisible(true)} />}
      />
      <BaseModal
        width={1000}
        title={"硬盘列表筛选"}
        open={visible}
        onCancel={() => setVisible(false)}
        onOk={handleOK}
      >
        <Table
          columns={columns}
          loading={loading}
          listData={listData}
          pageSize={pagesObj}
          requestParams={requestParams}
          showSetColumn={false}
          setRequestParams={setRequestParams}
          paginationPosition={"default"}
          dataSource={dataSource}
          rowSelection={{
            type: "radio",
            selectedRowKeys: selectedRowKeys,
            onChange: onSelectChange,
          }}
          setPagesObj={setPagesObj}
        />
      </BaseModal>
    </>
  );
};

export default Index;

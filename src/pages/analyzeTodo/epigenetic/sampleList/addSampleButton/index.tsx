import React, { useEffect, useState } from "react";
import { Table } from "antd";
import { BaseButton, BaseModal } from "@/uiComponents";

interface IProps {
  fullSampleList: ObjType[];
  restData: ObjType[];
  onChange: (data: ObjType[]) => void;
}
const Index: React.FC<IProps> = (props) => {
  const { restData, onChange, fullSampleList } = props;
  const [open, setOpen] = useState<boolean>(false);
  const [tableData, setTableData] = useState<ObjType[]>([]);
  const [pagesObj, setPagesObj] = useState<PageSizeType>({
    page: 1,
    size: 10,
  });
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  const handleOk = () => {
    const newDataSource = tableData.filter((item) => {
      return !selectedRowKeys.includes(item.id);
    });
    const selectedValues = tableData.filter((item) =>
      selectedRowKeys.includes(item.id)
    );
    setTableData(newDataSource);
    onChange?.(selectedValues);
    setSelectedRowKeys([]);
    setOpen(false);
  };

  const columns: ObjType[] = [
    {
      title: "序号",
      render: (_: React.Key, record: ObjType, index: number) => {
        return (
          (pagesObj.size as number) * ((pagesObj.page as number) - 1) +
          index +
          1
        );
      },
    },
    {
      title: "订单编号",
      dataIndex: "sample_bath",
      key: "sample_bath",
    },
    {
      title: "样品名称",
      dataIndex: "name_cn",
      key: "name_cn",
    },
  ];

  useEffect(() => {
    if (restData.length) {
      const list = restData
        .map((item: ObjType) => {
          const flag = fullSampleList.every(
            (list: ObjType) => list.name_cn !== item.name_cn
          );
          if (flag) {
            return item;
          }
        })
        .filter(Boolean);
      setTableData([...list, ...fullSampleList] as any);
    } else {
      setTableData(fullSampleList);
    }
  }, [restData, fullSampleList]);

  return (
    <div style={{ display: "inline-block", margin: "0 16px 16px 0" }}>
      <BaseButton
        type="primary"
        onClick={() => setOpen(true)}
        icon={"icon-add_samples-copy"}
      >
        添加样品
      </BaseButton>
      <BaseModal
        title="添加样品"
        open={open}
        width={800}
        onCancel={() => setOpen(false)}
        onOk={handleOk}
      >
        <Table
          columns={columns}
          dataSource={tableData}
          pagination={{
            total: tableData.length,
            showTotal: (total) => `共 ${total} 条`,
            showSizeChanger: true,
            showQuickJumper: true,
            pageSize: pagesObj.size,
            current: pagesObj.page,
            onChange: (page, pageSize) => {
              setPagesObj({
                page,
                size: pageSize,
              });
            },
          }}
          rowKey={"id"}
          rowSelection={{
            type: "checkbox",
            selectedRowKeys,
            onChange: (selectedRowKeys) => {
              setSelectedRowKeys(selectedRowKeys);
            },
          }}
        />
      </BaseModal>
    </div>
  );
};

export default Index;

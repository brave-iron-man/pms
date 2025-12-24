import { useEffect, useState } from "react";
import { BaseButton, BaseModal } from "@/uiComponents";
import { message, Table } from "antd";
import httpClient, { apiMap } from "@/server";
import { nanoid } from "nanoid";

interface IProps {
  sample_bath?: string;
  onChange?: (data: ObjType[]) => void;
  disabled?: boolean;
}
const Index: React.FC<IProps> = ({ onChange, sample_bath = "", disabled }) => {
  const [dataSource, setDataSource] = useState<ObjType[]>([]);
  const [open, setOpen] = useState<boolean>(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [selectedRows, setSelectedRows] = useState<ObjType[]>([]);
  const [pagesObj, setPagesObj] = useState<PageSizeType>({
    page: 1,
    size: 10,
  });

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
      title: "合同编号",
      dataIndex: "contract_code",
      key: "contract_code",
    },
    {
      title: "订单编号",
      dataIndex: "sample_bath",
      key: "sample_bath",
    },
    {
      title: "入库单号",
      dataIndex: "storage_code",
      key: "storage_code",
    },
    {
      title: "开题单号",
      dataIndex: "task_code",
      key: "task_code",
    },
    {
      title: "结题时间",
      dataIndex: "completion_time",
      key: "completion_time",
    },
  ];

  const getListData = async () => {
    try {
      const { getHisContractData } = await httpClient.post(
        apiMap.getHisContractData,
        { sample_bath }
      );
      setDataSource(
        getHisContractData.map((item: ObjType) => ({
          ...item,
          key: nanoid(),
        })) || []
      );
    } catch (error) {
      console.error("Failed to fetch history contract data:", error);
    }
  };

  const handleOk = async () => {
    try {
      if (!selectedRows.length) {
        message.warning("请选择需要合并的历史项目");
        return;
      }
      const details = await httpClient.post(apiMap.getHisSampleData, {
        ids: selectedRows.map((item) => item.id),
      });
      if (details) {
        const sampleList = details.getHisSampleData.map((item: ObjType) => ({
          ...item,
          rep_samName: "",
          groupName: "",
          remark: "",
        }));
        onChange?.(sampleList || []);
        setOpen(false);
        message.success("合并历史项目成功");
      } else {
        message.error("合并历史项目失败");
      }
    } catch (error) {
      console.error("Failed to fetch history contract detail:", error);
    }
  };

  useEffect(() => {
    if (open) getListData();
  }, [open]);

  return (
    <div>
      <BaseButton
        type="cancel"
        icon={"icon-add"}
        disabled={disabled}
        onClick={() => setOpen(true)}
        // iconStyle={{ width: "13px", height: "13px" }}
        style={{ marginLeft: "12px" }}
      >
        添加历史项目
      </BaseButton>
      <BaseModal
        open={open}
        onCancel={() => setOpen(false)}
        onOk={handleOk}
        title={"请选择您需要合并的历史项目"}
        width={800}
      >
        <Table
          columns={columns}
          dataSource={dataSource}
          rowKey={"key"}
          rowSelection={{
            type: "checkbox",
            selectedRowKeys,
            onChange: (keys, rows) => {
              setSelectedRowKeys(keys);
              setSelectedRows(rows);
            },
          }}
          pagination={{
            total: dataSource.length,
            current: pagesObj.page,
            pageSize: pagesObj.size,
            showSizeChanger: true,
            showTotal: (total) => `共 ${total} 条数据`,
            onChange: (page, pageSize) => {
              setPagesObj({
                page: page,
                size: pageSize,
              });
            },
          }}
        />
      </BaseModal>
    </div>
  );
};

export default Index;

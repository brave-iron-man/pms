import { useState } from "react";
import { Card, message } from "antd";
import { BaseButton } from "@/uiComponents";
import EditTable from "../../editTable";
import style from "./index.module.scss";
import { nanoid } from "nanoid";

interface IProps {
  dataSource: ObjType[];
  setDataSource: (data: ObjType[]) => void;
}

const Index: React.FC<IProps> = (props) => {
  const { dataSource, setDataSource } = props;
  const [pagesObj, setPagesObj] = useState<PageSizeType>({
    page: 1,
    size: 100,
  });
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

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
      title: "IP",
      editable: true,
      dataIndex: "ip",
      width: 500,
    },
    {
      title: "Input",
      editable: true,
      dataIndex: "input",
      width: 500,
    },
  ];

  const addTableData = () => {
    setDataSource([
      ...dataSource,
      {
        id: nanoid(),
        ip: "",
        input: "",
      },
    ]);
  };

  const deleteTableData = () => {
    if (!selectedRowKeys.length) {
      message.warning("请选择需要删除的行");
      return;
    }
    const targetData = dataSource.filter(
      (item) => !selectedRowKeys.includes(item.id)
    );
    setDataSource(targetData);
    setSelectedRowKeys([]);
  };

  return (
    <>
      <Card
        title={
          "对应关系（input默认不进行peak calling及后续分析，无input该项不用填写）"
        }
        className={style.card}
      >
        <BaseButton
          type={"primary"}
          onClick={addTableData}
          icon={"icon-table_addition"}
          className={style.btn}
        >
          添加行
        </BaseButton>
        <BaseButton
          type={"danger"}
          onClick={deleteTableData}
          icon={"icon-table_del"}
          className={style.btn}
        >
          删除行
        </BaseButton>
        <EditTable
          dataSource={dataSource}
          setDataSource={setDataSource}
          columns={columns}
          rowKey={"id"}
          bordered
          rowSelection={{
            selectedRowKeys,
            onChange: (keys) => {
              setSelectedRowKeys(keys);
            },
          }}
          pagination={{
            current: pagesObj.page,
            pageSize: pagesObj.size,
            total: dataSource.length,
            showSizeChanger: true,
            showTotal: (total) => `共 ${total} 条数据`,
            onChange: (page, size) => {
              setPagesObj({
                page,
                size,
              });
            },
          }}
        />
      </Card>
    </>
  );
};

export default Index;

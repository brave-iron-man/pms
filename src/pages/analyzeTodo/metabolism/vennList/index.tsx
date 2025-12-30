import React, { useState, useMemo } from "react";
import { Card, message, Table } from "antd";
import { BaseButton } from "@/uiComponents";
import SelectCompare from "./selectCompare";
import style from "./index.module.scss";
import { nanoid } from "nanoid";

interface IProps {
  vennOptions: OptionsType[];
  vennData: ObjType[];
  setVennData: (data: ObjType[]) => void;
}

const Index: React.FC<IProps> = (props) => {
  const { vennOptions, vennData, setVennData } = props;
  const [pagesObj, setPagesObj] = useState<PageSizeType>({
    page: 1,
    size: 100,
  });
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  const compareChange = (value: string[], record: ObjType) => {
    const newVennGroups = value.join("; ");
    const idx = vennData.findIndex((item) => item.id === record.id);

    // 检查是否与其他行重复
    const isDuplicate = vennData.some(
      (item, index) => index !== idx && item.vennGroups === newVennGroups
    );

    if (isDuplicate) {
      message.error("Venn比较组不能重复，请重新选择");
      return;
    }

    vennData[idx].vennGroups = newVennGroups;
    setVennData([...vennData]);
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
      title: "勾选需要一起比较的组名，比较组大于等于三个",
      dataIndex: "vennGroups",
      width: 600,
      render: (text: string, record: ObjType) => {
        return (
          <div style={{ display: "inline-flex", alignItems: "center" }}>
            <SelectCompare
              options={vennOptions}
              onChange={(value) => {
                compareChange(value, record);
              }}
            />
            <span style={{ marginLeft: "10px" }}>{text}</span>
          </div>
        );
      },
    },
  ];

  const addTableData = () => {
    setVennData([
      ...vennData,
      {
        id: nanoid(),
        vennGroups: "",
      },
    ]);
  };

  const deleteTableData = () => {
    if (!selectedRowKeys.length) {
      message.warning("请选择需要删除的行");
      return;
    }
    const targetData = vennData.filter(
      (item) => !selectedRowKeys.includes(item.id)
    );
    setVennData(targetData);
    setSelectedRowKeys([]);
  };

  const disabled = useMemo(() => {
    return vennData.length >= 0 && vennOptions.length > 2;
  }, [vennData, vennOptions]);

  return (
    <>
      <Card
        title={"多组比较"}
        className={style.card}
      >
        <BaseButton
          type={"primary"}
          onClick={addTableData}
          icon={"icon-table_addition"}
          className={style.btn}
          disabled={!disabled}
        >
          添加行
        </BaseButton>
        <BaseButton
          type="danger"
          onClick={deleteTableData}
          icon={"icon-table_del"}
          className={style.btn}
          disabled={!disabled}
        >
          删除行
        </BaseButton>
        <Table
          dataSource={vennData}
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
            total: vennData.length,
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

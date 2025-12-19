import { useEffect, useState } from "react";
import { Card, message, Table } from "antd";
import { BaseButton } from "@/uiComponents";
import SelectCompare from "./selectCompare";
import style from "./index.module.scss";
import { nanoid } from "nanoid";

interface IProps {
  vennOptions: OptionsType[];
  groupMethodsData: string[];
  vennData: ObjType[];
  setVennData: (data: ObjType[]) => void;
}

const Index: React.FC<IProps> = (props) => {
  const { vennOptions, groupMethodsData, vennData, setVennData } = props;
  const [pagesObj, setPagesObj] = useState<PageSizeType>({
    page: 1,
    size: 100,
  });
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  // 辅助函数：标准化vennGroups的值，使其顺序无关
  const normalizeVennGroups = (vennGroups: string): string => {
    if (!vennGroups) return "";
    return vennGroups
      .split("; ") // 分割成比较组
      .sort() // 排序，使顺序无关
      .join("; "); // 重新组合
  };

  const compareChange = (value: string[], record: ObjType) => {
    const newVennGroups = value.join("; ");
    const normalizedNewVennGroups = normalizeVennGroups(newVennGroups);
    const idx = vennData.findIndex((item) => item.id === record.id);

    // 检查是否与其他行重复（顺序无关）
    const isDuplicate = vennData.some(
      (item, index) =>
        index !== idx &&
        normalizeVennGroups(item.vennGroups) === normalizedNewVennGroups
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
      title:
        "勾选需要绘制Venn图的两两比较（2≤两两比较分组数≤5，注意：A/B，指的是一个比较）",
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
    {
      title: "比较组",
      dataIndex: "compareGroups",
      width: 400,
      onCell: (record: ObjType, index: number) => {
        if (index === 0) {
          return {
            rowSpan: vennData.length,
          };
        }
        return {
          rowSpan: 0,
        };
      },
    },
  ];

  const addTableData = () => {
    // 新行的vennGroups字段为空
    const newVennGroups = "";
    const normalizedNewVennGroups = normalizeVennGroups(newVennGroups);

    // 检查是否与其他行重复（顺序无关）
    const isDuplicate = vennData.some(
      (item) => normalizeVennGroups(item.vennGroups) === normalizedNewVennGroups
    );

    if (isDuplicate) {
      message.error("已有空白的Venn比较组，请先完善后再添加新行");
      return;
    }

    setVennData([
      ...vennData,
      {
        id: nanoid(),
        vennGroups: "",
        compareGroups: groupMethodsData.join("; "),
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

  return (
    <>
      <Card
        title={"韦恩图"}
        className={style.card}
      >
        <BaseButton
          type={"primary"}
          onClick={addTableData}
          disabled={!groupMethodsData.length}
          icon={"icon-table_addition"}
          className={style.btn}
        >
          添加行
        </BaseButton>
        <BaseButton
          type="danger"
          onClick={deleteTableData}
          disabled={!groupMethodsData.length}
          icon={"icon-table_del"}
          className={style.btn}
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

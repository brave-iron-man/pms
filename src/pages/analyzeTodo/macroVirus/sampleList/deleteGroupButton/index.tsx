import React, { useState } from "react";
import { InputNumber, message } from "antd";
import { BaseButton, BaseModal } from "@/uiComponents";
import { ColumnsType } from "antd/es/table";

interface IProps {
  columns: ColumnsType<ObjType>;
  onChange: (columns: ColumnsType<ObjType>) => void;
  setSampleList: any;
}
const Index: React.FC<IProps> = ({ columns, onChange, setSampleList }) => {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(0);

  const deleteGroup = () => {
    // 筛选出所有以groupName开头的列
    const groupColumns = columns.filter((col: ObjType) =>
      col.dataIndex?.startsWith("groupName")
    );

    // 检查组名数量，至少需要保留groupName1
    const totalGroups = groupColumns.length;
    const groupsToDelete = value;

    // 验证条件
    if (groupsToDelete <= 0) {
      message.warning("请输入大于0的数字");
      return;
    }

    if (groupsToDelete > totalGroups - 1) {
      // 减1是因为要保留至少一个组
      message.warning("至少需要保留一个组");
      return;
    }

    if (totalGroups <= 1) {
      message.warning("至少需要保留一个组");
      return;
    }

    // 获取所有组名的dataIndex
    const groupDataIndexes = groupColumns.map(
      (col: ObjType) => col.dataIndex as string
    );

    // 按数字大小排序，从大到小
    groupDataIndexes.sort((a, b) => {
      const numA = parseInt(a.replace("groupName", ""));
      const numB = parseInt(b.replace("groupName", ""));
      return numB - numA;
    });

    // 选择需要删除的组（从最后一个开始删除）
    const groupsToRemove = groupDataIndexes.slice(0, groupsToDelete);

    // 过滤掉需要删除的列
    const updatedColumns = columns.filter(
      (col: ObjType) =>
        !col.dataIndex || !groupsToRemove.includes(col.dataIndex as string)
    );

    // 更新sampleList，删除每个样品中需要删除的字段
    setSampleList((prevSampleList: any) => {
      return prevSampleList.map((sample: ObjType) => {
        const updatedSample = { ...sample };
        // 删除每个样品中需要删除的字段
        groupsToRemove.forEach((group) => {
          delete updatedSample[group];
        });
        return updatedSample;
      });
    });

    // 更新列
    onChange(updatedColumns);

    // 关闭模态框并重置值
    setOpen(false);
    setValue(0);

    message.success(`成功删除${groupsToDelete}个分组`);
  };

  return (
    <>
      <BaseButton
        type={"danger"}
        icon={"icon-delete_group"}
        onClick={() => setOpen(true)}
        style={{ marginRight: "16px" }}
      >
        删除分组
      </BaseButton>
      <BaseModal
        open={open}
        title={"请选择需要删除的组数"}
        onCancel={() => {
          setOpen(false);
          setValue(0);
        }}
        onOk={deleteGroup}
      >
        <InputNumber
          style={{ width: "200px" }}
          min={0}
          step={1}
          value={value}
          onChange={(data) => setValue(data || 0)}
          placeholder="请输入组数"
        />
      </BaseModal>
    </>
  );
};

export default Index;

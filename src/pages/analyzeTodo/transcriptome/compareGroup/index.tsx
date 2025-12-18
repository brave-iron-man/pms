import { useMemo, useState } from "react";
import { Card, message } from "antd";
import { BaseButton } from "@/uiComponents";
import EditTable from "../../components/editTable";
import { nanoid } from "nanoid";
import style from "./index.module.scss";
import ImportDataTableModal from "@/components/importDataTableModal";

interface IProps {
  groupOptions: OptionsType[];
  compareGroupData: ObjType[];
  setCompareGroupData: (data: ObjType[]) => void;
}

const Index: React.FC<IProps> = (props) => {
  const { groupOptions, compareGroupData, setCompareGroupData } = props;
  const [pagesObj, setPagesObj] = useState<PageSizeType>({
    page: 1,
    size: 100,
  });
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [importModal, setImportModal] = useState<boolean>(false);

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
      title: "处理组",
      editable: true,
      editType: "select",
      required: true,
      dataIndex: "treatmentGroup",
    },
    {
      title: "对照组",
      editable: true,
      editType: "select",
      required: true,
      dataIndex: "controlGroup",
    },
    {
      title: "比较方式",
      required: true,
      dataIndex: "compareMethod",
    },
  ];

  const addTableData = () => {
    setCompareGroupData([
      ...compareGroupData,
      {
        id: nanoid(),
        treatmentGroup: "",
        controlGroup: "",
        compareMethod: "",
      },
    ]);
  };

  const handleImportData = (data: ObjType[]) => {
    const groups = groupOptions.map((item) => item.value);
    const validData: ObjType[] = [];
    const usedCombinations = new Set<string>();

    // 遍历每条数据进行校验
    for (let index = 0; index < data.length; index++) {
      const item = data[index];
      const { treatmentGroup, controlGroup } = item;
      const row = index + 1;

      // 检查处理组是否在groups范围内
      if (!groups.includes(treatmentGroup)) {
        setTimeout(() => {
          message.error(`第${row}行的处理组(${treatmentGroup})不在可选范围内`);
        }, 500);
        return; // 遇到错误立即终止
      }

      // 检查比较组是否在groups范围内
      if (!groups.includes(controlGroup)) {
        setTimeout(() => {
          message.error(`第${row}行的比较组(${controlGroup})不在可选范围内`);
        }, 500);
        return; // 遇到错误立即终止
      }

      // 检查同一行的处理组和比较组是否相同
      if (treatmentGroup === controlGroup) {
        setTimeout(() => {
          message.error(`第${row}行的处理组和比较组不能相同`);
        }, 500);
        return; // 遇到错误立即终止
      }

      // 检查不同行的处理组和比较组组合是否重复
      const combination = `${treatmentGroup}-${controlGroup}`;
      if (usedCombinations.has(combination)) {
        setTimeout(() => {
          message.error(
            `第${row}行的处理组和比较组组合(${treatmentGroup}/${controlGroup})与之前的行重复`
          );
        }, 500);
        return; // 遇到错误立即终止
      }

      // 添加比较方式字段
      const compareMethod = `${treatmentGroup}/${controlGroup}`;

      // 将有效数据添加到结果数组
      validData.push({
        ...item,
        id: item.id || nanoid(), // 确保有唯一ID
        compareMethod,
      });

      // 记录已使用的组合
      usedCombinations.add(combination);
    }

    setCompareGroupData(validData);
    setTimeout(() => {
      message.success(`成功导入${validData.length}条有效数据`);
    }, 500);
  };

  const deleteLine = () => {
    if (!selectedRowKeys.length) {
      message.warning("请选择需要删除的比较组");
      return;
    }
    const targetData = compareGroupData.filter(
      (item) => !selectedRowKeys.includes(item.id)
    );
    setCompareGroupData(targetData);
    setSelectedRowKeys([]);
  };

  const disabled = useMemo(() => {
    let flag = true;
    if (groupOptions.length) {
      flag = !groupOptions?.every((item) => !!item.value);
    }
    return flag;
  }, [groupOptions]);

  return (
    <>
      <Card
        title={"比较组"}
        className={style.card}
      >
        <BaseButton
          type={"primary"}
          onClick={addTableData}
          disabled={disabled}
          icon={"icon-table_addition"}
          className={style.btn}
        >
          添加行
        </BaseButton>
        <BaseButton
          type="danger"
          icon={"icon-table_del"}
          onClick={deleteLine}
          disabled={disabled}
          className={style.btn}
        >
          删除行
        </BaseButton>
        <BaseButton
          type="cancel"
          icon={"icon-import_file"}
          disabled={disabled}
          onClick={() => {
            setImportModal(true);
          }}
          className={style.btn}
        >
          在线导入
        </BaseButton>
        <ImportDataTableModal
          isHeader={true}
          dataSource={compareGroupData}
          columns={columns.slice(1, 3)}
          open={importModal}
          setOpen={setImportModal}
          list={handleImportData}
        />
        <EditTable
          dataSource={compareGroupData}
          setDataSource={setCompareGroupData}
          columns={columns}
          rowKey={"id"}
          groupOptions={groupOptions}
          rowSelection={{
            selectedRowKeys,
            onChange: (keys) => {
              setSelectedRowKeys(keys);
            },
          }}
          pagination={{
            current: pagesObj.page,
            pageSize: pagesObj.size,
            total: compareGroupData.length,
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

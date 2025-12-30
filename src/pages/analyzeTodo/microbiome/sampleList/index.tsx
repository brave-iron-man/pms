import { useEffect, useRef, useState } from "react";
import { Card, message } from "antd";
import { BaseButton } from "@/uiComponents";
import EditTable from "../../components/editTable";
import AddSampleButton from "./addSampleButton";
import ImportDataTableModal from "@/components/importDataTableModal";
import { SAMPNAME_GROUP_NAME_RE } from "@/utils/regular";
import AddGroupButton from "./addGroupButton";
import { analyzeManageStore } from "@/stores";
import DeleteGroupButton from "../../macroVirus/sampleList/deleteGroupButton";
import { addGroupColumns, separateGroupNameFields } from "@/utils/addGroups";
import style from "./index.module.scss";

interface IProps {
  isCloudSystem: boolean;
  fullSampleList: ObjType[];
  sampleList: ObjType[];
  setSampleList: (data: ObjType[]) => void;
}
const Index: React.FC<IProps> = (props) => {
  const { isCloudSystem, fullSampleList, sampleList, setSampleList } = props;
  const [restData, setRestData] = useState<ObjType[]>(fullSampleList);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [pagesObj, setPagesObj] = useState<PageSizeType>({
    page: 1,
    size: 10,
  });
  const [importModal, setImportModal] = useState<boolean>(false);
  const { groupTableDetail } = analyzeManageStore;

  const [columns, setColumns] = useState<ObjType[]>([
    {
      title: (
        <div style={{ display: "inline-block" }}>
          <div>序号</div>
          <div>Num.</div>
        </div>
      ),
      titleName: "序号",
      render: (_: React.Key, record: ObjType, index: number) => {
        return (
          (pagesObj.size as number) * ((pagesObj.page as number) - 1) +
          index +
          1
        );
      },
    },
    {
      title: (
        <div style={{ display: "inline-block" }}>
          <div>订单编号</div>
          <div>orderID</div>
        </div>
      ),
      titleName: "订单编号",
      required: true,
      editable: false,
      dataIndex: "sample_bath",
    },
    {
      title: (
        <div style={{ display: "inline-block" }}>
          <div>样品名称</div>
          <div>#SampleID</div>
        </div>
      ),
      titleName: "样品名称",
      required: true,
      editable: false,
      dataIndex: "name_cn",
    },
    {
      title: (
        <div style={{ display: "inline-block" }}>
          <div>标签序列信息(外源数据)</div>
          <div>BarcodeSequence</div>
        </div>
      ),
      titleName: "标签序列信息(外源数据)",
      editable: true,
      dataIndex: "other_tag_seq",
    },
    {
      title: (
        <div style={{ display: "inline-block" }}>
          <div>测序前引物信息(可不填写)</div>
          <div>LinkerPrimerSequence</div>
        </div>
      ),
      titleName: "测序前引物信息",
      editable: true,
      dataIndex: "primer_seq",
    },
    {
      title: (
        <div style={{ display: "inline-block" }}>
          <div>组名1</div>
          <div>Treat1</div>
        </div>
      ),
      titleName: "组名1",
      editable: true,
      required: true,
      regex: SAMPNAME_GROUP_NAME_RE,
      regexMessage:
        "必须是英文字母开头的字母数字下划线组成的字符串，且长度不能超过12个字符",
      dataIndex: "groupName1",
    },
    {
      title: (
        <div style={{ display: "inline-block" }}>
          <div>结题报告中展示的样品名称</div>
          <div>Description</div>
        </div>
      ),
      titleName: "结题报告中展示的样品名称",
      editable: true,
      required: true,
      regex: SAMPNAME_GROUP_NAME_RE,
      regexMessage:
        "必须是英文字母开头的字母数字下划线组成的字符串，且长度不能超过12个字符",
      dataIndex: "rep_samName",
    },
    {
      title: (
        <div style={{ display: "inline-block" }}>
          <div>备注</div>
          <div>Remarks</div>
        </div>
      ),
      titleName: "备注",
      editable: true,
      dataIndex: "remark",
    },
  ]);

  const addSampleData = (data: ObjType[]) => {
    const enableValues = data
      .map((item) => {
        const flag = sampleList.every((list) => list.name_cn !== item.name_cn);
        if (flag) {
          return item;
        } else {
          message.warning(`${item.name_cn} 已存在`);
        }
      })
      .filter(Boolean);
    setSampleList([...sampleList, ...enableValues] as any);
  };

  const deleteSample = () => {
    if (!selectedRowKeys.length) {
      message.warning("请选择需要删除的样品");
      return;
    }
    const restValues = sampleList.filter((item) =>
      selectedRowKeys.includes(item.id)
    );
    const targetData = sampleList.filter(
      (item) => !selectedRowKeys.includes(item.id)
    );
    setRestData(restValues);
    setSampleList(targetData);
    setSelectedRowKeys([]);
  };

  const handleImportData = (data: ObjType[]) => {
    if (!data || data.length === 0) {
      setTimeout(() => {
        message.error("导入数据不能为空");
      }, 1000);
      return;
    }

    // 获取所有以groupName开头的字段
    const groupNameFields =
      data.length > 0
        ? Object.keys(data[0]).filter((key) => key.startsWith("groupName"))
        : [];

    if (isCloudSystem) {
      // 上云平台校验规则
      let hasError = false;

      // 1. 校验groupName1字段
      for (let i = 0; i < data.length; i++) {
        const row = data[i];

        // groupName1字段不能为空
        if (!row.groupName1?.trim()) {
          setTimeout(() => {
            message.error(`第${i + 1}行的组名1(GroupName1)字段不能为空`);
          }, 1000);
          hasError = true;
          break;
        }

        // groupName1字段要符合正则表达式
        if (!SAMPNAME_GROUP_NAME_RE.test(row.groupName1)) {
          setTimeout(() => {
            message.error(`第${i + 1}行的组名1(GroupName1)字段不符合命名规则`);
          }, 1000);
          hasError = true;
          break;
        }

        // rep_samName字段不能为空
        if (!row.rep_samName?.trim()) {
          setTimeout(() => {
            message.error(
              `第${i + 1}行的结题报告中展示的样品名称(rep_samName)字段不能为空`
            );
          }, 1000);
          hasError = true;
          break;
        }

        // rep_samName字段要符合正则表达式
        if (!SAMPNAME_GROUP_NAME_RE.test(row.rep_samName)) {
          setTimeout(() => {
            message.error(
              `第${
                i + 1
              }行的结题报告中展示的样品名称(rep_samName)字段不符合命名规则`
            );
          }, 1000);
          hasError = true;
          break;
        }
      }

      if (hasError) return;

      // 2. 检查groupName1的所有值不能全部相同
      const groupName1Values = data.map((row) => row.groupName1);
      const firstGroupName1 = groupName1Values[0];
      const allSameGroupName1 = groupName1Values.every(
        (value) => value === firstGroupName1
      );
      if (allSameGroupName1) {
        setTimeout(() => {
          message.error("组名1(GroupName1)的所有值不能全部相同");
        }, 1000);
        return;
      }

      // 3. 检查rep_samName的值必须是唯一的
      const repSamNameSet = new Set();
      for (let i = 0; i < data.length; i++) {
        const repSamName = data[i].rep_samName;
        if (repSamNameSet.has(repSamName)) {
          setTimeout(() => {
            message.error(
              `第${i + 1}行的结题报告中展示的样品名称(rep_samName)与其他行重复`
            );
          }, 1000);
          return;
        }
        repSamNameSet.add(repSamName);
      }
    } else {
      // 线下分析校验规则
      let hasError = false;

      // 1. 校验rep_samName字段
      for (let i = 0; i < data.length; i++) {
        const row = data[i];

        // rep_samName字段不能为空
        if (!row.rep_samName?.trim()) {
          setTimeout(() => {
            message.error(
              `第${i + 1}行的结题报告中展示的样品名称(rep_samName)字段不能为空`
            );
          }, 1000);
          hasError = true;
          break;
        }

        // rep_samName字段要符合正则表达式
        if (!SAMPNAME_GROUP_NAME_RE.test(row.rep_samName)) {
          setTimeout(() => {
            message.error(
              `第${
                i + 1
              }行的结题报告中展示的样品名称(rep_samName)字段不符合命名规则`
            );
          }, 1000);
          hasError = true;
          break;
        }
      }

      if (hasError) return;

      // 2. 检查rep_samName的值必须是唯一的
      const repSamNameSet = new Set();
      for (let i = 0; i < data.length; i++) {
        const repSamName = data[i].rep_samName;
        if (repSamNameSet.has(repSamName)) {
          setTimeout(() => {
            message.error(
              `第${i + 1}行的结题报告中展示的样品名称(rep_samName)与其他行重复`
            );
          }, 1000);
          return;
        }
        repSamNameSet.add(repSamName);
      }

      // 3. 校验所有以groupName开头的字段
      for (const field of groupNameFields) {
        // 检查该字段的所有值不能全为空
        const hasValue = data.some((row) => row[field]?.trim());
        if (!hasValue) {
          setTimeout(() => {
            message.error(`组名字段(${field})的所有值不能全为空`);
          }, 1000);
          hasError = true;
          break;
        }

        // 检查该字段的所有非空值是否符合正则表达式
        for (let i = 0; i < data.length; i++) {
          const value = data[i][field];
          if (value?.trim() && !SAMPNAME_GROUP_NAME_RE.test(value)) {
            setTimeout(() => {
              message.error(`第${i + 1}行的组名字段(${field})不符合命名规则`);
            }, 1000);
            hasError = true;
            break;
          }
        }

        if (hasError) break;
      }

      if (hasError) return;

      // 4. 检查所有以groupName开头的字段之间不能完全相同
      for (let i = 0; i < groupNameFields.length; i++) {
        for (let j = i + 1; j < groupNameFields.length; j++) {
          const field1 = groupNameFields[i];
          const field2 = groupNameFields[j];

          // 获取两个字段的所有值
          const values1 = data.map((row) => row[field1]);
          const values2 = data.map((row) => row[field2]);

          // 比较两个字段的所有值是否完全相同
          if (JSON.stringify(values1) === JSON.stringify(values2)) {
            setTimeout(() => {
              message.error(
                `组名字段(${field1})和(${field2})的所有值完全相同，请检查`
              );
            }, 1000);
            hasError = true;
            break;
          }
        }

        if (hasError) break;
      }

      if (hasError) return;
    }

    // 校验通过，执行导入操作
    setSampleList(data);
    setTimeout(() => {
      message.success("数据导入成功");
    }, 1000);
  };

  // 导出数据为Excel文件
  const handleExportData = () => {
    if (!sampleList.length) {
      message.warning("没有可导出的数据");
      return;
    }

    // 导入xlsx库
    import("xlsx")
      .then((XLSX) => {
        // 构建表头映射（列标题 -> dataIndex）
        const headerMap = columns.reduce((map, col) => {
          if (col.dataIndex) {
            map[col.titleName as string] = col.dataIndex;
          }
          return map;
        }, {} as Record<string, string>);

        // 准备Excel数据
        const headers = Object.keys(headerMap);
        const rows = sampleList.map((item) => {
          return headers.map((header) => item[headerMap[header]] || "");
        });

        // 创建工作簿和工作表
        const worksheet = XLSX.utils.aoa_to_sheet([headers, ...rows]);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "样本列表");

        // 导出文件
        XLSX.writeFile(workbook, "样本列表.xlsx");
        message.success("数据导出成功");
      })
      .catch((error) => {
        console.error("导出数据失败:", error);
        message.error("数据导出失败，请稍后重试");
      });
  };

  const addGroupData = (num: number) => {
    const updatedColumns = addGroupColumns(num, columns);
    setColumns(updatedColumns);
  };

  // 查找 sampleList 中所有以 groupName 开头的属性（除了 groupName1）
  const findAdditionalGroupNames = (data: ObjType[]): number[] => {
    const groupNumbers: number[] = [];

    if (data.length > 0) {
      // 遍历所有数据项
      data.forEach((item) => {
        // 遍历每个对象的属性
        Object.keys(item).forEach((key) => {
          // 检查是否以 groupName 开头且不是 groupName1
          if (key.startsWith("groupName") && key !== "groupName1") {
            const match = key.match(/^groupName(\d+)$/);
            if (match) {
              const num = parseInt(match[1], 10);
              if (!isNaN(num) && !groupNumbers.includes(num)) {
                groupNumbers.push(num);
              }
            }
          }
        });
      });
    }

    // 排序并返回
    return groupNumbers.sort((a, b) => a - b);
  };

  const addGroupCountRef = useRef<number>(0);

  // 当 sampleList 变化时，检查并添加额外的 groupName 列
  useEffect(() => {
    if (isCloudSystem) {
      const newColumns = columns.filter((item: ObjType) => {
        return (
          !item.dataIndex?.startsWith("groupName") ||
          item.dataIndex === "groupName1"
        );
      });
      setColumns(newColumns);
    } else {
      const groupNumbers = findAdditionalGroupNames(sampleList);
      addGroupCountRef.current += 1;
      if (addGroupCountRef.current === 2) {
        // 只处理大于1的数字（因为groupName1已经存在）
        const additionalGroups = groupNumbers.filter((num) => num > 1);

        if (additionalGroups.length > 0) {
          // 获取当前列的副本
          let updatedColumns = [...columns];

          // 找到 groupName1 的位置
          const groupName1Index = updatedColumns.findIndex(
            (col) => col.dataIndex === "groupName1"
          );

          // 确定插入位置（在 groupName1 之后）
          const insertPosition =
            groupName1Index !== -1
              ? groupName1Index + 1
              : updatedColumns.length - 1;

          // 生成需要添加的列
          const newColumns: ObjType[] = additionalGroups.map((num) => ({
            title: (
              <div style={{ display: "inline-block" }}>
                <div>组名{num}</div>
                <div>Treat{num}</div>
              </div>
            ),
            titleName: `组名${num}`,
            editable: true,
            required: false,
            dataIndex: `groupName${num}`,
          }));

          // 插入新列
          updatedColumns.splice(insertPosition, 0, ...newColumns);
          setColumns(updatedColumns);
        }
      }
    }
  }, [isCloudSystem, sampleList]);

  useEffect(() => {
    if (sampleList && sampleList.length) {
      const data = fullSampleList.filter((item) => {
        return sampleList.every((sample) => {
          return sample.name_cn !== item.name_cn;
        });
      });
      setRestData(data);
    }
  }, [sampleList, fullSampleList]);

  useEffect(() => {
    if (isCloudSystem) {
      const newSampleList = sampleList.map((sample: ObjType) => {
        for (const k in sample) {
          if (k.startsWith("groupName") && k !== "groupName1") {
            delete sample[k];
          }
        }
        return sample;
      });
      setSampleList(newSampleList);
    }
  }, [isCloudSystem]);

  return (
    <>
      <Card
        title={"样本列表"}
        className={style.card}
      >
        {groupTableDetail.microbiome.tab === 1 && (
          <>
            {!isCloudSystem && (
              <>
                <AddGroupButton onChange={addGroupData} />
                <DeleteGroupButton
                  columns={columns}
                  onChange={setColumns}
                  setSampleList={setSampleList}
                />
              </>
            )}
            <AddSampleButton
              fullSampleList={fullSampleList}
              restData={restData}
              onChange={addSampleData}
            />
            <BaseButton
              type="danger"
              icon={"icon-del_samples1"}
              style={{ marginRight: "16px" }}
              onClick={deleteSample}
            >
              删除样品
            </BaseButton>
            <BaseButton
              type="cancel"
              style={{ marginRight: "16px" }}
              onClick={() => {
                setImportModal(true);
              }}
              icon={"icon-import_file"}
            >
              在线导入
            </BaseButton>
            <BaseButton
              type="cancel"
              icon={"icon-down"}
              onClick={handleExportData}
            >
              导出数据
            </BaseButton>
          </>
        )}
        <ImportDataTableModal
          isHeader={true}
          dataSource={sampleList}
          columns={columns.slice(1).map((item) => ({
            ...item,
            title: item.titleName,
          }))}
          open={importModal}
          setOpen={setImportModal}
          list={handleImportData}
        />
        <EditTable
          dataSource={sampleList}
          setDataSource={setSampleList}
          columns={columns}
          rowKey={"id"}
          scroll={{ x: 1500 }}
          rowSelection={{
            selectedRowKeys,
            onChange: (keys) => {
              setSelectedRowKeys(keys);
            },
          }}
          pagination={{
            current: pagesObj.page,
            pageSize: pagesObj.size,
            total: sampleList.length,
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

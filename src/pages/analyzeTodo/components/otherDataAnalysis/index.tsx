import React, { useState } from "react";
import { Form, Input, message, Upload } from "antd";
import { BaseModal, BaseButton } from "@/uiComponents";
import Explain from "./explain";
import FileRulesExplain from "./fileRulesExplain";
import EditTable from "../editTable";
import ImportDataTableModal from "@/components/importDataTableModal";
import { SAMPNAME_GROUP_NAME_RE } from "@/utils/regular";
import * as XLSX from "xlsx";
import { nanoid } from "nanoid";

interface IProps {
  sample_bath: string;
  open: boolean;
  setOpen: (open: boolean) => void;
  onChange: (data: ObjType) => void;
}

const Index: React.FC<IProps> = (props) => {
  const [form] = Form.useForm();
  const { open, setOpen, sample_bath, onChange } = props;
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [pagesObj, setPagesObj] = useState<PageSizeType>({
    page: 1,
    size: 10,
  });
  const [dataSource, setDataSource] = useState<ObjType[]>([]);
  const [importModal, setImportModal] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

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
      editable: false,
      dataIndex: "sample_bath",
    },
    {
      title: "样品名称",
      editable: true,
      required: true,
      regex: SAMPNAME_GROUP_NAME_RE,
      regexMessage:
        "必须是英文字母开头的字母数字下划线组成的字符串，且长度不能超过12个字符",
      dataIndex: "name_cn",
    },
    {
      title: "结题报告中展示的样品名称",
      editable: true,
      required: false,
      dataIndex: "rep_samName",
      regex: SAMPNAME_GROUP_NAME_RE,
      regexMessage:
        "必须是英文字母开头的字母数字下划线组成的字符串，且长度不能超过12个字符",
    },
    {
      title: "备注",
      editable: true,
      dataIndex: "remark",
    },
  ];

  const addTableData = () => {
    setDataSource([
      ...dataSource,
      {
        id: nanoid(),
        sample_bath: `WY${sample_bath}`,
        name_cn: "",
        rep_samName: "",
        remark: "",
      },
    ]);
  };

  const handleImportData = (data: ObjType[]) => {
    const datas: ObjType[] = [];
    const repSamNameSet = new Set<string>(); // 用于存储已经出现过的rep_samName值

    for (let i = 0; i < data.length; i++) {
      // 校验样品名称不能为空
      if (!data[i].name_cn) {
        setTimeout(() => {
          message.error("样品名称不能为空！");
        }, 500);
        return;
      }
      // 校验样品名称符合正则表达式
      if (!SAMPNAME_GROUP_NAME_RE.test(data[i].name_cn)) {
        setTimeout(() => {
          message.error(
            "样品名称格式不正确！必须以英文字母开头，后跟字母、数字或下划线，长度不超过12个字符，且不能是保留词"
          );
        }, 500);
        return;
      }
      // 校验结题报告中展示的样品名称符合正则表达式（如果存在）
      if (
        data[i].rep_samName &&
        !SAMPNAME_GROUP_NAME_RE.test(data[i].rep_samName)
      ) {
        setTimeout(() => {
          message.error(
            "结题报告中展示的样品名称格式不正确！必须以英文字母开头，后跟字母、数字或下划线，长度不超过12个字符，且不能是保留词"
          );
        }, 500);
        return;
      }
      // 校验结题报告中展示的样品名称唯一性
      if (data[i].rep_samName) {
        if (repSamNameSet.has(data[i].rep_samName)) {
          setTimeout(() => {
            message.error(
              `结题报告中展示的样品名称[${data[i].rep_samName}]重复！`
            );
          }, 500);
          return;
        }
        repSamNameSet.add(data[i].rep_samName);
      }
      datas.push({
        ...data[i],
        sample_bath: `WY${sample_bath}`,
      });
    }
    setDataSource(datas);
  };

  // 处理Excel文件导入
  const handleFileImport = (file: File) => {
    setLoading(true);
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = e.target?.result;
        const workbook = XLSX.read(data, { type: "binary" });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        // 解析Excel数据为JSON格式
        const jsonData = XLSX.utils.sheet_to_json(worksheet);

        // 处理解析后的数据，添加ID并确保字段正确
        const processedData = jsonData.map((item: any) => ({
          id: nanoid(),
          sample_bath: `WY${sample_bath}` || "",
          name_cn: item["样品名称"] || item.name_cn || "",
          rep_samName:
            item["结题报告中展示的样品名称"] || item.rep_samName || "",
          remark: item["备注"] || item.remark || "",
        }));

        // 校验导入的数据
        const repSamNameSet = new Set<string>(); // 用于存储已经出现过的rep_samName值

        for (let i = 0; i < processedData.length; i++) {
          const dataItem = processedData[i];
          // 校验样品名称不能为空
          if (!dataItem.name_cn) {
            throw new Error("样品名称不能为空！");
          }
          // 校验样品名称符合正则表达式
          if (!SAMPNAME_GROUP_NAME_RE.test(dataItem.name_cn)) {
            throw new Error(
              "样品名称格式不正确！必须以英文字母开头，后跟字母、数字或下划线，长度不超过12个字符，且不能是保留词"
            );
          }
          // 校验结题报告中展示的样品名称符合正则表达式（如果存在）
          if (
            dataItem.rep_samName &&
            !SAMPNAME_GROUP_NAME_RE.test(dataItem.rep_samName)
          ) {
            throw new Error(
              "结题报告中展示的样品名称格式不正确！必须以英文字母开头，后跟字母、数字或下划线，长度不超过12个字符，且不能是保留词"
            );
          }
          // 校验结题报告中展示的样品名称唯一性
          if (dataItem.rep_samName) {
            if (repSamNameSet.has(dataItem.rep_samName)) {
              throw new Error(
                `结题报告中展示的样品名称[${dataItem.rep_samName}]重复！`
              );
            }
            repSamNameSet.add(dataItem.rep_samName);
          }
        }

        // 添加到数据源
        setDataSource(processedData);
        setTimeout(() => {
          message.success(`成功导入 ${processedData.length} 条数据`);
        }, 500);
      } catch (error) {
        console.error("文件解析错误:", error);
        message.error("文件解析失败，请检查文件格式是否正确");
      } finally {
        setLoading(false);
      }
    };
    reader.readAsBinaryString(file);
    return false; // 阻止默认上传行为
  };

  const deleteTableData = () => {
    if (!selectedRowKeys.length) {
      message.warning("请选择需要删除的行");
      return;
    }
    const tarhetValues = dataSource.filter(
      (item) => !selectedRowKeys.includes(item.id)
    );
    setDataSource(tarhetValues);
    setSelectedRowKeys([]);
  };

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      // 校验dataSource不能为空
      if (!dataSource || dataSource.length === 0) {
        setTimeout(() => {
          message.error("数据不能为空！");
        }, 500);
        return;
      }

      // 校验dataSource中每个数据项的name_cn字段不能为空
      for (let i = 0; i < dataSource.length; i++) {
        if (!dataSource[i].name_cn) {
          setTimeout(() => {
            message.error(`第${i + 1}行的样品名称不能为空`);
          }, 500);
          return;
        }
      }

      onChange({
        ...values,
        sampleList: dataSource,
      });
      setOpen(false);
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <BaseModal
      width={1000}
      open={open}
      title={"跨源数据分析申请"}
      onCancel={() => setOpen(false)}
      onOk={handleOk}
    >
      <Explain />
      <Form
        form={form}
        style={{ marginTop: "20px" }}
        layout="horizontal"
      >
        <Form.Item
          label="其他来源数据链接"
          name="sources_link"
          rules={[{ required: true, message: "请填写其他来源数据链接" }]}
        >
          <Input />
        </Form.Item>
      </Form>
      <FileRulesExplain />
      <div style={{ margin: "20px 0" }}>
        <BaseButton
          type="primary"
          onClick={addTableData}
          icon={"icon-table_addition"}
          style={{ marginRight: "10px" }}
        >
          添加行
        </BaseButton>
        <BaseButton
          type="danger"
          onClick={deleteTableData}
          icon={"icon-del_samples1"}
          style={{ marginRight: "10px" }}
        >
          删除行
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
        <ImportDataTableModal
          isHeader={true}
          dataSource={dataSource}
          columns={columns.slice(2, columns.length)}
          open={importModal}
          setOpen={setImportModal}
          list={handleImportData}
        />
        <Upload
          beforeUpload={handleFileImport}
          showUploadList={false}
          accept=".xlsx, .xls"
        >
          <BaseButton
            type="cancel"
            icon={"icon-import_file"}
            loading={loading}
            style={{ marginRight: "10px" }}
          >
            导入文件
          </BaseButton>
        </Upload>
        <BaseButton
          type={"cancel"}
          icon={"icon-download_template"}
          onClick={() => {
            const link = document.createElement("a");
            link.href = "/files/otherDataSource.xlsx";
            link.download = "otherDataSource.xlsx";
            link.click();
          }}
        >
          下载模板
        </BaseButton>
      </div>
      <EditTable
        dataSource={dataSource}
        setDataSource={setDataSource}
        columns={columns}
        rowKey={"id"}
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
    </BaseModal>
  );
};

export default Index;

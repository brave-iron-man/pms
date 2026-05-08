import React, { useEffect, useMemo, useState } from "react";
import { DatePicker, Form, message, Table } from "antd";
import { BaseButton, BaseModal } from "@/uiComponents";
import { EditableRow, EditableCell } from "../editableModule";
import ButtonModalPool from "../buttonModalPool";
import { TableRowSelection } from "antd/es/table/interface";
import { contractManageStore } from "@/stores";
import { FormInstance } from "antd/lib";
import dayjs from "dayjs";
import "../styles/edittable.scss";

interface ListDataType {
  invoiceInfo: ObjType[];
  contractInfo: ObjType[];
  proposalTaskInfo: ObjType[];
}

interface IProps {
  form: FormInstance;
  detailData: ListDataType;
  resultList: ListDataType;
  setResultList: (data: ListDataType) => void;
}

const NAME_MAP: ObjType = {
  0: "入库中",
  1: "预实验中",
  2: "待启动",
  3: "建库中",
  4: "上机中",
  5: "实验数据质控中",
  6: "待提交分组表",
  7: "分析中",
  8: "分析审核中",
  9: "已结题",
  10: "待结算",
  11: "待交付",
  12: "待交付原始数据",
  13: "已交付",
  14: "已归档",
};

const Index: React.FC<IProps> = (props) => {
  const { billApplicationDetail } = contractManageStore;
  const { type } = billApplicationDetail;
  const { form, detailData, resultList, setResultList } = props;
  const [dataSource, setDataSource] = useState<ObjType[]>([]);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [deletedKeys, setDeletedKeys] = useState<React.Key[]>([]);
  const [restRows, setRestRows] = useState<ObjType[]>([]);
  const [pagesObj, setPagesObj] = useState<PageSizeType>({
    page: 1,
    size: 10,
  });
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const reconcile_start = Form.useWatch("reconcile_start", form);
  const reconcile_end = Form.useWatch("reconcile_end", form);
  const dimension = Form.useWatch("dimension", form);
  const handleDelete = () => {
    if (!selectedRowKeys.length) {
      message.warning("请选择要删除的数据");
      return;
    }
    // 显示删除确认弹窗
    setDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    // 执行删除逻辑
    const newData = detailData.proposalTaskInfo.filter(
      (item) =>
        !selectedRowKeys.includes(item.id) && !deletedKeys.includes(item.id),
    );
    const poolData = detailData.proposalTaskInfo.filter(
      (item) =>
        selectedRowKeys.includes(item.id) || deletedKeys.includes(item.id),
    );
    setDeletedKeys([...deletedKeys, ...poolData.map((item) => item.id)]);
    setDataSource(newData);
    setRestRows(poolData);
    setResultList({
      ...resultList,
      proposalTaskInfo: newData,
    });
    // 关闭弹窗
    setDeleteModalOpen(false);
    setSelectedRowKeys([]);
  };

  const defaultColumns: ObjType[] = [
    {
      title: "开题单号",
      dataIndex: "task_code",
      fixed: "left",
      width: 160,
      editable: true,
    },
    {
      title: "项目状态",
      dataIndex: "project_status",
      width: 140,
      editable: true,
      type: "select",
      options: Object.values(NAME_MAP).map((item: ObjType, index: number) => ({
        label: item,
        value: index,
      })),
      render: (num: number) => {
        return NAME_MAP[num] || "";
      },
    },
    {
      title: "子项目编号",
      dataIndex: "sub_project_code",
      width: 160,
      editable: true,
    },

    {
      title: "开题单类型",
      dataIndex: "proposal_type",
      width: 150,
      editable: true,
    },
    {
      title: "开题样本数量",
      dataIndex: "sample_num",
      width: 160,
      editable: true,
    },
    {
      title: "测序平台",
      dataIndex: "seq_machine",
      width: 140,
      editable: true,
    },
    {
      title: "入库单号",
      dataIndex: "storage_codes",
      width: 140,
      editable: true,
    },
    {
      title: "收样日期",
      dataIndex: "collect_date",
      width: 140,
      editable: true,
      type: "date",
    },
    {
      title: "开题日期",
      dataIndex: type === "create" ? "proposal_time" : "proposal_start",
      width: 140,
      editable: true,
      type: "date",
    },
    {
      title: "结题日期",
      dataIndex: type === "create" ? "completion_time" : "proposal_end",
      width: 140,
      editable: true,
      type: "date",
    },
    {
      title: "开题金额",
      dataIndex: type === "create" ? "proposal_amount" : "opening_money",
      width: 140,
      editable: true,
    },
    {
      title: "开题预核销金额",
      dataIndex: "verify_amt",
      width: 160,
      editable: false,
    },
    {
      title: "结题金额",
      dataIndex: "closed_money",
      width: 140,
      editable: true,
    },
    {
      title: "结题核销金额",
      dataIndex: "written_closed_money",
      width: 160,
      editable: true,
    },
    {
      title: "开题应收金额",
      dataIndex: "rec_amt",
      width: 160,
      editable: false,
    },
    {
      title: "结题应收金额",
      dataIndex: "rec_closing_money",
      width: 160,
      editable: false,
    },
    {
      title: "应收账龄",
      dataIndex: "rec_age",
      width: 140,
      editable: true,
    },
  ];

  const handleSave = (row: ObjType) => {
    const newData = [...dataSource];
    const index = newData.findIndex((item) => row.id === item.id);
    const item = newData[index];
    newData.splice(index, 1, {
      ...item,
      ...row,
    });
    setDataSource(newData);
    // 同步更新resultList，更新proposalTaskInfo部分
    setResultList({
      ...resultList,
      proposalTaskInfo: newData,
    });
  };

  const columns: any = useMemo(() => {
    const columnData = defaultColumns.map((col) => {
      if (!col.editable) {
        return col;
      }
      return {
        ...col,
        onCell: (record: ObjType) => ({
          record,
          editable: col.editable,
          dataIndex: col.dataIndex,
          title: col.title,
          handleSave,
          type: col.type,
          require: col.required,
          options: col.options,
        }),
      };
    });
    columnData.unshift({
      title: "序号",
      width: 50,
      render: (_: number, record: any, index: number) =>
        pagesObj?.size! * (pagesObj?.page! - 1) + index + 1,
    });
    return columnData;
  }, [pagesObj, defaultColumns, dataSource]);

  const tableSelect: TableRowSelection<ObjType>["onChange"] = (
    newSelectedRowKeys,
  ) => {
    setSelectedRowKeys(newSelectedRowKeys);
  };

  const tableChange = (page: number, size: number) => {
    setPagesObj({ page, size });
  };

  // 求和：数量 + 所有金额字段
  const totals = useMemo(() => {
    const calc = (field: string) =>
      dataSource.reduce((sum, item) => sum + (Number(item[field]) || 0), 0);

    return {
      sample_num: calc("sample_num"), // 开题样本数量
      proposal_amount: calc(
        type === "create" ? "proposal_amount" : "opening_money",
      ), // 开题金额
      verify_amt: calc("verify_amt"), // 开题预核销金额
      closed_money: calc("closed_money"), // 结题金额
      written_closed_money: calc("written_closed_money"), // 结题核销金额
      rec_amt: calc("rec_amt"), // 开题应收金额
      rec_closing_money: calc("rec_closing_money"), // 结题应收金额
    };
  }, [dataSource, type]);

  useEffect(() => {
    setDataSource(detailData.proposalTaskInfo);
  }, [detailData]);

  useEffect(() => {
    if (dataSource.length === 0) {
      setDeletedKeys([]);
    }
  }, [dataSource]);

  useEffect(() => {
    const FIELD_MAP: ObjType = {
      0: {
        label: "开题日期",
        field: type === "create" ? "proposal_time" : "proposal_start",
      },
      1: {
        label: "结题日期",
        field: type === "create" ? "completion_time" : "proposal_end",
      },
      2: {
        label: "收样日期",
        field: "collect_date",
      },
    };
    if (FIELD_MAP[dimension] && reconcile_start && reconcile_end) {
      const start = new Date(reconcile_start).getTime();
      const end = new Date(reconcile_end).getTime();
      const flag = dataSource.every((item: ObjType) => {
        if (item[FIELD_MAP[dimension].field]) {
          return (
            new Date(item[FIELD_MAP[dimension].field]).getTime() > start &&
            new Date(item[FIELD_MAP[dimension].field]).getTime() < end
          );
        }
        return true;
      });
      if (!flag) {
        message.error(`${FIELD_MAP[dimension].label}不在对账起止日期内！`);
      }
    }
  }, [dataSource, dimension, type, reconcile_start, reconcile_end]);

  return (
    <div style={{ padding: "16px" }}>
      <ButtonModalPool
        defaultColumns={defaultColumns}
        restData={restRows}
        disabled={type === "view"}
        setVaule={(newDataSource: ObjType[]) => {
          // 同时更新dataSource和resultList
          const arr = [...newDataSource, ...dataSource];
          setDataSource(arr);
          setResultList({
            ...resultList,
            proposalTaskInfo: arr,
          });
        }}
      />
      <BaseButton
        type={"danger"}
        style={{ marginBottom: "16px" }}
        onClick={handleDelete}
        disabled={type === "view"}
      >
        删除
      </BaseButton>

      <BaseModal
        title="删除确认"
        titleIcon="icon-del1"
        open={deleteModalOpen}
        onOk={confirmDelete}
        onCancel={() => setDeleteModalOpen(false)}
      >
        <span>确认删除吗？</span>
      </BaseModal>
      <Table<ObjType>
        components={{
          body: { row: EditableRow, cell: EditableCell },
        }}
        rowClassName={() => "editable-row"}
        bordered
        dataSource={dataSource}
        scroll={{ x: 2500 }}
        rowKey={"id"}
        rowSelection={{ selectedRowKeys, onChange: tableSelect }}
        pagination={{
          total: dataSource.length,
          showTotal: (total) => `共 ${total} 条`,
          showSizeChanger: true,
          showQuickJumper: true,
          pageSizeOptions: ["10", "20", "50", "100"],
          current: pagesObj.page,
          pageSize: pagesObj.size,
          onChange: tableChange,
        }}
        columns={columns}
        summary={() => (
          <Table.Summary fixed>
            <Table.Summary.Row>
              {/* 0 选择框 */}
              <Table.Summary.Cell index={0}>
                <div style={{ textAlign: "center", fontWeight: "bold" }}>
                  总计
                </div>
              </Table.Summary.Cell>

              {/* 1 序号 */}
              <Table.Summary.Cell index={1} />
              {/* 2 开题单号 */}
              <Table.Summary.Cell index={2} />
              {/* 3 项目状态 */}
              <Table.Summary.Cell index={3} />
              {/* 4 子项目编号 */}
              <Table.Summary.Cell index={4} />
              {/* 5 开题单类型 */}
              <Table.Summary.Cell index={5} />

              {/* 6 开题样本数量 */}
              <Table.Summary.Cell index={6}>
                <div
                  style={{
                    textAlign: "center",
                    fontWeight: "bold",
                  }}
                >
                  {totals.sample_num}
                </div>
              </Table.Summary.Cell>

              {/* 7 测序平台 */}
              <Table.Summary.Cell index={7} />
              {/* 8 入库单号 */}
              <Table.Summary.Cell index={8} />
              {/* 9 收样日期 */}
              <Table.Summary.Cell index={9} />
              {/* 10 开题日期 */}
              <Table.Summary.Cell index={10} />
              {/* 11 结题日期 */}
              <Table.Summary.Cell index={11} />

              {/* 12 开题金额 */}
              <Table.Summary.Cell index={12}>
                <div
                  style={{
                    textAlign: "center",
                    fontWeight: "bold",
                  }}
                >
                  {totals.proposal_amount}
                </div>
              </Table.Summary.Cell>

              {/* 13 开题预核销金额 */}
              <Table.Summary.Cell index={13}>
                <div
                  style={{
                    textAlign: "center",
                    fontWeight: "bold",
                  }}
                >
                  {totals.verify_amt}
                </div>
              </Table.Summary.Cell>

              {/* 14 结题金额 */}
              <Table.Summary.Cell index={14}>
                <div
                  style={{
                    textAlign: "center",
                    fontWeight: "bold",
                  }}
                >
                  {totals.closed_money}
                </div>
              </Table.Summary.Cell>

              {/* 15 结题核销金额 */}
              <Table.Summary.Cell index={15}>
                <div
                  style={{
                    textAlign: "center",
                    fontWeight: "bold",
                  }}
                >
                  {totals.written_closed_money}
                </div>
              </Table.Summary.Cell>

              {/* 16 开题应收金额 */}
              <Table.Summary.Cell index={16}>
                <div
                  style={{
                    textAlign: "center",
                    fontWeight: "bold",
                  }}
                >
                  {totals.rec_amt}
                </div>
              </Table.Summary.Cell>

              {/* 17 结题应收金额 */}
              <Table.Summary.Cell index={17}>
                <div
                  style={{
                    textAlign: "center",
                    fontWeight: "bold",
                  }}
                >
                  {totals.rec_closing_money}
                </div>
              </Table.Summary.Cell>

              {/* 18 应收账龄 */}
              <Table.Summary.Cell index={18} />
            </Table.Summary.Row>
          </Table.Summary>
        )}
      />
    </div>
  );
};

export default Index;

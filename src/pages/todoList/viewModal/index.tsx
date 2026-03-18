import React, { useEffect, useState } from "react";
import { BaseModal } from "@/uiComponents";
import { Spin } from "antd";
import ListCard from "./listCard";
import request, { apiMap } from "@/server";

interface IProps {
  id: string;
}

const detailMap = [
  {
    topic: "基本信息",
    fields: [
      {
        label: "异常类型",
        field: "exception_type",
      },
      {
        label: "任务单级别",
        field: "task_level",
      },
      {
        label: "项目状态",
        field: "proposal_status",
      },
      {
        label: "开题样本数量",
        field: "sample_num",
      },
    ],
  },
  {
    topic: "编号信息",
    fields: [
      {
        label: "合同编号",
        field: "contract_code",
      },
      {
        label: "子项目编号",
        field: "project_code",
      },
      {
        label: "入库单号",
        field: "storage_codes",
      },
      {
        label: "开题单号",
        field: "task_code",
      },
    ],
  },
  {
    topic: "项目信息",
    fields: [
      {
        label: "合同名称",
        field: "contract_name",
      },
      {
        label: "产品名称",
        field: "product_name",
      },
      {
        label: "客户名称",
        field: "customer_name",
      },
      {
        label: "销售姓名",
        field: "sale_name",
      },
    ],
  },
  {
    topic: "签署信息",
    fields: [
      {
        label: "合同签署方式",
        field: "sign_type",
      },
      {
        label: "返还状态",
        field: "return_status",
      },
    ],
  },
  {
    topic: "金额信息",
    fields: [
      {
        label: "合同金额",
        field: "total_amount",
      },
      {
        label: "回款金额",
        field: "total_collected_amount",
      },
      {
        label: "子项目金额",
        field: "project_price",
      },
      {
        label: "开题金额",
        field: "proposal_amount",
      },
      {
        label: "开题信用金额",
        field: "credit_amount",
      },
    ],
  },
];

const Index: React.FC<IProps> = ({ id }) => {
  const [open, setOpen] = useState<boolean>(false);
  const [detailData, setDetailData] = useState<ObjType>({});

  const openModal = (e: any) => {
    e.preventDefault();
    setOpen(true);
  };

  const getDetailData = async () => {
    try {
      const { data } = await request.get(apiMap.proposaltodoDetail + id);
      setDetailData(data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (open && id) {
      getDetailData();
    }
  }, [id, open]);

  return (
    <div style={{ display: "inline-block" }}>
      <a
        style={{ marginRight: "10px" }}
        onClick={openModal}
      >
        查看
      </a>
      <BaseModal
        width={1200}
        open={open}
        onCancel={() => setOpen(false)}
        footer={null}
        title={"项目详情"}
      >
        {detailMap.map((item: ObjType, index: number) => {
          return (
            <Spin
              key={index}
              spinning={Object.keys(detailData).length === 0}
              style={{ marginBottom: "20px" }}
            >
              <div style={{ marginBottom: "10px", fontWeight: "bold" }}>
                {item.topic}
              </div>
              <div style={{ display: "inline-flex" }}>
                {item.fields.map((value: ObjType, idx: number) => (
                  <ListCard
                    key={idx}
                    label={value.label}
                    value={
                      typeof detailData[value.field] !== "object"
                        ? detailData[value.field]
                        : detailData[value.field]?.label || "-"
                    }
                  />
                ))}
              </div>
            </Spin>
          );
        })}
      </BaseModal>
    </div>
  );
};

export default Index;

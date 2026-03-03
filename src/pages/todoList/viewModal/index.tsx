import React, { useState } from "react";
import { BaseModal } from "@/uiComponents";
import ListCard from "./listCard";

const baseInfoData = [
  {
    title: "异常类型",
    content: "开题金额不足",
  },
  {
    title: "任务单级别",
    content: "正常",
  },
  {
    title: "项目状态",
    content: "开题不通过",
  },
  {
    title: "开题样本数量",
    content: "1",
  },
];

const numInfoData = [
  {
    title: "合同编号",
    content: "PN20260211040",
  },
  {
    title: "子项目编号",
    content: "TPN20260211040-002",
  },
  {
    title: "入库单号",
    content: "SP2026021104",
  },
  {
    title: "开题单号",
    content: "MbPL260100347-01",
  },
];

const projectInfoData = [
  {
    title: "合同名称",
    content: "PN20260211040",
  },
  {
    title: "产品名称",
    content: "PN20260211040",
  },
  {
    title: "客户名称",
    content: "PN20260211040",
  },
  {
    title: "销售姓名",
    content: "PN20260211040",
  },
];

const Index: React.FC = () => {
  const [open, setOpen] = useState<boolean>(false);

  const openModal = (e: any) => {
    e.preventDefault();
    setOpen(true);
  };

  return (
    <div style={{ display: "inline-block" }}>
      <a
        style={{ marginRight: "10px" }}
        onClick={openModal}
      >
        查看
      </a>
      <BaseModal
        width={800}
        open={open}
        onCancel={() => setOpen(false)}
        title={"项目详情"}
      >
        <div style={{ marginBottom: "10px", fontWeight: "bold" }}>基本信息</div>
        <div style={{ display: "inline-flex" }}>
          {baseInfoData.map((item, index) => (
            <ListCard
              key={index}
              title={item.title}
              content={item.content}
            />
          ))}
        </div>
        <div style={{ marginBottom: "10px", fontWeight: "bold" }}>编号信息</div>
        <div style={{ display: "inline-flex" }}>
          {numInfoData.map((item, index) => (
            <ListCard
              key={index}
              title={item.title}
              content={item.content}
            />
          ))}
        </div>
        <div style={{ marginBottom: "10px", fontWeight: "bold" }}>项目信息</div>
        <div style={{ display: "inline-flex" }}>
          {projectInfoData.map((item, index) => (
            <ListCard
              key={index}
              title={item.title}
              content={item.content}
            />
          ))}
        </div>
      </BaseModal>
    </div>
  );
};

export default Index;

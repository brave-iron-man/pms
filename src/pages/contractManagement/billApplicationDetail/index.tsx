import React from "react";
import DetailHeader from "@/components/detailHeader";
import { BaseButton } from "@/uiComponents";
import SubTitle from "@/components/subTitle";

const Index = () => {
  return (
    <div className="detail-container">
      <DetailHeader text="对账单申请详情">
        <BaseButton
          type="cancel"
          iconType="symbol"
          icon="icon-primer"
          style={{ marginRight: "10px" }}
        >
          保存
        </BaseButton>
        <BaseButton
          type="cancel"
          iconType="symbol"
          icon="icon-primer"
        >
          提交
        </BaseButton>
      </DetailHeader>
      <SubTitle title={"基本信息"} />
    </div>
  );
};

export default Index;

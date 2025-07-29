import React from "react";
import SubTitle from "@/components/subTitle";
import CommonList from "./commonList";

interface IProps {
  creditType: 0 | 1 | 2;
}

const Index: React.FC<IProps> = (props) => {
  const { creditType } = props;
  return (
    <div className="detail-container">
      <SubTitle title={"所属部门"} />
      <CommonList
        creditType={creditType}
        deptLevel={0}
      />
      <SubTitle title={"所属大区"} />
      <CommonList
        creditType={creditType}
        deptLevel={1}
      />
      <SubTitle title={"所属区域"} />
      <CommonList
        creditType={creditType}
        deptLevel={2}
      />
      <SubTitle title={"所属销售"} />
      <CommonList
        creditType={creditType}
        deptLevel={3}
      />
    </div>
  );
};

export default Index;

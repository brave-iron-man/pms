import React from "react";
import SubTitle from "@/components/subTitle";
import DepartmentList from "./departmentList";
import RegionList from "./regionList";
import AreaList from "./areaList";
import SalesList from "./salesList";
const Index: React.FC = () => {
  return (
    <div className="detail-container">
      <SubTitle title={"所属部门"} />
      <DepartmentList />
      <SubTitle title={"所属大区"} />
      <RegionList />
      <SubTitle title={"所属区域"} />
      <AreaList />
      <SubTitle title={"所属销售"} />
      <SalesList />
    </div>
  );
};

export default Index;

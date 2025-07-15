import React from "react";
import DetailHeader from "@/components/detailHeader";
import SubTitle from "@/components/subTitle";
import DepartmentList from "./departmentList";
import RegionList from "./regionList";
import AreaList from "./areaList";
const Index: React.FC = () => {
  return (
    <div className="detail-container">
      <DetailHeader text={"开题信用金额申请详情"} />
      <SubTitle title={"所属部门"} />
      <DepartmentList />
      <SubTitle title={"所属大区"} />
      <RegionList />
      <SubTitle title={"所属区域"} />
      <AreaList />
    </div>
  );
};

export default Index;

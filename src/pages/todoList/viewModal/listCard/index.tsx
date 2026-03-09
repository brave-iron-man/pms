import React from "react";
import style from "./index.module.scss";

interface IProps {
  label: string;
  value: string;
}

const Index: React.FC<IProps> = (props) => {
  const { label, value } = props;

  return (
    <div className={style.listCard}>
      <div className={style.label}>{label}</div>
      <div className={style.value}>{value}</div>
    </div>
  );
};

export default Index;

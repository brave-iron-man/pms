import React from "react";
import style from "./index.module.scss";

interface PropsType {
  text: string;
  children?: React.ReactNode;
}

const Index: React.FC<PropsType> = (props) => {
  const { text, children } = props;

  return (
    <div className={style.header}>
      <span className={style.text}>{text}</span>
      <div>{children}</div>
    </div>
  );
};

export default Index;

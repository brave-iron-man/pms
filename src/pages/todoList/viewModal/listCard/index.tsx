import React from "react";
import style from "./index.module.scss";

interface IProps {
  title: string;
  content: string;
}

const Index: React.FC<IProps> = (props) => {
  const { title, content } = props;

  return (
    <div className={style.listCard}>
      <div className={style.title}>{title}</div>
      <div className={style.content}>{content}</div>
    </div>
  );
};

export default Index;

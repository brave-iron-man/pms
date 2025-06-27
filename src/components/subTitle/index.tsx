import React, { Component } from "react";
import { BaseIcon } from "@/uiComponents";
import styles from "./index.module.scss";

interface Props {
  className?: string;
  children?: React.ReactNode;
  title: string | React.ReactNode;
  containerStyle?: React.CSSProperties;
}

const Index = (props: Props) => {
  const { title, children, className = "", containerStyle } = props;
  return (
    <div
      style={containerStyle}
      className={`${styles.box} ${styles[className] || ""}`}
    >
      <div className={styles.block}>
        <BaseIcon
          type="symbol"
          icon="icon-order_form"
          iconClass={styles.icon}
        />
        <span className={styles.title}>{title}</span>
      </div>
      {children}
    </div>
  );
};

export default Index;

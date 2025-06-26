import React from "react";
import style from "./index.module.scss";

interface TabsLabelProps {
  labelText: string | number;
  labelValue?: number;
}

const TabsLabel: React.FC<TabsLabelProps> = (props) => {
  const { labelText, labelValue } = props;

  return (
    <div className={style.tabsLabel}>
      <span className={style.labelText}>{labelText}</span>
      {labelValue ? (
        <span className={style.labelValue}>
          ({labelValue > 99 ? "99+" : labelValue})
        </span>
      ) : null}
    </div>
  );
};

export default TabsLabel;

import React from "react";
import { Card, CardProps } from "antd";

const defaultStyle = {
  width: "100%",
  height: "calc(100vh - 96px)",
};

const Container: React.FC<CardProps> = (props) => {
  const { children, bordered = false, style = defaultStyle, ...rest } = props;

  return (
    <Card
      bordered={bordered}
      style={style}
      {...rest}
    >
      {children}
    </Card>
  );
};

export default Container;

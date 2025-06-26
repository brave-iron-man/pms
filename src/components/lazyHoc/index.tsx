import { Suspense } from "react";
import { Spin } from "antd";

const spinStyle: React.CSSProperties = {
  position: "absolute",
  left: "50%",
  top: "50%",
  transform: "translate(-50%,-50%)",
};

const Index = (Com: React.FC) => {
  return (props: any) => {
    return (
      <Suspense
        fallback={
          <Spin
            size="large"
            style={spinStyle}
          />
        }
      >
        <Com {...props} />
      </Suspense>
    );
  };
};

export default Index;

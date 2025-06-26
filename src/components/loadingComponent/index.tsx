import { Suspense } from "react";
import { Spin, SpinProps } from "antd";

interface LoadingComponentProps extends SpinProps {
  children: React.ReactNode;
}

const spinStyle: React.CSSProperties = {
  position: "absolute",
  left: "50%",
  top: "50%",
  transform: "translate(-50%,-50%)",
};

const LoadingComponent: React.FC<LoadingComponentProps> = (props) => {
  const { children, size = "large", ...rest } = props;
  return (
    <Suspense
      fallback={
        <Spin
          size={size}
          style={spinStyle}
          {...rest}
        />
      }
    >
      {children}
    </Suspense>
  );
};

export default LoadingComponent;

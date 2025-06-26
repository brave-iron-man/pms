import { Layout } from "antd";
import Header from "./header";

interface BaseLayoutProps {
  children?: React.ReactNode;
}

const { Content } = Layout;

const BaseLayout: React.FC<BaseLayoutProps> = ({ children }) => {
  return (
    <Layout>
      <Layout style={{ zIndex: 1 }}>
        <Header />
      </Layout>
      <Content>{children}</Content>
    </Layout>
  );
};

export default BaseLayout;

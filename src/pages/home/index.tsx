import { useEffect, useState } from "react";
import BaseLayout from "@/components/baseLayout";
import { tabsValue } from "@/pages/tabsConfig";
import { Dropdown, MenuProps, Tabs } from "antd";
import { observer, Observer } from "mobx-react-lite";
import { tabsStore } from "@/stores";
import { DoubleLeftOutlined } from "@ant-design/icons";
import style from "./index.module.scss";

type TargetKey = React.MouseEvent | React.KeyboardEvent | string;

const tabStyle: React.CSSProperties = {
  height: "calc(100vh - 60px)",
  backgroundColor: "#f0f2f5",
};

const items: MenuProps["items"] = [
  {
    key: "1",
    label: "总览",
  },
  {
    key: "2",
    label: "主控制台",
  },
  {
    key: "3",
    label: "关闭其他标签",
  },
  {
    key: "4",
    label: "关闭所有标签",
  },
];

const platformItems: MenuProps["items"] = [
  {
    key: "lims",
    label: "LIMS系统",
  },
];

const Home = () => {
  const { activeKey, setActiveKey, tabKeys, setTabKeys } = tabsStore;
  const [tabs, setTabs] = useState([tabsValue[0]]);

  const onClick: MenuProps["onClick"] = ({ key }) => {
    if (key === "2") {
      setActiveKey(tabsValue[0].key);
    }
    if (key === "3") {
      const newTabs = tabsValue.filter(
        (item, index) => index > 0 && item.key === activeKey,
      );
      setTabs([tabsValue[0], ...newTabs]);
      setTabKeys([tabsValue[0].key, newTabs[0].key]);
    }
    if (key === "4") {
      setTabs([tabsValue[0]]);
      setActiveKey(tabsValue[0].key);
      setTabKeys([tabsValue[0].key]);
    }
  };

  const platformChange: MenuProps["onClick"] = ({ key }) => {
    const urlParams = `?userStore=${window.sessionStorage.getItem("userStore")}`;
    const URL_MAP: ObjType = {
      lims:
        import.meta.env.MODE === "development"
          ? `http://localhost:5000/lims${urlParams}`
          : window.location.origin + `/lims${urlParams}`,
      // css:
      //     import.meta.env.MODE === "development"
      //         ? `http://localhost:8090/css/login`
      //         : `https://css.personalbio.cn/`,
    };
    window.open(URL_MAP[key]);
  };
  const onChange = (newActiveKey: string) => {
    setActiveKey(newActiveKey);
  };

  const remove = (targetKey: TargetKey) => {
    let newActiveKey = activeKey;
    let lastIndex = -1;
    tabs.forEach((item, i) => {
      if (item.key === targetKey) {
        lastIndex = i - 1;
      }
    });
    const newPanes = tabs.filter((item) => item.key !== targetKey);
    if (newPanes.length && newActiveKey === targetKey) {
      if (lastIndex >= 0) {
        newActiveKey = newPanes[lastIndex].key;
      } else {
        newActiveKey = newPanes[0].key;
      }
    }
    setTabs(newPanes);
    setTabKeys(newPanes.map((item) => item.key));
    setActiveKey(newActiveKey);
  };

  const onEdit = (targetKey: TargetKey, action: "add" | "remove") => {
    if (action === "remove") {
      remove(targetKey);
    }
  };

  useEffect(() => {
    const newTabsValue = tabsValue.filter((item) => tabKeys.includes(item.key));
    setTabs(newTabsValue);
  }, [tabKeys]);

  return (
    <BaseLayout>
      <div className={style.home}>
        <Tabs
          hideAdd
          style={tabStyle}
          type={"editable-card"}
          activeKey={activeKey}
          items={tabs.map((tab) => ({
            ...tab,
            children: (
              <Observer>
                {() => <div key={tab.key}>{tab.children}</div>}
              </Observer>
            ),
          }))}
          onEdit={onEdit}
          tabBarExtraContent={{
            left: (
              <Dropdown
                menu={{ items: platformItems, onClick: platformChange }}
              >
                <span style={{ padding: "8px 16px", cursor: "pointer" }}>
                  总览
                </span>
              </Dropdown>
            ),
          }}
          onChange={onChange}
        />
        <Dropdown menu={{ items, onClick }}>
          <div className={style.fixedTab}>
            <DoubleLeftOutlined className={style.dropIcon} />
          </div>
        </Dropdown>
      </div>
    </BaseLayout>
  );
};

export default observer(Home);

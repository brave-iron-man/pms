export const componentTabs: ObjType = {
  mainConsole: "主控制台",
  pageTwo: "pageTwo",
  pageThree: "pageThree",
};

export const componentSet: ObjType = import.meta.glob([
  "@/pages/contractManagement/*/index.tsx",
  "@/pages/bussinessLedger/*/index.tsx",
  "@/pages/home/*/index.tsx",
]);

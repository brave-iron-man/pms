import { observer } from "mobx-react-lite";
import ContractDetail from "@/pages/contractManagement/contractDetail";

const Index = () => {
  return <ContractDetail type={"contractReturn"} />;
};
export default observer(Index);

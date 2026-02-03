import { makeAutoObservable } from "mobx";
import { makePersistable } from "mobx-persist-store";

interface AnalyzeManageProps {
  disabled?: boolean;
  proposal_id?: string;
  analyzeTodoType?: number;
  web_operate_type?: number;
  list?: () => void;
}

export enum GroupTableType {
  transcriptome = "transcriptome",
  microbiome = "microbiome",
  metagenomeMetatranscriptome = "metagenomeMetatranscriptome",
  macroVirus = "macroVirus",
  singleCell = "singleCell",
  epigenetic = "epigenetic",
  BSA = "BSA",
  associationAnalysis = "associationAnalysis",
  animalPlantGroupEvolution = "animalPlantGroupEvolution",
  animalPlantAmplicon = "animalPlantAmplicon",
  animalPlantGeneMap = "animalPlantGeneMap",
  metabolism = "metabolism",
  protein = "protein",
}

interface GroupTableData {
  id: string;
  tab: 1 | 2;
  type: number;
  refreshList?: (params: ObjType) => void;
}

type AnalyzeManageStore = {
  [key in GroupTableType]: GroupTableData;
};
class AnalyzeManage {
  analyzeTodoList: AnalyzeManageProps = {
    disabled: false,
  };

  groupTableDetail: AnalyzeManageStore = {
    transcriptome: {
      id: "",
      tab: 1,
      type: 0,
    },
    microbiome: {
      id: "",
      tab: 1,
      type: 0,
    },
    metagenomeMetatranscriptome: {
      id: "",
      tab: 1,
      type: 0,
    },
    macroVirus: {
      id: "",
      tab: 1,
      type: 0,
    },
    singleCell: {
      id: "",
      tab: 1,
      type: 0,
    },
    epigenetic: {
      id: "",
      tab: 1,
      type: 0,
    },
    BSA: {
      id: "",
      tab: 1,
      type: 0,
    },
    associationAnalysis: {
      id: "",
      tab: 1,
      type: 0,
    },
    animalPlantGroupEvolution: {
      id: "",
      tab: 1,
      type: 0,
    },
    animalPlantAmplicon: {
      id: "",
      tab: 1,
      type: 0,
    },
    animalPlantGeneMap: {
      id: "",
      tab: 1,
      type: 0,
    },
    metabolism: {
      id: "",
      tab: 1,
      type: 0,
    },
    protein: {
      id: "",
      tab: 1,
      type: 0,
    },
  };

  constructor() {
    makeAutoObservable(this);
    makePersistable(this, {
      name: "analyzeManageStore",
      properties: ["analyzeTodoList", "groupTableDetail"],
      storage: window.sessionStorage,
      stringify: true,
    });
  }

  setAnalyzeTodoList = (data: AnalyzeManageProps) => {
    this.analyzeTodoList = data;
  };

  setGroupTableDetail = (key: GroupTableType, data: GroupTableData) => {
    this.groupTableDetail = {
      ...this.groupTableDetail,
      [key]: data,
    };
  };
}

const analyzeManageStore = new AnalyzeManage();

export default analyzeManageStore;

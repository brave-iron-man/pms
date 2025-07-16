import { makeAutoObservable, observable } from "mobx";
import { makePersistable } from "mobx-persist-store";

interface AddValueDataActivity {
  id: string;
  title: string
  isAdvance?: boolean
}
class AddValueManageStore {
  addValueDataActivity: AddValueDataActivity = {
    id: '',
    title: '',
    isAdvance: true
  };

  addValueDataPreview: AddValueDataActivity = {
    id: '',
    title: '',
    isAdvance: false
  };

  addValueDataInvocation: AddValueDataActivity = {
    id: '',
    title: '',
    isAdvance: true
  };

  addValueDataDisabled: AddValueDataActivity = {
    id: '',
    title: '',
    isAdvance: false
  };

  addValueApply: AddValueDataActivity = {
    id: '',
    title: '',
    isAdvance: false
  };

  addValueReview: AddValueDataActivity = {
    id: '',
    title: '',
    isAdvance: false
  };

  addValueChangeApply: AddValueDataActivity = {
    id: '',
    title: '',
    isAdvance: false
  };

  addValueChangeReview: AddValueDataActivity = {
    id: '',
    title: '',
    isAdvance: false
  };

  constructor() {
    makeAutoObservable(this);
    makePersistable(this, {
      name: "addValueManageStore",
      properties: [
        "addValueDataActivity",
        "addValueDataPreview",
        "addValueDataInvocation",
        "addValueDataDisabled"
      ],
      storage: window.sessionStorage,
      stringify: true,
    });
  }

  setAddValueDataActivity = (data: AddValueDataActivity) => {
    this.addValueDataActivity = data;
  };

  setAddValueDataPreview = (data: AddValueDataActivity) => {
    this.addValueDataPreview = data;
  };

  setAddValueDataInvocation = (data: AddValueDataActivity) => {
    this.addValueDataInvocation = data;
  };

  setAddValueDataDisabled = (data: AddValueDataActivity) => {
    this.addValueDataDisabled = data;
  };

  setAddValueApply = (data: AddValueDataActivity) => {
    this.addValueApply = data;
  };

  setAddValueReview = (data: AddValueDataActivity) => {
    this.addValueReview = data;
  };

  setAddValueChangeApply = (data: AddValueDataActivity) => {
    this.addValueChangeApply = data;
  };

  setAddValueChangeReview = (data: AddValueDataActivity) => {
    this.addValueChangeReview = data;
  };
}

const addValueManageStore = new AddValueManageStore();

export default addValueManageStore;

import React, { useState, useEffect } from 'react';
import DetailHeader from '@/components/detailHeader';
import SubTitle from '@/components/subTitle';
import InvoiceVerification from './invoiceVerification';
import ContractList from './contractList';
import InvoiceList from './invoiceList';
import ItemList from './itemList';
import ContractDataButton from '../contractData/buttons';
import ContractReturnButton from '../contractReturn/components/button';
import WorkflowPreview from '@/components/workflowPreview';
import request, { apiMap } from '@/server';
import { observer } from 'mobx-react-lite';
import { contractManageStore } from '@/stores';

export interface ListDataType {
    projects: ObjType[];
    invoices: ObjType[];
    writeOffs: ObjType[];
    proposalTasks: ObjType[];
    transferOrders: ObjType[];
}

interface Props {
    type?: string;
}

const Index = ({ type }: Props) => {
    const { contractDetail, contractReturnDetail } = contractManageStore;
    const [resultList, setResultList] = useState<ListDataType>({
        projects: [],
        invoices: [],
        writeOffs: [],
        proposalTasks: [],
        transferOrders: [],
    });

    const getContractDetail = async () => {
        try {
            const { status, data } = await request.get(
                apiMap.contractDeatil +
                    (type === 'contractReturn' ? contractReturnDetail.contract_code : contractDetail.contract_code)
            );
            if (status.value === 200) {
                setResultList(data);
            }
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getContractDetail();
    }, []);

    return (
        <div className="detail-container">
            <WorkflowPreview />
            <DetailHeader
                text={
                    ((type === 'contractReturn' ? contractReturnDetail.title : contractDetail.title) as any) ||
                    '合同详情'
                }
            >
                {type === 'contractReturn' ? (
                    <ContractReturnButton
                        activeKey={contractReturnDetail.activeKey!}
                        selectedRowKeys={[contractReturnDetail.id]}
                        selectedRows={contractReturnDetail?.selectedRows || []}
                        list={contractReturnDetail.list!}
                    />
                ) : (
                    <ContractDataButton
                        selectedRowKeys={[contractDetail.id]}
                        selectedRows={contractDetail?.selectedRows || []}
                        list={contractDetail.list!}
                    />
                )}
            </DetailHeader>

            <SubTitle title={'子项目列表'} />
            <ItemList resultList={resultList} setResultList={setResultList} />

            <SubTitle title={'发票列表'} />
            <InvoiceList resultList={resultList} setResultList={setResultList} />

            <SubTitle title={'合同开题列表'} />
            <ContractList resultList={resultList} setResultList={setResultList} />

            <SubTitle title={'发票核销列表'} />
            <InvoiceVerification resultList={resultList} setResultList={setResultList} />

            <SubTitle title={'转款列表'} />
            <InvoiceVerification resultList={resultList} setResultList={setResultList} />
        </div>
    );
};

export default observer(Index);

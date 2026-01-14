import React, { useState, useEffect } from 'react';
import DetailHeader from '@/components/detailHeader';
import SubTitle from '@/components/subTitle';
import InvoiceVerification from './invoiceVerification';
import ContractList from './contractList';
import InvoiceList from './invoiceList';
import ItemList from './itemList';
import TransferList from './transferList';
import WorkflowPreview from '@/components/workflowPreview';
import WorkflowButton from '@/components/workflowButton';
import request, { apiMap } from '@/server';
import { observer } from 'mobx-react-lite';

export interface ListDataType {
    projects: ObjType[];
    invoices: ObjType[];
    writeOffs: ObjType[];
    proposalTasks: ObjType[];
    transferOrders: ObjType[];
}

interface Props {
    page: string;
    ids?: string[];
    title?: string;
    contract_code: string;
    isShowButton?: boolean;
    code?: string;
    workflow_node?: number;
    list?: () => void;
    removeChange?: () => void;
}

const Index = (props: Props) => {
    const {
        page,
        ids = [],
        title = '合同详情',
        contract_code,
        isShowButton,
        code,
        workflow_node,
        list,
        removeChange,
    } = props;
    const [resultList, setResultList] = useState<ListDataType>({
        projects: [],
        invoices: [],
        writeOffs: [],
        proposalTasks: [],
        transferOrders: [],
    });

    const getContractDetail = async () => {
        try {
            const { status, data } = await request.get(apiMap.contractDeatil + contract_code);
            if (status.value === 200) {
                setResultList(data);
            }
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getContractDetail();
    }, [props]);

    return (
        <div className="detail-container">
            <WorkflowPreview business_id={ids?.[0]} workflow_id={workflow_node!} />
            <DetailHeader text={title}>
                <WorkflowButton
                    ids={ids}
                    code={code}
                    workflow_id={workflow_node!}
                    isShowButton={isShowButton}
                    removeChnage={removeChange}
                    list={list}
                />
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
            <TransferList resultList={resultList} setResultList={setResultList} />
        </div>
    );
};

export default observer(Index);

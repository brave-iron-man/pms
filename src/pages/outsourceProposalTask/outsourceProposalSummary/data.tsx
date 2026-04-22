import { tabsStore, outsourceManageStore } from '@/stores';
import { columns as baseColumns } from '../../proposalTask/proposalSummary/data';

const { addTabKeys } = tabsStore;
const { setOutsourceProposalSummary } = outsourceManageStore;

export const columns = [
    {
        title: '开题单号',
        dataIndex: 'task_code',
        width: 180,
        props: {
            tableName: 'o_proposaltask',
            batchSearch: true,
        },
        render: (text: string, record: ObjType) => {
            return (
                <a
                    onClick={(e) => {
                        e.preventDefault();
                        setOutsourceProposalSummary({
                            disabled: true,
                            proposal_id: record.id,
                            outsourceType: 3,
                        });
                        addTabKeys('outsourceProposalSummaryDetail');
                    }}
                >
                    {text}
                </a>
            );
        },
    },
    ...baseColumns.slice(1, 2),
    {
        title: '委外金额',
        dataIndex: 'outsource_amount',
        width: 180,
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
    },
    {
        title: '委外单号',
        dataIndex: 'outsource_code',
        width: 180,
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
    },
    {
        title: '委外单位',
        dataIndex: 'outsource_unit',
        props: {
            tableName: 'm_outsource',
            singleSearch: true,
        },
        width: 260,
    },
    ...baseColumns.slice(2),

];

import React, { useEffect, useCallback, useState } from 'react';
import SubTitle from '@/components/subTitle';
import CommonList from './commonList';
import { useLoading } from '@/hooks';
import request, { apiMap } from '@/server';

interface IProps {
    creditType: 0 | 1 | 2;
}

const Index: React.FC<IProps> = (props) => {
    const { creditType } = props;
    const [loading, withLoading] = useLoading();
    const [departData, setDepartData] = useState<ObjType[]>([]);
    const [regionData, setRegionData] = useState<ObjType[]>([]);
    const [areaData, setAreaData] = useState<ObjType[]>([]);
    const [salesData, setSalesData] = useState<ObjType[]>([]);

    const getDepartmentList = useCallback(async () => {
        try {
            const res = await request.post(apiMap.getCreditLedger, {
                credit_type: creditType,
            });
            const { status, data } = res;
            const departArr: ObjType[] = [];
            const regionArr: ObjType[] = [];
            const areaArr: ObjType[] = [];
            const salesArr: ObjType[] = [];
            if (status.value === 200) {
                data.creditLedger.forEach((item: ObjType) => {
                    if (item.dept_level === 0) {
                        departArr.push(item);
                    } else if (item.dept_level === 1) {
                        regionArr.push(item);
                    } else if (item.dept_level === 2) {
                        areaArr.push(item);
                    } else if (item.dept_level === 3) {
                        salesArr.push(item);
                    }
                });
            }
            setDepartData(departArr);
            setRegionData(regionArr);
            setAreaData(areaArr);
            setSalesData(salesArr);
        } catch (err) {
            console.log(err);
        }
    }, [creditType]);

    useEffect(() => {
        withLoading(getDepartmentList());
    }, [creditType]);

    return (
        <div className="detail-container">
            <SubTitle title={'所属部门'} />
            <CommonList deptLevel={0} loading={loading} dataSource={departData} />
            <SubTitle title={'所属大区'} />
            <CommonList deptLevel={1} loading={loading} dataSource={regionData} />
            <SubTitle title={'所属区域'} />
            <CommonList deptLevel={2} loading={loading} dataSource={areaData} />
            <SubTitle title={'所属销售'} />
            <CommonList deptLevel={3} loading={loading} dataSource={salesData} />
        </div>
    );
};

export default Index;

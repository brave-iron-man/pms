import { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import dayjs from 'dayjs';
import themeColor from '@/theme';
import ErrorBoundary from './components/errorBoundary';
import { LoadingComponent } from './components';
import 'dayjs/locale/zh-cn';
import RouterComponent from './routers';
import { getItem } from '@/utils/tools';

dayjs.locale('zh-cn');
const App: React.FC = () => {
    return (
        <ConfigProvider locale={zhCN} theme={themeColor}>
            <ErrorBoundary>
                <LoadingComponent>
                    <BrowserRouter>
                        <RouterComponent />
                    </BrowserRouter>
                </LoadingComponent>
            </ErrorBoundary>
        </ConfigProvider>
    );
};

export default App;

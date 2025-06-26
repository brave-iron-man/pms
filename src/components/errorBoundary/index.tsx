import React, { Component, ErrorInfo, ReactNode } from "react";

// 定义类型接口
interface Props {
    children: ReactNode; // 明确子元素类型
    fallback?: ReactNode; // 可选自定义错误UI
}

interface State {
    hasError: boolean;
    error?: Error; // 存储具体错误信息
    errorInfo?: ErrorInfo; // 存储错误堆栈信息
}

class ErrorBoundary extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = {
            hasError: false,
            error: undefined,
            errorInfo: undefined,
        };
    }

    static getDerivedStateFromError(error: Error): Partial<State> {
        return {
            hasError: true,
            error,
        };
    }

    componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
        this.setState({ errorInfo });
        // 可在此处添加错误上报逻辑
        console.error("Error Boundary:", error, errorInfo.componentStack);
    }

    render(): ReactNode {
        if (this.state.hasError) {
            return (
                this.props.fallback || (
                    <div className="error-boundary">
                        <h1>Something went wrong.</h1>
                        {this.state.error && (
                            <details style={{ whiteSpace: "pre-wrap" }}>
                                {this.state.error.toString()}
                                <br />
                                {this.state.errorInfo?.componentStack}
                            </details>
                        )}
                    </div>
                )
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;

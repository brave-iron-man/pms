import { useEffect, useRef } from "react";
/**
 * 事件监听与销毁
 * @param eventName 事件名
 * @param callback 回调函数
 * @param dom 传入dom
 */

function useEventListener(eventName: string, callback: (e?: Event) => void, dom?: HTMLElement) {
    // 使用ref来存储回调函数，防止引用被修改
    const handle = useRef<any>();

    useEffect(() => {
        handle.current = callback;
    }, [callback]);

    useEffect(() => {
        const element = dom || window;
        // 判断是否支持该事件
        const isSupport = element && element.addEventListener;
        if (!isSupport) return;

        const eventHandle = (event?: Event) => handle.current(event);
        element.addEventListener(eventName, eventHandle);

        return () => {
            element.removeEventListener(eventName, eventHandle);
        };
    }, [eventName, dom]);
}

export default useEventListener;

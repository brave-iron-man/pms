import { useRef } from "react";

type IFnType = (...rest: any[]) => any;

/**
 * @desc debounce 防抖函数
 * @param {function} fn
 * @param {number} delay
 */

function useDebounce(fn: IFnType, delay: number = 1000) {
    const timerRef = useRef(0);
    return (...rest: unknown[]) => {
        if (timerRef.current) {
            window.clearTimeout(timerRef.current);
        }

        timerRef.current = window.setTimeout(() => {
            fn.call(this, ...rest);
            window.clearTimeout(timerRef.current);
        }, delay);
    };
}

export default useDebounce;

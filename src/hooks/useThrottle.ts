import { useRef } from "react";

type IFnType = (...rest: any[]) => any;

/**
 * @desc throttle节流函数
 * @param {function} fn
 * @param {number} delay
 * @returns
 */

const useThrottle = (fn: IFnType, delay: number = 1000) => {
    const timerRef = useRef<number>(0);

    return (...rest: unknown[]) => {
        if (timerRef.current) {
            return;
        }
        timerRef.current = window.setTimeout(() => {
            fn.call(this, ...rest);
            timerRef.current = 0;
            window.clearTimeout(timerRef.current);
        }, delay);
    };
};

export default useThrottle;

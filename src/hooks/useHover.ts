import React, { useState, MutableRefObject, useRef } from "react";
import useEventListener from "./useEventListener";

const useHover = <T extends HTMLElement>(): [MutableRefObject<T>, boolean] => {
    const [active, setActive] = useState(false);
    const refDom = useRef<any>(null);

    useEventListener("mouseover", () => setActive(true), refDom?.current);

    useEventListener("mouseleave", () => setActive(false), refDom?.current);

    return [refDom, active];
};

export default useHover;

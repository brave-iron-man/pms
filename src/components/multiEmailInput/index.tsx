import React, { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Input } from "antd";
import { CloseOutlined } from "@ant-design/icons";
import styles from "./index.module.scss";

const emailRe = /^([A-Za-z0-9_\-\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/;

interface Props {
    boxStyle?: any;
    labelStyle?: any;
    label?: string;
    isStar?: boolean;
    emailValue?: string | string[];
    format?: string; // 返回数据格式 string-字符串，array-数组
    onChange?: (params: string[] | string) => void;
}

const Index = ({ boxStyle, labelStyle, label, isStar = true, emailValue = "", format = "string", onChange }: Props) => {
    const emailBoxRef = useRef<any>(null);
    const emailTxtRef = useRef<any>(null);
    const pasteStatus = useRef(false);
    const spaceEnter = useRef(false);
    const inputTimer = useRef<number>(0);
    const scrollTimer = useRef<number>(0);
    const htmlForRandom = useRef<number>(Math.random());
    const [inputValue, setInputValue] = useState<string>();
    const [inputWidth, setInputWidth] = useState<number>(20);
    const [inputColor, setInputColor] = useState<string>("");
    const [tooltipStatus, setTooltipStatus] = useState<boolean>(true);
    const [inputValueList, setInputValueList] = useState<string[]>([]);

    useEffect(() => {
        setTooltipStatus(emailValue ? false : true);
        setInputValueList(emailValue ? (typeof emailValue === "string" ? emailValue.split(";") : emailValue) : []);
    }, [emailValue]);

    useEffect(() => {
        return () => {
            window.clearTimeout(inputTimer.current);
            window.clearTimeout(scrollTimer.current);
        };
    }, []);

    const pasteResult = (value: string) => {
        flushSync(() => {
            setInputValue("");
        });
        let index = 0;
        let tmpInputColor = inputColor;
        let tmpInputValuie = inputValue;
        const tmpInputValueList = [...inputValueList];
        const arr = value.replace(/\s+/g, " ").split(" ");
        for (let i = 0; i < arr.length; i++) {
            index = i;
            if (emailRe.test(arr[i]) && arr.length) {
                tmpInputValueList.push(arr[i]);
            } else {
                tmpInputColor = "#f00";
                tmpInputValuie = arr.splice(index).join(";");
                break;
            }
        }
        setInputColor(tmpInputColor);
        setInputValue(tmpInputValuie);
        setInputValueList(tmpInputValueList);
        onChange?.(format === "string" ? tmpInputValueList.join(";") : tmpInputValueList);
    };

    const inputWidthChange = (value: string) => {
        inputTimer.current = window.setTimeout(() => {
            window.clearTimeout(inputTimer.current);
            let inputWidth = 0;
            if (value) {
                const clientWidth: number = emailTxtRef.current.clientWidth || 0;
                if (clientWidth < 346 - 20) {
                    inputWidth = clientWidth + 20;
                } else if (clientWidth > 346 - 20) {
                    inputWidth = clientWidth + 15;
                }
            } else {
                inputWidth = 20;
            }

            flushSync(() => {
                setInputWidth(inputWidth);
            });
            if (inputWidth > 346 - 20) {
                scrollTimer.current = window.setTimeout(() => {
                    window.clearTimeout(scrollTimer.current);
                    emailBoxRef.current.scrollLeft = inputWidth + 50;
                }, 200);
            }
        });
    };

    const inputChange = (e: any) => {
        const value: string = pasteStatus.current ? e.target.value : e.target.value.replace(/\s/g, "");
        !spaceEnter.current && setInputColor("#555");
        flushSync(() => {
            setInputValue(value);
            setTooltipStatus(!value && !inputValueList.length);
        });
        pasteStatus.current && pasteResult(value);
        pasteStatus.current = false;
        inputWidthChange(value);
    };

    const inputResult = (value: string) => {
        if (!value) return;
        if (value && !emailRe.test(value)) {
            setInputColor("#f00");
        } else {
            const tmpInputValueList = [...inputValueList];
            tmpInputValueList.push(value);
            flushSync(() => {
                setInputValue("");
                setInputWidth(20);
                setInputValueList(tmpInputValueList);
            });
            emailBoxRef.current.scrollLeft = 0;
            scrollTimer.current = window.setTimeout(() => {
                emailBoxRef.current.scrollTop = emailBoxRef.current.scrollHeight + 200;
                clearTimeout(scrollTimer.current);
            }, 200);
            onChange?.(format === "string" ? tmpInputValueList.join(";") : tmpInputValueList);
        }
    };

    const keydownChange = (e: any) => {
        if (e.keyCode === 32 || e.keyCode === 13) {
            spaceEnter.current = true;
            inputResult(e.target.value);
        } else {
            spaceEnter.current = false;
        }
    };

    const pasteChange = (e: any, type: string) => {
        if (type === "paste") {
            setInputValue("");
            pasteStatus.current = true;
        } else if (type === "blur") {
            inputResult(e.target.value);
        } else {
            setInputColor("#555");
        }
    };

    const delEmail = (index: number) => {
        const tmpInputValueList = [...inputValueList];
        tmpInputValueList.splice(index, 1);
        onChange?.(format === "string" ? tmpInputValueList.join(";") : tmpInputValueList);
        setInputValueList(tmpInputValueList);
        !tmpInputValueList.length && !inputValue && setTooltipStatus(true);
    };

    return (
        <div className={styles.container} style={boxStyle}>
            <span className={styles.label} style={labelStyle}>
                <span className={styles.labelTxt}>{label}</span>
                {isStar && <span className={styles.star}>*</span>}
            </span>
            <label htmlFor={`box-content-input-${htmlForRandom.current}`} className={styles.emailLabel}>
                <div ref={emailBoxRef} className={styles.emailBox}>
                    <span ref={emailTxtRef} className={styles.emailTxt}>
                        {inputValue}
                    </span>
                    <span className={`${styles.emailPlaceholder} ${tooltipStatus ? "" : styles.hide}`}>
                        可输入多个邮箱, 用空格或回车分隔
                    </span>
                    {inputValueList.map((item, index) => (
                        <div className={styles.emailList} key={index}>
                            {item}
                            <span className={styles.emailDelete} onClick={() => delEmail(index)}>
                                <CloseOutlined />
                            </span>
                        </div>
                    ))}

                    <Input
                        value={inputValue}
                        id={`box-content-input-${htmlForRandom.current}`}
                        className={styles.emailInput}
                        style={{
                            width: inputWidth,
                            color: inputColor,
                        }}
                        onChange={inputChange}
                        onKeyDown={keydownChange}
                        onBlur={(e) => pasteChange(e, "blur")}
                        onFocus={(e) => pasteChange(e, "focus")}
                        onPaste={(e) => pasteChange(e, "paste")}
                    />
                </div>
            </label>
        </div>
    );
};

export default Index;

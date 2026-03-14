export const padding = {
    paddingTop: 8,
    paddingBottom: 8,
};

export type TitleProps = {
    title: string;
};

export type BorderProps = {
    children?: React.ReactNode;
};

type FooterField = {
    label: string;
    text: string;
};

export type FooterProps = {
    list: FooterField[];
};

export interface Props {
    orderId: string;
    open: boolean;
    setOpen: (open: boolean) => void;
}

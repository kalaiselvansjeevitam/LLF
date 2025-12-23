import React, { type ReactNode } from "react";

type JustifyContent =
  | "justify-start"
  | "justify-center"
  | "justify-end"
  | "justify-between"
  | "justify-around"
  | "justify-evenly";

type AlignItems =
  | "items-start"
  | "items-center"
  | "items-end"
  | "items-baseline"
  | "items-stretch";

type FlexDirection =
  | "flex-row"
  | "flex-row-reverse"
  | "flex-col"
  | "flex-col-reverse";

type FlexWrap = "flex-nowrap" | "flex-wrap" | "flex-wrap-reverse";

type Gap =
  | "gap-0"
  | "gap-1"
  | "gap-2"
  | "gap-3"
  | "gap-4"
  | "gap-5"
  | "gap-6"
  | "gap-8"
  | "gap-10";

interface FlexWrapperProps {
  children: ReactNode;
  justify?: JustifyContent;
  align?: AlignItems;
  direction?: FlexDirection;
  wrap?: FlexWrap;
  gap?: Gap | string;
  className?: string;
  draggable?: boolean;
  onDragStart?: (e: React.DragEvent<HTMLDivElement>) => void;
  onDragOver?: (e: React.DragEvent<HTMLDivElement>) => void;
  onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
  onDrop?: (e: React.DragEvent<HTMLDivElement>) => void;
}

const FlexWrapper: React.FC<FlexWrapperProps> = ({
  children,
  justify = "justify-start",
  align = "items-start",
  direction = "flex-row",
  wrap = "flex-nowrap",
  gap = "gap-0",
  className = "",
  onClick,
  draggable,
  onDragStart,
  onDragOver,
  onDrop,
  ...rest
}) => {
  return (
    <div
      className={`flex ${justify} ${align} ${direction} ${wrap} ${gap} ${className}`}
      onClick={onClick}
      {...rest}
      draggable={draggable}
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDrop={onDrop}
    >
      {children}
    </div>
  );
};

export default FlexWrapper;

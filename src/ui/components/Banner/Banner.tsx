"use client";
/*
 * Documentation:
 * Banner — https://app.subframe.com/a416bf4c2a8d/library?component=Banner_a5b36070-bdee-4fda-b66e-778eb7ab12a1
 */

import React from "react";
import * as SubframeCore from "@subframe/core";
import TruckSm from "../../icons/TruckSm";
import * as SubframeUtils from "../../utils";

export interface ItemProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode;
  text?: React.ReactNode;
  className?: string;
}

const Item = React.forwardRef<HTMLDivElement, ItemProps>(function Item(
  { icon = <TruckSm />, text, className, ...otherProps }: ItemProps,
  ref
) {
  return (
    <div
      className={SubframeUtils.twClassNames(
        "flex items-center gap-2 shrink-0",
        className
      )}
      ref={ref}
      {...otherProps}
    >
      {icon ? (
        <SubframeCore.IconWrapper className="text-misc-12-100 font-misc-12-100 text-banner-content">
          {icon}
        </SubframeCore.IconWrapper>
      ) : null}
      {text ? (
        <span className="whitespace-nowrap text-misc-12-100 font-misc-12-100 text-banner-content">
          {text}
        </span>
      ) : null}
    </div>
  );
});

export interface BannerRootProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  className?: string;
}

const BannerRoot = React.forwardRef<HTMLDivElement, BannerRootProps>(
  function BannerRoot(
    { children, className, ...otherProps }: BannerRootProps,
    ref
  ) {
    return (
      <div
        className={SubframeUtils.twClassNames(
          "flex w-full items-center justify-center overflow-hidden rounded-b-border-radius-xs bg-banner-fill px-6 py-2 mobile-lg:justify-start mobile-lg:px-0 tablet-sm:px-5",
          className
        )}
        ref={ref}
        {...otherProps}
      >
        {children ? (
          <div className="flex items-center justify-center gap-6 shrink-0 mobile-lg:justify-start">
            {children}
          </div>
        ) : null}
      </div>
    );
  }
);

export const Banner = Object.assign(BannerRoot, {
  Item,
});

"use client";
/*
 * Documentation:
 * Topbar — https://app.subframe.com/a416bf4c2a8d/library?component=Topbar_95642497-2358-4877-85ff-e96ffee7b595
 */

import React from "react";
import * as SubframeCore from "@subframe/core";
import MenuMd from "../../icons/MenuMd";
import SearchMd from "../../icons/SearchMd";
import * as SubframeUtils from "../../utils";

export interface NavItemProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode;
  text?: React.ReactNode;
  showIcon?: boolean;
  variant?: "nav" | "action";
  className?: string;
}

const NavItem = React.forwardRef<HTMLDivElement, NavItemProps>(function NavItem(
  {
    icon = <MenuMd />,
    text,
    showIcon = false,
    variant = "nav",
    className,
    ...otherProps
  }: NavItemProps,
  ref
) {
  return (
    <div
      className={SubframeUtils.twClassNames(
        "group/3c8aeb6f flex h-10 cursor-pointer items-center justify-center gap-2 rounded-[9999px] px-4 group/navitem shrink-0 duration-move ease-move hover:bg-header-item-fill-hover focus-within:outline-1 focus-within:outline-focus focus-within:outline-offset-2",
        { "tablet-sm:px-2": variant === "action" },
        className
      )}
      ref={ref}
      {...otherProps}
    >
      {icon ? (
        <SubframeCore.IconWrapper
          className={SubframeUtils.twClassNames(
            "hidden font-['Saans'] text-[16px] font-[400] leading-[24px] text-header-content",
            { "inline-flex": showIcon }
          )}
        >
          {icon}
        </SubframeCore.IconWrapper>
      ) : null}
      {text ? (
        <span
          className={SubframeUtils.twClassNames(
            "whitespace-nowrap text-misc-14-100 font-misc-14-100 text-header-content",
            {
              "text-misc-14-100-regular font-misc-14-100-regular tablet-sm:hidden":
                variant === "action",
            }
          )}
        >
          {text}
        </span>
      ) : null}
    </div>
  );
});

export interface TopbarRootProps extends React.HTMLAttributes<HTMLDivElement> {
  nav?: React.ReactNode;
  logo?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
}

const TopbarRoot = React.forwardRef<HTMLDivElement, TopbarRootProps>(
  function TopbarRoot(
    { nav, logo, actions, className, ...otherProps }: TopbarRootProps,
    ref
  ) {
    return (
      <div
        className={SubframeUtils.twClassNames(
          "flex h-14 w-full items-center gap-4 rounded-b-border-radius-sm bg-header-fill px-2 mobile-lg:gap-2",
          className
        )}
        ref={ref}
        {...otherProps}
      >
        <div className="flex grow shrink-0 basis-0 items-center gap-1">
          <NavItem
            className="hidden tablet-sm:flex"
            icon={<MenuMd />}
            text="Meny"
            showIcon={true}
            variant="action"
          />
          <NavItem
            className="hidden tablet-sm:flex"
            icon={<SearchMd />}
            text="Search"
            showIcon={true}
            variant="action"
          />
          {nav ? (
            <div className="flex items-center gap-1 tablet-sm:hidden">
              {nav}
            </div>
          ) : null}
        </div>
        {logo ? (
          <div className="flex items-center justify-center shrink-0">
            {logo}
          </div>
        ) : null}
        <div className="flex grow shrink-0 basis-0 items-center justify-end tablet-sm:items-start">
          {actions ? (
            <div className="flex items-center justify-end gap-1 tablet-sm:gap-0">
              {actions}
            </div>
          ) : null}
        </div>
      </div>
    );
  }
);

export const Topbar = Object.assign(TopbarRoot, {
  NavItem,
});

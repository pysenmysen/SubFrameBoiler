"use client";
/*
 * Documentation:
 * Banner — https://app.subframe.com/a416bf4c2a8d/library?component=Banner_a5b36070-bdee-4fda-b66e-778eb7ab12a1
 * Default — https://app.subframe.com/a416bf4c2a8d/library?component=Default_58c26ae6-24ad-425c-8673-256649c7bf5b
 * Topbar — https://app.subframe.com/a416bf4c2a8d/library?component=Topbar_95642497-2358-4877-85ff-e96ffee7b595
 */

import React from "react";
import { Banner } from "../../components/Banner";
import { Topbar } from "../../components/Topbar";
import BagMd from "../../icons/BagMd";
import MenuMd from "../../icons/MenuMd";
import SearchMd from "../../icons/SearchMd";
import ShirtSm from "../../icons/ShirtSm";
import StarSm from "../../icons/StarSm";
import TruckSm from "../../icons/TruckSm";
import UserMd from "../../icons/UserMd";
import * as SubframeUtils from "../../utils";

export interface DefaultRootProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  className?: string;
}

const DefaultRoot = React.forwardRef<HTMLDivElement, DefaultRootProps>(
  function DefaultRoot(
    { children, className, ...otherProps }: DefaultRootProps,
    ref
  ) {
    return (
      <div
        className={SubframeUtils.twClassNames(
          "flex h-screen w-full flex-col items-start",
          className
        )}
        ref={ref}
        {...otherProps}
      >
        <div className="flex w-full flex-col items-start bg-header-fill">
          <Banner>
            <Banner.Item icon={<TruckSm />} text="Fri frakt från 500 SEK" />
            <Banner.Item icon={<StarSm />} text="7000+ omdömen på Trustpilot" />
            <Banner.Item
              icon={<ShirtSm />}
              text="Gratis T-shirt vid köp över 1500 SEK"
            />
          </Banner>
        </div>
        <Topbar
          nav={
            <>
              <Topbar.NavItem icon={<MenuMd />} text="Butik" showIcon={true} />
              <Topbar.NavItem text="Recept" />
              <Topbar.NavItem text="Podcast" />
              <Topbar.NavItem text="Artiklar" />
            </>
          }
          logo={
            <img
              className="h-8 flex-none object-contain mobile-lg:h-6"
              src="https://res.cloudinary.com/subframe/image/upload/v1796195823/uploads/52712/sctyv5nccg1mf5o2nfnd.svg"
            />
          }
          actions={
            <>
              <Topbar.NavItem
                className="tablet-sm:hidden"
                icon={<SearchMd />}
                text="Sök"
                showIcon={true}
                variant="action"
              />
              <Topbar.NavItem
                icon={<UserMd />}
                text="Mina sidor"
                showIcon={true}
                variant="action"
              />
              <Topbar.NavItem
                icon={<BagMd />}
                text="Varukorg"
                showIcon={true}
                variant="action"
              />
            </>
          }
        />
        <div className="flex w-full grow shrink-0 basis-0 flex-col items-start justify-between">
          <div className="flex w-full grow shrink-0 basis-0 flex-col items-start justify-between">
            {children ? (
              <div className="flex w-full grow shrink-0 basis-0 flex-col items-start gap-6 overflow-y-auto">
                {children}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    );
  }
);

export const Default = DefaultRoot;

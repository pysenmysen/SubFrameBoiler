"use client";
/*
 * Documentation:
 * Banner — https://app.subframe.com/a416bf4c2a8d/library?component=Banner_a5b36070-bdee-4fda-b66e-778eb7ab12a1
 * Header — https://app.subframe.com/a416bf4c2a8d/library?component=Header_b3c57125-724c-4c26-a5c3-10baa625823d
 * Topbar — https://app.subframe.com/a416bf4c2a8d/library?component=Topbar_95642497-2358-4877-85ff-e96ffee7b595
 */

import React from "react";
import BagMd from "../../icons/BagMd";
import MenuMd from "../../icons/MenuMd";
import SearchMd from "../../icons/SearchMd";
import ShirtSm from "../../icons/ShirtSm";
import StarSm from "../../icons/StarSm";
import TruckSm from "../../icons/TruckSm";
import UserMd from "../../icons/UserMd";
import * as SubframeUtils from "../../utils";
import { Banner } from "../Banner";
import { Topbar } from "../Topbar";

export interface HeaderRootProps extends React.HTMLAttributes<HTMLDivElement> {
  noBanner?: boolean;
  className?: string;
}

const HeaderRoot = React.forwardRef<HTMLDivElement, HeaderRootProps>(
  function HeaderRoot(
    { noBanner = false, className, ...otherProps }: HeaderRootProps,
    ref
  ) {
    return (
      <div
        className={SubframeUtils.twClassNames(
          "group/b3c57125 flex flex-col items-start rounded-b-border-radius-sm bg-header-fill",
          className
        )}
        ref={ref}
        {...otherProps}
      >
        <Banner className={SubframeUtils.twClassNames({ hidden: noBanner })}>
          <Banner.Item icon={<TruckSm />} text="Fri frakt från 500 SEK" />
          <Banner.Item icon={<StarSm />} text="7000+ omdömen på Trustpilot" />
          <Banner.Item
            icon={<ShirtSm />}
            text="Gratis T-shirt vid köp över 1500 SEK"
          />
        </Banner>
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
              className="h-8 flex-none object-contain"
              src="https://res.cloudinary.com/subframe/image/upload/v1796195823/uploads/52712/sctyv5nccg1mf5o2nfnd.svg"
            />
          }
          actions={
            <>
              <Topbar.NavItem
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
      </div>
    );
  }
);

export const Header = HeaderRoot;

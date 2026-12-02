"use client";
// @subframe/sync-disable
/*
 * Default layout behaviour. The look comes from Subframe's "Default" page layout (Default.tsx, synced,
 * never edited), built from the same synced Banner and Topbar components.
 * - The page scrolls as a whole (not an inner box), so the banner scrolls out of view.
 * - The Topbar sticks to the top of the screen while scrolling.
 * - Menu items mirror the Subframe layout for now; the real ones come from the CMS.
 * Keep this in step with Default.tsx when the layout changes in Subframe.
 */

import React from "react";
import * as SubframeUtils from "../../utils";
import { Banner } from "../../components/Banner";
import { Topbar } from "../../components/Topbar";
import BagMd from "../../icons/BagMd";
import MenuMd from "../../icons/MenuMd";
import SearchMd from "../../icons/SearchMd";
import ShirtSm from "../../icons/ShirtSm";
import StarSm from "../../icons/StarSm";
import TruckSm from "../../icons/TruckSm";
import UserMd from "../../icons/UserMd";

export interface DefaultProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  className?: string;
}

export const Default = React.forwardRef<HTMLDivElement, DefaultProps>(function Default(
  { children, className, ...otherProps },
  ref
) {
  return (
    <div
      ref={ref}
      className={SubframeUtils.twClassNames("flex min-h-screen w-full flex-col items-start", className)}
      {...otherProps}
    >
      <div className="flex w-full flex-col items-start bg-header-fill">
        <Banner>
          <Banner.Item icon={<TruckSm />} text="Fri frakt från 500 SEK" />
          <Banner.Item icon={<StarSm />} text="7000+ omdömen på Trustpilot" />
          <Banner.Item icon={<ShirtSm />} text="Gratis T-shirt vid köp över 1500 SEK" />
        </Banner>
      </div>
      <Topbar
        className="sticky top-0 z-50"
        nav={
          <>
            <Topbar.NavItem icon={<MenuMd />} text="Butik" showIcon={true} />
            <Topbar.NavItem text="Recept" />
            <Topbar.NavItem text="Podcast" />
            <Topbar.NavItem text="Artiklar" />
          </>
        }
        logo={
          // eslint-disable-next-line @next/next/no-img-element
          <img
            className="h-8 flex-none object-contain mobile-lg:h-6"
            src="https://res.cloudinary.com/subframe/image/upload/v1796195823/uploads/52712/sctyv5nccg1mf5o2nfnd.svg"
            alt="Tyngre"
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
            <Topbar.NavItem icon={<UserMd />} text="Mina sidor" showIcon={true} variant="action" />
            <Topbar.NavItem icon={<BagMd />} text="Varukorg" showIcon={true} variant="action" />
          </>
        }
      />
      {children ? (
        <main className="flex w-full grow flex-col items-start gap-6">{children}</main>
      ) : null}
    </div>
  );
});

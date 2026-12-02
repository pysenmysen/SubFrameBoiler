"use client";
/*
 * Documentation:
 * Hero — https://app.subframe.com/a416bf4c2a8d/library?component=Hero_b4f4bdf3-cb8a-46c8-b622-6388978a92a6
 */

import React from "react";
import ArrowleftSm from "../../icons/ArrowleftSm";
import ArrowrightSm from "../../icons/ArrowrightSm";
import * as SubframeUtils from "../../utils";

export interface SlideProps extends React.HTMLAttributes<HTMLDivElement> {
  heading?: React.ReactNode;
  ctaLabel?: React.ReactNode;
  image?: string;
  className?: string;
}

const Slide = React.forwardRef<HTMLDivElement, SlideProps>(function Slide(
  { heading, ctaLabel, image, className, ...otherProps }: SlideProps,
  ref
) {
  return (
    <div
      className={SubframeUtils.twClassNames(
        "flex h-full min-h-[0px] w-full overflow-hidden rounded-border-radius-lg bg-hero-fill relative shrink-0 items-stretch mobile-lg:rounded-border-radius-md mobile-lg:flex-col-reverse",
        className
      )}
      ref={ref}
      {...otherProps}
    >
      <div className="flex flex-col items-start gap-6 px-6 py-6 relative z-10 w-1/2 mobile-lg:w-full mobile-lg:flex-none mobile-lg:px-4 mobile-lg:py-4">
        {heading ? (
          <h1 className="w-full text-heading-96-88 font-heading-96-88 text-ui-pri uppercase tablet-sm:text-heading-56-52 tablet-sm:font-heading-56-52">
            {heading}
          </h1>
        ) : null}
        <div className="flex min-w-[300px] items-center justify-between rounded-[9999px] bg-btn-pri-fill px-4 py-5 mt-auto cursor-pointer gap-2 duration-move ease-move hover:bg-btn-pri-fill-hover active:bg-btn-pri-fill-active mobile-lg:w-full mobile-lg:min-w-[0px] mobile-lg:flex-none">
          {ctaLabel ? (
            <span className="whitespace-nowrap text-misc-14-100 font-misc-14-100 text-btn-pri-label">
              {ctaLabel}
            </span>
          ) : null}
          <ArrowrightSm className="font-['Saans'] text-[12px] font-[400] leading-[18px] text-btn-pri-label" />
        </div>
      </div>
      <div className="flex items-center absolute inset-y-0 left-1/2 right-0 mobile-lg:min-h-[0px] mobile-lg:w-full mobile-lg:flex-none mobile-lg:grow mobile-lg:relative mobile-lg:left-0">
        {image ? (
          <img
            className="min-w-[0px] flex-none self-stretch object-contain grow"
            src={image}
          />
        ) : null}
      </div>
    </div>
  );
});

export interface IndicatorProps extends React.HTMLAttributes<HTMLDivElement> {
  active?: boolean;
  className?: string;
}

const Indicator = React.forwardRef<HTMLDivElement, IndicatorProps>(
  function Indicator(
    { active = false, className, ...otherProps }: IndicatorProps,
    ref
  ) {
    return (
      <div
        className={SubframeUtils.twClassNames(
          "group/794cad56 flex h-1 w-3 items-start rounded-[9999px] bg-ui-ter shrink-0",
          { "bg-ui-pri": active },
          className
        )}
        ref={ref}
        {...otherProps}
      />
    );
  }
);

export interface ArrowProps extends React.HTMLAttributes<HTMLDivElement> {
  direction?: "next" | "prev";
  disabled?: boolean;
  className?: string;
}

const Arrow = React.forwardRef<HTMLDivElement, ArrowProps>(function Arrow(
  {
    direction = "next",
    disabled = false,
    className,
    ...otherProps
  }: ArrowProps,
  ref
) {
  return (
    <div
      className={SubframeUtils.twClassNames(
        "group/949a5393 flex h-14 w-14 cursor-pointer items-center justify-center rounded-[9999px] bg-btn-pri-fill shrink-0 duration-move ease-move hover:bg-btn-pri-fill-hover active:bg-btn-pri-fill-active focus-within:outline-1 focus-within:outline-focus focus-within:outline-offset-2",
        {
          "bg-btn-pri-fill-disabled hover:bg-btn-pri-fill-disabled active:bg-btn-pri-fill-disabled":
            disabled,
        },
        className
      )}
      ref={ref}
      {...otherProps}
    >
      {direction === "prev" ? (
        <ArrowleftSm
          className={SubframeUtils.twClassNames(
            "font-['Saans'] text-[12px] font-[400] leading-[18px] text-btn-pri-label",
            { "text-btn-pri-label-disabled": disabled }
          )}
        />
      ) : (
        <ArrowrightSm
          className={SubframeUtils.twClassNames(
            "font-['Saans'] text-[12px] font-[400] leading-[18px] text-btn-pri-label",
            { "text-btn-pri-label-disabled": disabled }
          )}
        />
      )}
    </div>
  );
});

export interface HeroRootProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  indicators?: React.ReactNode;
  arrows?: React.ReactNode;
  noBanner?: boolean;
  className?: string;
}

const HeroRoot = React.forwardRef<HTMLDivElement, HeroRootProps>(
  function HeroRoot(
    {
      children,
      indicators,
      arrows,
      noBanner = false,
      className,
      ...otherProps
    }: HeroRootProps,
    ref
  ) {
    return (
      <div
        className={SubframeUtils.twClassNames(
          "group/b4f4bdf3 flex w-full flex-col h-[calc(100vh-84px)] relative items-stretch",
          { "h-[calc(100vh-56px)]": noBanner },
          className
        )}
        ref={ref}
        {...otherProps}
      >
        {children ? (
          <div className="flex min-h-[0px] w-full overflow-hidden grow items-stretch">
            {children}
          </div>
        ) : null}
        <div className="items-center gap-1 px-6 py-6 absolute inset-x-0 bottom-0 z-20 grid grid-cols-3 mobile-lg:justify-center mobile-lg:px-4 mobile-lg:py-3 mobile-lg:static">
          {indicators ? (
            <div className="flex items-center gap-1 col-start-2 justify-self-center">
              {indicators}
            </div>
          ) : null}
          {arrows ? (
            <div className="flex items-center gap-1 col-start-3 justify-self-end tablet-sm:hidden">
              {arrows}
            </div>
          ) : null}
        </div>
      </div>
    );
  }
);

export const Hero = Object.assign(HeroRoot, {
  Slide,
  Indicator,
  Arrow,
});

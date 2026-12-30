"use client";

import { useState } from "react";
import type { ProjectScreen } from "@/data/projects";
import { useLanguage } from "./LanguageProvider";

interface MobileScreenShowcaseProps {
  groupLabel: string;
  screens: readonly ProjectScreen[];
  variant: "rotera" | "kura";
}

export default function MobileScreenShowcase({
  groupLabel,
  screens,
  variant,
}: MobileScreenShowcaseProps) {
  const { lang } = useLanguage();
  const [mobileIndex, setMobileIndex] = useState(variant === "kura" ? 1 : 0);
  const activeMobileScreen = screens[mobileIndex] ?? screens[0];
  const tabAria =
    lang === "id" ? `Layar ${groupLabel}` : `${groupLabel} screens`;

  if (variant === "rotera") {
    const [home, lobby, player] = screens;
    return (
      <div className="w-full">
        {/* Mobile & small tablet: interactive single-screen focus for readable scale */}
        <div className="flex flex-col items-center gap-4 md:hidden">
          <div
            role="tablist"
            aria-label={tabAria}
            className="flex flex-wrap items-center justify-center gap-1 rounded-xl bg-[#1A1918] p-1"
          >
            {screens.map((screen, idx) => {
              const selected = idx === mobileIndex;
              return (
                <button
                  key={screen.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setMobileIndex(idx)}
                  className={`focus-ring min-h-[40px] cursor-pointer rounded-lg px-3.5 text-[14px] font-medium transition-colors ${
                    selected
                      ? "bg-[#ECEBE6] text-[#0B0B0C]"
                      : "text-[#A3A098] hover:text-[#ECEBE6]"
                  }`}
                >
                  {screen.label}
                </button>
              );
            })}
          </div>

          <div className="phone-frame mx-auto w-full max-w-[264px]">
            <div className="aspect-[9/19.5] w-full overflow-hidden rounded-[19px]">
              <img
                src={activeMobileScreen.src}
                alt={activeMobileScreen.alt}
                className="block h-full w-full object-cover object-top"
              />
            </div>
          </div>
          <p className="text-[13px] text-[#A3A098]">{activeMobileScreen.label}</p>
        </div>

        {/* Desktop: asymmetric 3-screen editorial spread showing full uncropped UI */}
        <div className="hidden items-end justify-center gap-5 md:flex lg:justify-end lg:gap-6">
          {lobby && (
            <figure className="w-[30%] max-w-[206px] pb-6">
              <div className="phone-frame">
                <div className="aspect-[9/19.5] w-full overflow-hidden rounded-[19px]">
                  <img
                    src={lobby.src}
                    alt={lobby.alt}
                    loading="lazy"
                    className="block h-full w-full object-cover object-top"
                  />
                </div>
              </div>
              <figcaption className="mt-3 text-center text-[13px] text-[#A3A098]">
                {lobby.label}
              </figcaption>
            </figure>
          )}

          {home && (
            <figure className="w-[34%] max-w-[228px]">
              <div className="phone-frame">
                <div className="aspect-[9/19.5] w-full overflow-hidden rounded-[19px]">
                  <img
                    src={home.src}
                    alt={home.alt}
                    loading="lazy"
                    className="block h-full w-full object-cover object-top"
                  />
                </div>
              </div>
              <figcaption className="mt-3 text-center text-[13px] text-[#ECEBE6]">
                {home.label}
              </figcaption>
            </figure>
          )}

          {player && (
            <figure className="w-[30%] max-w-[206px] pb-12">
              <div className="phone-frame">
                <div className="aspect-[9/19.5] w-full overflow-hidden rounded-[19px]">
                  <img
                    src={player.src}
                    alt={player.alt}
                    loading="lazy"
                    className="block h-full w-full object-cover object-top"
                  />
                </div>
              </div>
              <figcaption className="mt-3 text-center text-[13px] text-[#A3A098]">
                {player.label}
              </figcaption>
            </figure>
          )}
        </div>
      </div>
    );
  }

  // Kura warm matte spread (#171512 ground embraces cream + terracotta Android UI)
  const [homeScreen, walletScreen, recurringScreen] = screens;
  return (
    <div className="w-full">
      {/* Mobile switcher */}
      <div className="flex flex-col items-center gap-4 md:hidden">
        <div
          role="tablist"
          aria-label={tabAria}
          className="flex flex-wrap items-center justify-center gap-1 rounded-xl bg-[#221E1A] p-1"
        >
          {screens.map((screen, idx) => {
            const selected = idx === mobileIndex;
            return (
              <button
                key={screen.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setMobileIndex(idx)}
                className={`focus-ring min-h-[40px] cursor-pointer rounded-lg px-3.5 text-[14px] font-medium transition-colors ${
                  selected
                    ? "bg-[#ECEBE6] text-[#171512]"
                    : "text-[#C2B8AB] hover:text-[#ECEBE6]"
                }`}
              >
                {screen.label}
              </button>
            );
          })}
        </div>

        <div className="phone-frame-warm mx-auto w-full max-w-[264px]">
          <div className="aspect-[9/19.5] w-full overflow-hidden rounded-[19px]">
            <img
              src={activeMobileScreen.src}
              alt={activeMobileScreen.alt}
              className="block h-full w-full object-cover object-top"
            />
          </div>
        </div>
        <p className="text-[13px] text-[#B8AE9F]">{activeMobileScreen.label}</p>
      </div>

      {/* Desktop: wide balanced trio on warm matte ground */}
      <div className="hidden items-center justify-center gap-6 md:flex lg:gap-10">
        {homeScreen && (
          <figure className="w-[29%] max-w-[248px] md:translate-y-4">
            <div className="phone-frame-warm">
              <div className="aspect-[9/19.5] w-full overflow-hidden rounded-[19px]">
                <img
                  src={homeScreen.src}
                  alt={homeScreen.alt}
                  loading="lazy"
                  className="block h-full w-full object-cover object-top"
                />
              </div>
            </div>
            <figcaption className="mt-3.5 text-center text-[13px] text-[#B8AE9F]">
              {homeScreen.label}
            </figcaption>
          </figure>
        )}

        {walletScreen && (
          <figure className="w-[32%] max-w-[276px]">
            <div className="phone-frame-warm">
              <div className="aspect-[9/19.5] w-full overflow-hidden rounded-[19px]">
                <img
                  src={walletScreen.src}
                  alt={walletScreen.alt}
                  loading="lazy"
                  className="block h-full w-full object-cover object-top"
                />
              </div>
            </div>
            <figcaption className="mt-3.5 text-center text-[13px] text-[#ECEBE6]">
              {walletScreen.label}
            </figcaption>
          </figure>
        )}

        {recurringScreen && (
          <figure className="w-[29%] max-w-[248px] md:translate-y-6">
            <div className="phone-frame-warm">
              <div className="aspect-[9/19.5] w-full overflow-hidden rounded-[19px]">
                <img
                  src={recurringScreen.src}
                  alt={recurringScreen.alt}
                  loading="lazy"
                  className="block h-full w-full object-cover object-top"
                />
              </div>
            </div>
            <figcaption className="mt-3.5 text-center text-[13px] text-[#B8AE9F]">
              {recurringScreen.label}
            </figcaption>
          </figure>
        )}
      </div>
    </div>
  );
}

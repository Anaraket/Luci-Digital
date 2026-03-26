import { useState } from "react";
import clsx from "clsx";
import svgPaths from "../../imports/svg-or394jrlf9";
import imgImage15 from "@/assets/a44dbc92e4ec42a9cf372ec4cd5f1e1b1432afca.png";
import imgImage16 from "@/assets/8e5ef6fa12ce49a378fd1e2d175614d092073a02.png";
import imgImage17 from "@/assets/1f40b8a0704c233627464c502a6edd986cc73541.png";
import imgTelegram2019LogoSvg1 from "@/assets/51766bc8f474eebab2dec1774634bfbfc0f0cda2.png";

// Компоненты из импорта
type BackgroundImage14Props = {
  additionalClassNames?: string;
};

function BackgroundImage14({
  children,
  additionalClassNames = "",
}: React.PropsWithChildren<BackgroundImage14Props>) {
  return (
    <div
      style={
        {
          "--transform-inner-width": "1185",
          "--transform-inner-height": "22",
        } as React.CSSProperties
      }
      className={clsx(
        "absolute flex h-[27px] items-center justify-center left-0 top-0",
        additionalClassNames
      )}
    >
      {children}
    </div>
  );
}

type BackgroundImage13Props = {
  text: string;
  text1: string;
};

function BackgroundImage13({
  children,
  text,
  text1,
}: React.PropsWithChildren<BackgroundImage13Props>) {
  return (
    <div className="relative rounded-[28px] shrink-0 w-full">
      <div
        aria-hidden="true"
        className="absolute border border-[#d1d6e0] border-solid inset-0 pointer-events-none rounded-[28px]"
      />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center justify-center p-[24px] relative w-full">
          <p className="font-['Manrope',sans-serif] font-semibold leading-[1.14] relative shrink-0 text-[#080c14] text-[24px] tracking-[-0.24px] w-full">
            {text}
          </p>
          <p className="font-['Manrope',sans-serif] font-medium leading-[1.26] relative shrink-0 text-[#949ba8] text-[20px] tracking-[-0.2px] w-full">
            {text1}
          </p>
        </div>
      </div>
    </div>
  );
}

type Frame73BackgroundImageProps = {
  additionalClassNames?: string;
};

function Frame73BackgroundImage({
  children,
  additionalClassNames = "",
}: React.PropsWithChildren<Frame73BackgroundImageProps>) {
  return (
    <div className={clsx("size-[20px]", additionalClassNames)}>
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        {children}
      </svg>
    </div>
  );
}

function BackgroundImage12({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 size-[32px]">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 32 32"
      >
        {children}
      </svg>
    </div>
  );
}

function BackgroundImage11({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[28px]">
      <div
        aria-hidden="true"
        className="absolute border border-[#d1d6e0] border-solid inset-0 pointer-events-none rounded-[28px]"
      />
      <div className="flex flex-row items-center size-full">{children}</div>
    </div>
  );
}

function BackgroundImage10({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 size-[24px]">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 24 24"
      >
        {children}
      </svg>
    </div>
  );
}

type BackgroundImage9Props = {
  additionalClassNames?: string;
};

function BackgroundImage9({
  children,
  additionalClassNames = "",
}: React.PropsWithChildren<BackgroundImage9Props>) {
  return (
    <div className={additionalClassNames}>
      <div
        aria-hidden="true"
        className="absolute border border-[#d1d6e0] border-solid inset-0 pointer-events-none rounded-[28px]"
      />
      <div className="flex flex-row items-center justify-center size-full">
        {children}
      </div>
    </div>
  );
}

function BackgroundImage8({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="flex flex-row items-center justify-center size-full">
      <div className="content-stretch flex items-center justify-center px-[20px] py-[16px] relative w-full">
        {children}
      </div>
    </div>
  );
}

type BackgroundImage7Props = {
  additionalClassNames?: string;
};

function BackgroundImage7({
  children,
  additionalClassNames = "",
}: React.PropsWithChildren<BackgroundImage7Props>) {
  return (
    <div
      className={clsx(
        "relative rounded-[100px] shrink-0 w-full cursor-pointer hover:opacity-90 transition-opacity",
        additionalClassNames
      )}
    >
      <BackgroundImage8>{children}</BackgroundImage8>
    </div>
  );
}

type BackgroundImage6Props = {
  additionalClassNames?: string;
};

function BackgroundImage6({
  children,
  additionalClassNames = "",
}: React.PropsWithChildren<BackgroundImage6Props>) {
  return (
    <BackgroundImage9
      additionalClassNames={clsx(
        "col-2 justify-self-stretch relative rounded-[28px] self-start shrink-0 hover:shadow-lg transition-shadow",
        additionalClassNames
      )}
    >
      <div className="content-stretch flex gap-[16px] items-center justify-center p-[24px] relative w-full">
        {children}
      </div>
    </BackgroundImage9>
  );
}

type BackgroundImage5Props = {
  additionalClassNames?: string;
};

function BackgroundImage5({
  children,
  additionalClassNames = "",
}: React.PropsWithChildren<BackgroundImage5Props>) {
  return (
    <BackgroundImage9
      additionalClassNames={clsx(
        "col-1 justify-self-stretch relative rounded-[28px] self-stretch shrink-0 hover:shadow-lg transition-shadow",
        additionalClassNames
      )}
    >
      <div className="content-stretch flex gap-[16px] items-center justify-center p-[24px] relative size-full">
        {children}
      </div>
    </BackgroundImage9>
  );
}

function BackgroundImage4({ children }: React.PropsWithChildren<{}>) {
  return (
    <BackgroundImage10>
      <g id="Frame">{children}</g>
    </BackgroundImage10>
  );
}

type Telegram2019LogoSvgBackgroundImageProps = {
  additionalClassNames?: string;
};

function Telegram2019LogoSvgBackgroundImage({
  additionalClassNames = "",
}: Telegram2019LogoSvgBackgroundImageProps) {
  return (
    <div className={clsx("relative shrink-0", additionalClassNames)}>
      <img
        alt=""
        className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
        src={imgTelegram2019LogoSvg1}
      />
    </div>
  );
}

type BackgroundImageAndText6Props = {
  text: string;
};

function BackgroundImageAndText6({ text }: BackgroundImageAndText6Props) {
  return (
    <BackgroundImage11>
      <div className="content-stretch flex items-center p-[24px] relative w-full">
        <p className="flex-[1_0_0] font-['Manrope',sans-serif] font-semibold leading-[1.14] min-h-px min-w-px relative text-[#080c14] text-[32px] tracking-[-0.32px]">
          {text}
        </p>
      </div>
    </BackgroundImage11>
  );
}

type BackgroundImageAndText5Props = {
  text: string;
};

function BackgroundImageAndText5({ text }: BackgroundImageAndText5Props) {
  return (
    <div className="bg-[#f7f7f7] content-stretch flex items-center justify-center px-[16px] py-[12px] relative rounded-[16px] shrink-0">
      <p className="font-['Manrope',sans-serif] font-semibold leading-[1.14] relative shrink-0 text-[#080c14] text-[20px] tracking-[-0.2px] whitespace-nowrap">
        {text}
      </p>
    </div>
  );
}

type BackgroundImageAndText4Props = {
  text: string;
};

function BackgroundImageAndText4({ text }: BackgroundImageAndText4Props) {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Manrope',sans-serif] font-semibold leading-[1.14] min-h-px min-w-px relative text-[#080c14] text-[32px] tracking-[-0.32px]">
        {text}
      </p>
      <BackgroundImage12>
        <g id="Frame">
          <path
            d={svgPaths.p26f31180}
            id="Vector"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.66667"
          />
          <path
            d={svgPaths.pdbcea00}
            id="Vector_2"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.66667"
          />
        </g>
      </BackgroundImage12>
    </div>
  );
}

type BackgroundImageAndText3Props = {
  text: string;
};

function BackgroundImageAndText3({ text }: BackgroundImageAndText3Props) {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
      <BackgroundImage4>
        <path
          d={svgPaths.pc21c880}
          id="Vector"
          stroke="var(--stroke-0, white)"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
        <path
          d={svgPaths.p138a0cf0}
          id="Vector_2"
          stroke="var(--stroke-0, white)"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
        <path
          d="M6 6H6.01"
          id="Vector_3"
          stroke="var(--stroke-0, white)"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
        <path
          d="M6 18H6.01"
          id="Vector_4"
          stroke="var(--stroke-0, white)"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
      </BackgroundImage4>
      <p className="flex-[1_0_0] font-['Manrope',sans-serif] font-semibold leading-[1.14] min-h-px min-w-px relative text-[20px] text-white tracking-[-0.2px]">
        {text}
      </p>
    </div>
  );
}

type BackgroundImageAndText2Props = {
  text: string;
};

function BackgroundImageAndText2({ text }: BackgroundImageAndText2Props) {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
      <BackgroundImage10>
        <g clipPath="url(#clip0_1_366)" id="Frame">
          <path
            d={svgPaths.p275d9f00}
            id="Vector"
            stroke="var(--stroke-0, white)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
          <path
            d={svgPaths.p3baf4ea0}
            id="Vector_2"
            stroke="var(--stroke-0, white)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </g>
        <defs>
          <clipPath id="clip0_1_366">
            <rect fill="white" height="24" width="24" />
          </clipPath>
        </defs>
      </BackgroundImage10>
      <p className="flex-[1_0_0] font-['Manrope',sans-serif] font-semibold leading-[1.14] min-h-px min-w-px relative text-[20px] text-white tracking-[-0.2px]">
        {text}
      </p>
    </div>
  );
}

type BackgroundImage3Props = {
  text: string;
  text1: string;
  additionalClassNames?: string;
};

function BackgroundImage3({
  text,
  text1,
  additionalClassNames = "",
}: BackgroundImage3Props) {
  return (
    <div
      className={clsx(
        "content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full",
        additionalClassNames
      )}
    >
      <p className="font-['Manrope',sans-serif] font-semibold leading-[1.14] relative shrink-0 text-[32px] tracking-[-0.32px] w-full">
        {text}
      </p>
      <p className="font-['Manrope',sans-serif] font-medium leading-[1.26] relative shrink-0 text-[20px] tracking-[-0.2px] w-full">
        {text1}
      </p>
    </div>
  );
}

function BackgroundImage2() {
  return (
    <div
      style={{
        backgroundImage:
          "url('data:image/svg+xml;utf8,<svg viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\" preserveAspectRatio=\"none\"><rect x=\"0\" y=\"0\" height=\"100%\" width=\"100%\" fill=\"url(%23grad)\" opacity=\"1\"/><defs><radialGradient id=\"grad\" gradientUnits=\"userSpaceOnUse\" cx=\"0\" cy=\"0\" r=\"10\" gradientTransform=\"matrix(1.837e-16 3 -3 1.837e-16 30 30)\"><stop stop-color=\"rgba(64,147,247,1)\" offset=\"0.49519\"/><stop stop-color=\"rgba(111,176,255,1)\" offset=\"1\"/></radialGradient></defs></svg>')",
      }}
      className="overflow-clip relative rounded-[26px] shrink-0 size-[60px]"
    >
      <div className="absolute bg-white h-[20px] left-[15px] rounded-[4px] top-[20.5px] w-[8px]" />
      <div className="absolute bg-white h-[20px] left-[37px] rounded-[4px] top-[20.5px] w-[8px]" />
    </div>
  );
}

type BackgroundImage1Props = {
  text: string;
  text1: string;
};

function BackgroundImage1({ text, text1 }: BackgroundImage1Props) {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-h-px min-w-px relative">
      <p className="font-['Manrope',sans-serif] font-semibold leading-[1.14] relative shrink-0 text-[#080c14] text-[24px] tracking-[-0.24px] w-full">
        {text}
      </p>
      <p className="font-['Manrope',sans-serif] font-medium leading-[1.26] relative shrink-0 text-[#949ba8] text-[20px] tracking-[-0.2px] w-full">
        {text1}
      </p>
    </div>
  );
}

type BackgroundImageProps = {
  text: string;
  text1: string;
  additionalClassNames?: string;
};

function BackgroundImage({
  text,
  text1,
  additionalClassNames = "",
}: BackgroundImageProps) {
  return (
    <div
      className={clsx(
        "content-stretch flex flex-col gap-[16px] items-start leading-[1.14] relative shrink-0 text-center",
        additionalClassNames
      )}
    >
      <p className="font-['Manrope',sans-serif] font-bold relative shrink-0 text-[#d1d6e0] text-[28px] tracking-[-0.28px] w-full">
        {text}
      </p>
      <p className="font-['Manrope',sans-serif] font-medium relative shrink-0 text-[#080c14] text-[48px] tracking-[-0.48px] w-full">
        {text1}
      </p>
    </div>
  );
}

type BackgroundImageAndText1Props = {
  text: string;
  additionalClassNames?: string;
};

function BackgroundImageAndText1({
  text,
  additionalClassNames = "",
}: BackgroundImageAndText1Props) {
  return (
    <div
      className={clsx(
        "content-stretch flex items-center justify-center relative",
        additionalClassNames
      )}
    >
      <p className="font-['Manrope',sans-serif] font-semibold leading-[1.14] relative shrink-0 text-[#080c14] text-[20px] text-center tracking-[-0.2px] whitespace-nowrap">
        {text}
      </p>
    </div>
  );
}

type Frame19BackgroundImageProps = {
  additionalClassNames?: string;
};

function Frame19BackgroundImage({
  additionalClassNames = "",
}: Frame19BackgroundImageProps) {
  return (
    <div
      style={
        {
          "--transform-inner-width": "1185",
          "--transform-inner-height": "0",
        } as React.CSSProperties
      }
      className={clsx(
        "-translate-y-1/2 absolute flex items-center justify-center left-[9.25px] size-[6px]",
        additionalClassNames
      )}
    >
      <div className="flex-none rotate-90">
        <div className="bg-[#080c14] rounded-[4px] size-[6px]" />
      </div>
    </div>
  );
}

type BackgroundImageAndTextProps = {
  text: string;
  additionalClassNames?: string;
};

function BackgroundImageAndText({
  text,
  additionalClassNames = "",
}: BackgroundImageAndTextProps) {
  return (
    <div
      className={clsx(
        "content-stretch flex gap-[12px] items-center relative shrink-0",
        additionalClassNames
      )}
    >
      <LogoBackgroundImage />
      <p className="font-['Manrope',sans-serif] font-semibold leading-[1.14] relative shrink-0 text-[#080c14] text-[16px] tracking-[-0.16px] whitespace-nowrap">
        {text}
      </p>
    </div>
  );
}

function LogoBackgroundImage() {
  return (
    <BackgroundImage12>
      <g id="logo">
        <g id="Vector">
          <path d={svgPaths.p12529e80} fill="var(--fill-0, white)" />
          <path
            d={svgPaths.p1303f440}
            stroke="var(--stroke-0, #080C14)"
            strokeWidth="1.98095"
          />
        </g>
      </g>
    </BackgroundImage12>
  );
}

export default function MainContent() {
  const [hoveredPackage, setHoveredPackage] = useState<string | null>(null);

  const handleContactClick = () => {
    window.location.href = "mailto:hi@luci-digital.com";
  };

  return (
    <div className="bg-white relative w-full" data-name="MainContent">
      {/* Hero Section */}
      <div className="relative pt-24 pb-16 px-10 min-h-[800px] flex flex-col items-center justify-center">
        <div className="max-w-[874px] mx-auto text-center">
          <div className="mb-5 text-[64px] leading-[1.14] font-['Manrope',sans-serif] font-medium">
            <p className="mb-0">
              <span className="text-[#d1d6e0]">Разработка</span>
              <span className="text-[#080c14]"> веб-платформ</span>
            </p>
            <p>
              <span className="text-[#d1d6e0]">и</span>
              <span className="text-[#080c14]"> систем автоматизации</span>
            </p>
          </div>
          <p className="text-[#949ba8] text-[20px] leading-[1.26] tracking-[-0.2px] max-w-[430px] mx-auto mb-12 font-['Manrope',sans-serif] font-medium">
            Инженерный подход к сложным экосистемам. Прозрачный прайс-лист.
            Работаем в международном правовом поле.
          </p>
          <div className="flex gap-4 items-center justify-center max-w-[874px] mx-auto">
            <div
              className="bg-[#f7f7f7] flex-1 rounded-full cursor-pointer hover:bg-[#a2f740] transition-all duration-300 hover:shadow-lg"
              onClick={handleContactClick}
            >
              <div className="flex items-center justify-center px-4 py-3 gap-3">
                <div className="bg-[#a2f740] p-2 rounded-2xl">
                  <div className="relative size-6">
                    <div className="absolute bg-[#080c14] left-[1.25px] rounded-[4px] size-[6px] top-1/2 -translate-y-1/2" />
                    <Frame19BackgroundImage additionalClassNames="top-[calc(50%-8px)]" />
                    <div className="absolute bg-[#080c14] left-[17.25px] rounded-[4px] size-[6px] top-1/2 -translate-y-1/2" />
                    <Frame19BackgroundImage additionalClassNames="top-[calc(50%+8px)]" />
                  </div>
                </div>
                <p className="font-['Manrope',sans-serif] font-semibold text-[20px] tracking-[-0.2px] text-[#080c14]">
                  Обсудить проект
                </p>
              </div>
            </div>
            <div className="flex-1 rounded-full border border-[#d1d6e0] cursor-pointer hover:border-[#080c14] transition-all">
              <div className="flex items-center justify-center px-4 py-3">
                <p className="font-['Manrope',sans-serif] font-semibold text-[20px] tracking-[-0.2px] text-[#080c14]">
                  Услуги
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div
        data-section="about"
        className="max-w-[1320px] mx-auto px-10 py-16"
      >
        <BackgroundImage
          text="О студии"
          text1="Luci Digital"
          additionalClassNames="w-full mb-15"
        />
        <div className="grid grid-cols-2 gap-5 mt-15">
          <BackgroundImage5 additionalClassNames="row-span-1">
            <BackgroundImage2 />
            <BackgroundImage1
              text="Прозрачность"
              text1="Рассчитываем цены исходя из математитческой модели"
            />
          </BackgroundImage5>

          <BackgroundImage6 additionalClassNames="row-span-1">
            <div
              className="overflow-clip relative rounded-[26px] shrink-0 size-[60px]"
              style={{
                backgroundImage:
                  "url('data:image/svg+xml;utf8,<svg viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\" preserveAspectRatio=\"none\"><rect x=\"0\" y=\"0\" height=\"100%\" width=\"100%\" fill=\"url(%23grad)\" opacity=\"1\"/><defs><radialGradient id=\"grad\" gradientUnits=\"userSpaceOnUse\" cx=\"0\" cy=\"0\" r=\"10\" gradientTransform=\"matrix(1.837e-16 3 -3 1.837e-16 30 30)\"><stop stop-color=\"rgba(162,247,64,1)\" offset=\"0.49519\"/><stop stop-color=\"rgba(188,255,111,1)\" offset=\"1\"/></radialGradient></defs></svg>')",
              }}
            >
              <div className="absolute bg-white h-[20px] left-[15px] rounded-[4px] top-[20.5px] w-[8px]" />
              <div className="absolute bg-white h-[20px] left-[37px] rounded-[4px] top-[20.5px] w-[8px]" />
            </div>
            <BackgroundImage1
              text="Понятные технологии"
              text1="Используем современный стек включая Next.js, FastAPI и другие"
            />
          </BackgroundImage6>

          <BackgroundImage5 additionalClassNames="row-span-1">
            <div
              className="overflow-clip relative rounded-[26px] shrink-0 size-[60px]"
              style={{
                backgroundImage:
                  "url('data:image/svg+xml;utf8,<svg viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\" preserveAspectRatio=\"none\"><rect x=\"0\" y=\"0\" height=\"100%\" width=\"100%\" fill=\"url(%23grad)\" opacity=\"1\"/><defs><radialGradient id=\"grad\" gradientUnits=\"userSpaceOnUse\" cx=\"0\" cy=\"0\" r=\"10\" gradientTransform=\"matrix(1.837e-16 3 -3 1.837e-16 30 30)\"><stop stop-color=\"rgba(247,162,64,1)\" offset=\"0.49519\"/><stop stop-color=\"rgba(255,188,111,1)\" offset=\"1\"/></radialGradient></defs></svg>')",
              }}
            >
              <div className="absolute bg-white h-[20px] left-[15px] rounded-[4px] top-[20.5px] w-[8px]" />
              <div className="absolute bg-white h-[20px] left-[37px] rounded-[4px] top-[20.5px] w-[8px]" />
            </div>
            <BackgroundImage1
              text="ТЗ наше все"
              text1="Строим ровно то что вам нужно и помогаем с составлением ТЗ"
            />
          </BackgroundImage5>

          <BackgroundImage6 additionalClassNames="row-span-1">
            <div
              className="overflow-clip relative rounded-[26px] shrink-0 size-[60px]"
              style={{
                backgroundImage:
                  "url('data:image/svg+xml;utf8,<svg viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\" preserveAspectRatio=\"none\"><rect x=\"0\" y=\"0\" height=\"100%\" width=\"100%\" fill=\"url(%23grad)\" opacity=\"1\"/><defs><radialGradient id=\"grad\" gradientUnits=\"userSpaceOnUse\" cx=\"0\" cy=\"0\" r=\"10\" gradientTransform=\"matrix(1.837e-16 3 -3 1.837e-16 30 30)\"><stop stop-color=\"rgba(247,83,64,1)\" offset=\"0.49519\"/><stop stop-color=\"rgba(251,104,88,1)\" offset=\"0.7476\"/><stop stop-color=\"rgba(255,125,111,1)\" offset=\"1\"/></radialGradient></defs></svg>')",
              }}
            >
              <div className="absolute bg-white h-[20px] left-[15px] rounded-[4px] top-[20.5px] w-[8px]" />
              <div className="absolute bg-white h-[20px] left-[37px] rounded-[4px] top-[20.5px] w-[8px]" />
            </div>
            <BackgroundImage1
              text="Юридическая легкость"
              text1="Сами составим договор и поможем с оплатой в вашей стране"
            />
          </BackgroundImage6>
        </div>
      </div>

      {/* Services Section */}
      <div
        data-section="services"
        className="max-w-[1320px] mx-auto px-10 py-16"
      >
        <BackgroundImage
          text="Наши услуги"
          text1="Готовые и индивидуальные варианты"
          additionalClassNames="h-[103px] w-[875px] mx-auto mb-15"
        />

        {/* Service Packages */}
        <div className="flex gap-4 mb-8 hover:">
          {/* Package 1: Design */}
          <div
            className={`flex flex-col justify-between p-9 rounded-[40px] w-[429px] transition-all duration-300 ${
              hoveredPackage === "design" ? "shadow-2xl scale-105" : ""
            }`}
            style={{
              backgroundImage:
                "url('data:image/svg+xml;utf8,<svg viewBox=\"0 0 429 539\" xmlns=\"http://www.w3.org/2000/svg\" preserveAspectRatio=\"none\"><rect x=\"0\" y=\"0\" height=\"100%\" width=\"100%\" fill=\"url(%23grad)\" opacity=\"1\"/><defs><radialGradient id=\"grad\" gradientUnits=\"userSpaceOnUse\" cx=\"0\" cy=\"0\" r=\"10\" gradientTransform=\"matrix(1.3134e-15 26.95 -21.45 1.6502e-15 214.5 269.5)\"><stop stop-color=\"rgba(162,247,64,1)\" offset=\"0.49519\"/><stop stop-color=\"rgba(188,255,111,1)\" offset=\"1\"/></radialGradient></defs></svg>')",
            }}
            onMouseEnter={() => setHoveredPackage("design")}
            onMouseLeave={() => setHoveredPackage(null)}
          >
            <div className="flex flex-col gap-8">
              <BackgroundImage3
                text="Только Дизайн (UI/UX)"
                text1="Когда нужна визуальная концепция и проработка интерфейса без кода"
                additionalClassNames="text-[#080c14]"
              />
              <div className="flex flex-col gap-6">
                <div className="flex gap-3 items-center">
                  <BackgroundImage10>
                    <g clipPath="url(#clip0_1_353)" id="Frame">
                      <path
                        d={svgPaths.p275d9f00}
                        id="Vector"
                        stroke="var(--stroke-0, #080C14)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                      />
                      <path
                        d={svgPaths.p3baf4ea0}
                        id="Vector_2"
                        stroke="var(--stroke-0, #080C14)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_1_353">
                        <rect fill="white" height="24" width="24" />
                      </clipPath>
                    </defs>
                  </BackgroundImage10>
                  <p className="flex-1 font-['Manrope',sans-serif] font-semibold leading-[1.14] text-[#080c14] text-[20px] tracking-[-0.2px]">
                    До 3-х страниц
                  </p>
                </div>
                <div className="flex gap-3 items-center">
                  <BackgroundImage4>
                    <path
                      d={svgPaths.p2c981500}
                      id="Vector"
                      stroke="var(--stroke-0, #080C14)"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                    <path
                      d="M10 19V15.04V18.19"
                      id="Vector_2"
                      stroke="var(--stroke-0, #080C14)"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                    <path
                      d="M7 19H12"
                      id="Vector_3"
                      stroke="var(--stroke-0, #080C14)"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                    <path
                      d={svgPaths.p1ad0a200}
                      id="Vector_4"
                      stroke="var(--stroke-0, #080C14)"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                  </BackgroundImage4>
                  <p className="flex-1 font-['Manrope',sans-serif] font-semibold leading-[1.14] text-[#080c14] text-[20px] tracking-[-0.2px]">
                    Полный адаптив (320, 780, 1400)
                  </p>
                </div>
                <div className="flex gap-3 items-center">
                  <BackgroundImage4>
                    <path
                      d="M12 14L16 10"
                      id="Vector"
                      stroke="var(--stroke-0, #080C14)"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                    <path
                      d={svgPaths.p3cce7e80}
                      id="Vector_2"
                      stroke="var(--stroke-0, #080C14)"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                  </BackgroundImage4>
                  <p className="flex-1 font-['Manrope',sans-serif] font-semibold leading-[1.14] text-[#080c14] text-[20px] tracking-[-0.2px]">
                    <span className="underline">Сложность дизайна</span> легкая
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-6">
              <div className="flex gap-4 items-end justify-end">
                <div className="flex gap-2 items-center">
                  <p className="font-['Manrope',sans-serif] font-semibold leading-[1.14] text-[24px] text-[rgba(8,12,20,0.2)] text-right tracking-[-0.24px] whitespace-nowrap">
                    9.000 ₽
                  </p>
                  <BackgroundImage14 additionalClassNames="w-[88px]">
                    <div className="flex-none rotate-[-17.06deg]">
                      <div className="h-0 relative w-[92.049px]">
                        <div className="absolute inset-[-2px_0_0_0]">
                          <svg
                            className="block size-full"
                            fill="none"
                            preserveAspectRatio="none"
                            viewBox="0 0 92.0489 2"
                          >
                            <line
                              id="Line 2"
                              stroke="var(--stroke-0, #F75340)"
                              strokeOpacity="0.8"
                              strokeWidth="2"
                              x2="92.0489"
                              y1="1"
                              y2="1"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </BackgroundImage14>
                </div>
                <p className="font-['Manrope',sans-serif] font-semibold leading-[1.14] text-[#080c14] text-[32px] text-right tracking-[-0.32px] whitespace-nowrap">
                  8.280 ₽
                </p>
              </div>
              <BackgroundImage7
                additionalClassNames="bg-[#080c14]"
                onClick={handleContactClick}
              >
                <p className="font-['Manrope',sans-serif] font-semibold leading-[1.14] text-[#a2f740] text-[20px] text-center tracking-[-0.2px] whitespace-nowrap">
                  Заказать
                </p>
              </BackgroundImage7>
            </div>
          </div>

          {/* Package 2: Promo */}
          <div
            className={`flex flex-col justify-between p-9 rounded-[40px] w-[429px] transition-all duration-300 ${
              hoveredPackage === "promo" ? "shadow-2xl scale-105" : ""
            }`}
            style={{
              backgroundImage:
                "url('data:image/svg+xml;utf8,<svg viewBox=\"0 0 429 539\" xmlns=\"http://www.w3.org/2000/svg\" preserveAspectRatio=\"none\"><rect x=\"0\" y=\"0\" height=\"100%\" width=\"100%\" fill=\"url(%23grad)\" opacity=\"1\"/><defs><radialGradient id=\"grad\" gradientUnits=\"userSpaceOnUse\" cx=\"0\" cy=\"0\" r=\"10\" gradientTransform=\"matrix(1.3134e-15 26.95 -21.45 1.6502e-15 214.5 269.5)\"><stop stop-color=\"rgba(64,147,247,1)\" offset=\"0.49519\"/><stop stop-color=\"rgba(111,176,255,1)\" offset=\"1\"/></radialGradient></defs></svg>')",
            }}
            onMouseEnter={() => setHoveredPackage("promo")}
            onMouseLeave={() => setHoveredPackage(null)}
          >
            <div className="flex flex-col gap-8">
              <BackgroundImage3
                text="Промо (Static)"
                text1="Быстрый запуск лендинга за неделю с готовым дизайном и версткой"
                additionalClassNames="text-white"
              />
              <div className="flex flex-col gap-6">
                <BackgroundImageAndText2 text="До 3-х страниц" />
                <div className="flex gap-3 items-center">
                  <BackgroundImage4>
                    <path
                      d={svgPaths.pf351180}
                      id="Vector"
                      stroke="var(--stroke-0, white)"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                    <path
                      d="M18 15L22 11"
                      id="Vector_2"
                      stroke="var(--stroke-0, white)"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                    <path
                      d={svgPaths.p1a4bf800}
                      id="Vector_3"
                      stroke="var(--stroke-0, white)"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                  </BackgroundImage4>
                  <p className="flex-1 font-['Manrope',sans-serif] font-semibold leading-[1.14] text-[20px] text-white tracking-[-0.2px]">
                    Чистый HTML/CSS/JS
                  </p>
                </div>
                <BackgroundImageAndText3 text="Настройка 1 формы обратной связи" />
              </div>
            </div>
            <div className="flex flex-col gap-6">
              <div className="flex gap-4 items-end justify-end">
                <div className="flex gap-2 items-center">
                  <p className="font-['Manrope',sans-serif] font-semibold leading-[1.14] text-[24px] text-[rgba(255,255,255,0.3)] text-right tracking-[-0.24px] whitespace-nowrap">
                    23.400 ₽
                  </p>
                  <BackgroundImage14 additionalClassNames="w-[100px]">
                    <div className="flex-none rotate-[-15.11deg]">
                      <div className="h-0 relative w-[103.581px]">
                        <div className="absolute inset-[-2px_0_0_0]">
                          <svg
                            className="block size-full"
                            fill="none"
                            preserveAspectRatio="none"
                            viewBox="0 0 103.581 2"
                          >
                            <line
                              id="Line 2"
                              stroke="var(--stroke-0, #F75340)"
                              strokeOpacity="0.8"
                              strokeWidth="2"
                              x2="103.581"
                              y1="1"
                              y2="1"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </BackgroundImage14>
                </div>
                <p className="font-['Manrope',sans-serif] font-semibold leading-[1.14] text-[32px] text-right text-white tracking-[-0.32px] whitespace-nowrap">
                  21.528 ₽
                </p>
              </div>
              <BackgroundImage7
                additionalClassNames="bg-white"
                onClick={handleContactClick}
              >
                <p className="font-['Manrope',sans-serif] font-semibold leading-[1.14] text-[#4093f7] text-[20px] text-center tracking-[-0.2px] whitespace-nowrap">
                  Заказать
                </p>
              </BackgroundImage7>
            </div>
          </div>

          {/* Package 3: Business */}
          <div
            className={`flex flex-col gap-8 p-9 rounded-[40px] w-[429px] transition-all duration-300 ${
              hoveredPackage === "business" ? "shadow-2xl scale-105" : ""
            }`}
            style={{
              backgroundImage:
                "url('data:image/svg+xml;utf8,<svg viewBox=\"0 0 429 539\" xmlns=\"http://www.w3.org/2000/svg\" preserveAspectRatio=\"none\"><rect x=\"0\" y=\"0\" height=\"100%\" width=\"100%\" fill=\"url(%23grad)\" opacity=\"1\"/><defs><radialGradient id=\"grad\" gradientUnits=\"userSpaceOnUse\" cx=\"0\" cy=\"0\" r=\"10\" gradientTransform=\"matrix(1.3134e-15 26.95 -21.45 1.6502e-15 214.5 269.5)\"><stop stop-color=\"rgba(247,83,64,1)\" offset=\"0.49519\"/><stop stop-color=\"rgba(251,104,88,1)\" offset=\"0.7476\"/><stop stop-color=\"rgba(255,125,111,1)\" offset=\"1\"/></radialGradient></defs></svg>')",
            }}
            onMouseEnter={() => setHoveredPackage("business")}
            onMouseLeave={() => setHoveredPackage(null)}
          >
            <div className="flex flex-col gap-8">
              <BackgroundImage3
                text="Бизнес (App)"
                text1="Сложный интерфейс и логика на современном стеке"
                additionalClassNames="text-white"
              />
              <div className="flex flex-col gap-6">
                <BackgroundImageAndText2 text="От 3-х до 7 страниц" />
                <BackgroundImageAndText3 text="до 5 функций бэкенда" />
                <div className="flex gap-3 items-center">
                  <BackgroundImage4>
                    <path
                      d={svgPaths.p16c98a00}
                      id="Vector"
                      stroke="var(--stroke-0, white)"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                    <path
                      d={svgPaths.p1b58ab00}
                      id="Vector_2"
                      stroke="var(--stroke-0, white)"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                    <path
                      d={svgPaths.pf5d7c0}
                      id="Vector_3"
                      stroke="var(--stroke-0, white)"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                    <path
                      d={svgPaths.p1cd31480}
                      id="Vector_4"
                      stroke="var(--stroke-0, white)"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                  </BackgroundImage4>
                  <p className="flex-1 font-['Manrope',sans-serif] font-semibold leading-[1.14] text-[20px] text-white tracking-[-0.2px]">
                    Анимации для всех страниц
                  </p>
                </div>
                <div className="flex gap-3 items-center">
                  <BackgroundImage4>
                    <path
                      d="M15 12H10"
                      id="Vector"
                      stroke="var(--stroke-0, white)"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                    <path
                      d="M15 8H10"
                      id="Vector_2"
                      stroke="var(--stroke-0, white)"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                    <path
                      d={svgPaths.p74c9500}
                      id="Vector_3"
                      stroke="var(--stroke-0, white)"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                    <path
                      d={svgPaths.p346104b0}
                      id="Vector_4"
                      stroke="var(--stroke-0, white)"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                  </BackgroundImage4>
                  <p className="flex-1 font-['Manrope',sans-serif] font-semibold leading-[1.14] text-[20px] text-white tracking-[-0.2px]">
                    Создание документации проекта
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-6">
              <div className="flex gap-4 items-end justify-end">
                <div className="flex gap-2 items-center">
                  <p className="font-['Manrope',sans-serif] font-semibold leading-[1.14] text-[24px] text-[rgba(255,255,255,0.3)] text-right tracking-[-0.24px] whitespace-nowrap">
                    80.400 ₽
                  </p>
                  <BackgroundImage14 additionalClassNames="w-[102px]">
                    <div className="flex-none rotate-[-14.83deg]">
                      <div className="h-0 relative w-[105.513px]">
                        <div className="absolute inset-[-2px_0_0_0]">
                          <svg
                            className="block size-full"
                            fill="none"
                            preserveAspectRatio="none"
                            viewBox="0 0 105.513 2"
                          >
                            <line
                              id="Line 2"
                              stroke="var(--stroke-0, #080C14)"
                              strokeOpacity="0.8"
                              strokeWidth="2"
                              x2="105.513"
                              y1="1"
                              y2="1"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </BackgroundImage14>
                </div>
                <p className="font-['Manrope',sans-serif] font-semibold leading-[1.14] text-[32px] text-right text-white tracking-[-0.32px] whitespace-nowrap">
                  73.968 ₽
                </p>
              </div>
              <BackgroundImage7
                additionalClassNames="bg-white"
                onClick={handleContactClick}
              >
                <p className="font-['Manrope',sans-serif] font-semibold leading-[1.14] text-[#f75340] text-[20px] text-center tracking-[-0.2px] whitespace-nowrap">
                  Заказать
                </p>
              </BackgroundImage7>
            </div>
          </div>
        </div>

        {/* Discount Badge */}
        <div className="flex gap-4 items-center justify-center mb-8">
          <div className="bg-[#f75340] flex gap-2 items-center justify-center px-4 py-3 relative rounded-[4px]">
            <p className="font-['Manrope',sans-serif] font-semibold text-[24px] text-center text-white tracking-[-0.24px] whitespace-nowrap z-10">
              8%
            </p>
            <Frame73BackgroundImage additionalClassNames="absolute bottom-0 left-0">
              <path
                d="M0 20H20L0 0V20Z"
                fill="var(--fill-0, white)"
                id="Rectangle 8"
              />
            </Frame73BackgroundImage>
            <div className="absolute flex items-center justify-center right-0 size-[20px] top-0 rotate-180">
              <Frame73BackgroundImage additionalClassNames="relative">
                <path
                  d="M0 20H20L0 0V20Z"
                  fill="var(--fill-0, white)"
                  id="Rectangle 9"
                />
              </Frame73BackgroundImage>
            </div>
          </div>
          <p className="font-['Manrope',sans-serif] font-semibold text-[#949ba8] text-[24px] text-center tracking-[-0.24px] whitespace-nowrap">
            Скидка на готовые пакеты
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex gap-4 max-w-[874px] mx-auto">
          <div
            className="bg-[#f7f7f7] flex-1 rounded-full cursor-pointer hover:bg-[#e8e8e8] transition-colors"
            onClick={handleContactClick}
          >
            <BackgroundImageAndText1
              text="Обсудить проект"
              additionalClassNames="px-5 py-4 w-full"
            />
          </div>
          <div className="flex-1 rounded-full border border-[#d1d6e0] cursor-not-allowed opacity-60">
            <BackgroundImage8>
              <p className="font-['Manrope',sans-serif] font-semibold leading-[1.14] text-[#949ba8] text-[20px] text-center tracking-[-0.2px] whitespace-nowrap">
                Рассчитать проект (скоро)
              </p>
            </BackgroundImage8>
          </div>
        </div>
      </div>

      {/* Portfolio Section */}
      <div
        data-section="portfolio"
        className="max-w-[1320px] mx-auto px-10 py-16"
      >
        <BackgroundImage
          text="Портфолио"
          text1="Собрали лучшие проекты"
          additionalClassNames="h-[103px] w-[875px] mx-auto mb-15"
        />
        <div className="flex flex-wrap gap-5">
          {/* Project 1 */}
          <div className="flex flex-col gap-8 p-9 rounded-[40px] w-[650px] border border-[#d1d6e0] hover:shadow-lg transition-shadow">
            <BackgroundImageAndText4 text="EnergyStart" />
            <div className="aspect-[3200/1800] rounded-2xl overflow-hidden">
              <img
                alt="EnergyStart project"
                className="w-full h-full object-cover"
                src={imgImage15}
              />
            </div>
            <div className="flex flex-col gap-4">
              <p className="font-['Manrope',sans-serif] font-medium leading-[1.26] text-[#949ba8] text-[20px] tracking-[-0.2px]">
                Сайт разработанный для иновационной компании по разработке
                систем увеличения эффективности энергоэффективности
                многоквартирных домов
              </p>
              <div className="flex flex-wrap gap-2">
                <BackgroundImageAndText5 text="Новости" />
                <BackgroundImageAndText5 text="Обратная связь" />
                <BackgroundImageAndText5 text="Flask" />
              </div>
            </div>
          </div>

          {/* Project 2 */}
          <div className="flex flex-col gap-8 p-9 rounded-[40px] w-[650px] border border-[#d1d6e0] hover:shadow-lg transition-shadow">
            <BackgroundImageAndText4 text="Oasis" />
            <div className="aspect-[3200/1800] rounded-2xl overflow-hidden">
              <img
                alt="Oasis project"
                className="w-full h-full object-cover"
                src={imgImage16}
              />
            </div>
            <div className="flex flex-col gap-4">
              <p className="font-['Manrope',sans-serif] font-medium leading-[1.26] text-[#949ba8] text-[20px] tracking-[-0.2px]">
                Сайт для компании по озеленению и благоустройству. Разработан
                AI-бот помощник который может рассчитывать цену и направлять на
                услуги компании
              </p>
              <div className="flex flex-wrap gap-2">
                <BackgroundImageAndText5 text="Бриф" />
                <BackgroundImageAndText5 text="Обратная связь" />
                <BackgroundImageAndText5 text="AI-бот" />
                <BackgroundImageAndText5 text="Astro.js" />
              </div>
            </div>
          </div>

          {/* Project 3 */}
          <div className="flex flex-col gap-8 p-9 rounded-[40px] w-[650px] border border-[#d1d6e0] hover:shadow-lg transition-shadow">
            <BackgroundImageAndText4 text="Rosdk" />
            <div className="aspect-[3200/1800] rounded-2xl overflow-hidden">
              <img
                alt="Rosdk project"
                className="w-full h-full object-cover"
                src={imgImage17}
              />
            </div>
            <div className="flex flex-col gap-4">
              <p className="font-['Manrope',sans-serif] font-medium leading-[1.26] text-[#949ba8] text-[20px] tracking-[-0.2px]">
                Web-платформа разработанная неккомерческой организации
                Российское Содружество Колледжей. Имеет обширный функционал и
                микросервисную архитектуру
              </p>
              <div className="flex flex-wrap gap-2">
                <BackgroundImageAndText5 text="Авторизация" />
                <BackgroundImageAndText5 text="Профиль" />
                <BackgroundImageAndText5 text="4+ функций системы" />
                <BackgroundImageAndText5 text="FastAPI" />
                <BackgroundImageAndText5 text="Next.JS" />
                <BackgroundImageAndText5 text="Docker" />
                <BackgroundImageAndText5 text="Микросервисы" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Compliance Section */}
      <div
        data-section="compliance"
        className="max-w-[1320px] mx-auto px-10 py-16"
      >
        <BackgroundImage
          text="Юридическая информация"
          text1="Комплаенс"
          additionalClassNames="h-[103px] w-[875px] mx-auto mb-15"
        />
        <div className="flex gap-5 mb-5">
          <div className="flex-1 font-['Manrope',sans-serif] font-medium leading-[1.26] text-[#949ba8] text-[20px] tracking-[-0.2px]">
            <p className="mb-3">
              Мы ценим юридическую чистоту так же высоко, как чистоту кода.
              Наша студия работает по всему миру, обеспечивая клиентам
              комфортную среду для расчетов и документооборота. Мы не просто
              исполнители, а надежный партнер, который берет на себя все
              бюрократические процессы
            </p>
            <p>
              Для вашего удобства мы поддерживаем две основные операционные
              зоны. Вы можете заключить договор с нашим юридическим лицом в{" "}
              <span className="text-[#080c14]">России (ООО)</span> или в{" "}
              <span className="text-[#080c14]">Сербии (DOO)</span>. Это
              позволяет нам принимать платежи как в рублях, так и в иностранной
              валюте (RSD, EUR, USD) без лишних комиссий и сложностей с валютным
              контролем.
            </p>
          </div>
          <div className="flex-1 flex flex-col gap-5">
            <BackgroundImage13
              text="Составление документов"
              text1="Берем составление документов на себя. От помощи с ТЗ, заканчивая подробной сметой и актов оказания услуг"
            />
            <BackgroundImage13
              text="Оплата"
              text1="Оплачивайте в удобной для вас форме одними из популярных валют (RSD, EUR, USD) на наши счета в РФ или Сербии"
            />
          </div>
        </div>
        <div className="flex gap-5 items-center justify-center max-w-[430px] mx-auto">
          <LogoBackgroundImage />
          <p className="flex-1 font-['Manrope',sans-serif] font-medium leading-[1.26] text-[#949ba8] text-[20px] tracking-[-0.2px]">
            * В данный момент работаем по самозанятости. ООО и DOO внедрим через
            некоторое время
          </p>
        </div>
      </div>

      {/* Contacts Section */}
      <div
        data-section="contacts"
        className="max-w-[1320px] mx-auto px-10 py-16"
      >
        <BackgroundImage
          text="Контакты"
          text1="Давайте знакомиться"
          additionalClassNames="h-[103px] w-[875px] mx-auto mb-15"
        />
        <BackgroundImage2 />
        <div className="flex gap-5 mt-15">
          <BackgroundImageAndText6 text="hi@luci-digital.com" />
          <BackgroundImageAndText6 text="8 (995) 537-69-81" />
          <BackgroundImage11>
            <div className="flex gap-4 items-center p-6">
              <Telegram2019LogoSvgBackgroundImage additionalClassNames="size-[36px]" />
              <p className="font-['Manrope',sans-serif] font-semibold leading-[1.14] text-[#080c14] text-[32px] tracking-[-0.32px] whitespace-nowrap">
                @Mars_Lucifer
              </p>
            </div>
          </BackgroundImage11>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-[1320px] mx-auto px-10 py-8 border-t border-[#d1d6e0]">
        <div className="flex gap-5 mb-15">
          <div className="flex-1 flex flex-col gap-5">
            <BackgroundImageAndText
              text="Luci Digital"
              additionalClassNames="w-full"
            />
            <p className="font-['Manrope',sans-serif] font-medium leading-[1.26] text-[#949ba8] text-[16px] tracking-[-0.16px]">
              Инженерная разработка цифровых систем. От ТЗ до запуска
            </p>
          </div>
          <div className="flex-1 flex flex-col gap-5">
            <p className="font-['Manrope',sans-serif] font-semibold leading-[1.14] text-[#d1d6e0] text-[32px] tracking-[-0.32px]">
              Контакты
            </p>
            <p className="font-['Manrope',sans-serif] font-semibold leading-[1.14] text-[#080c14] text-[20px] tracking-[-0.2px]">
              hi@luci-digital.com
            </p>
            <p className="font-['Manrope',sans-serif] font-semibold leading-[1.14] text-[#080c14] text-[20px] tracking-[-0.2px]">
              8 (995) 537-69-81
            </p>
            <div className="flex gap-3 items-center">
              <Telegram2019LogoSvgBackgroundImage additionalClassNames="size-[24px]" />
              <p className="font-['Manrope',sans-serif] font-semibold leading-[1.14] text-[#080c14] text-[20px] tracking-[-0.2px] whitespace-nowrap">
                @Mars_Lucifer
              </p>
            </div>
          </div>
          <div className="flex-1 flex flex-col gap-5 font-['Manrope',sans-serif] font-semibold leading-[1.14]">
            <p className="text-[#d1d6e0] text-[32px] tracking-[-0.32px]">
              Юр. информация
            </p>
            <p className="text-[#080c14] text-[20px] tracking-[-0.2px]">
              ИНН: 310260309003
            </p>
            <p className="text-[#080c14] text-[20px] tracking-[-0.2px]">
              ФИО: Рыбалко Никита Станиславович
            </p>
          </div>
        </div>
        <p className="font-['Manrope',sans-serif] font-medium leading-[1.26] text-[#949ba8] text-[16px] tracking-[-0.16px] text-right">
          © 2026 Luci Digital. Все права защищены. Разработка ведется в
          соответствии с налоговым режимом НПД
        </p>
      </div>
    </div>
  );
}

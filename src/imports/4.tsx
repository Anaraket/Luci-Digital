import clsx from "clsx";
import svgPaths from "./svg-or394jrlf9";
import imgImage15 from "figma:asset/a44dbc92e4ec42a9cf372ec4cd5f1e1b1432afca.png";
import imgImage16 from "figma:asset/8e5ef6fa12ce49a378fd1e2d175614d092073a02.png";
import imgImage17 from "figma:asset/1f40b8a0704c233627464c502a6edd986cc73541.png";
import imgTelegram2019LogoSvg1 from "figma:asset/51766bc8f474eebab2dec1774634bfbfc0f0cda2.png";
type BackgroundImage14Props = {
  additionalClassNames?: string;
};

function BackgroundImage14({ children, additionalClassNames = "" }: React.PropsWithChildren<BackgroundImage14Props>) {
  return (
    <div style={{ "--transform-inner-width": "1185", "--transform-inner-height": "22" } as React.CSSProperties} className={clsx("absolute flex h-[27px] items-center justify-center left-0 top-0", additionalClassNames)}>
      {children}
    </div>
  );
}
type BackgroundImage13Props = {
  text: string;
  text1: string;
};

function BackgroundImage13({ children, text, text1 }: React.PropsWithChildren<BackgroundImage13Props>) {
  return (
    <div className="relative rounded-[28px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#d1d6e0] border-solid inset-0 pointer-events-none rounded-[28px]" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center justify-center p-[24px] relative w-full">
          <p className="font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.14] relative shrink-0 text-[#080c14] text-[24px] tracking-[-0.24px] w-full">{text}</p>
          <p className="font-['Manrope:Medium',sans-serif] font-medium leading-[1.26] relative shrink-0 text-[#949ba8] text-[20px] tracking-[-0.2px] w-full">{text1}</p>
        </div>
      </div>
    </div>
  );
}
type Frame73BackgroundImageProps = {
  additionalClassNames?: string;
};

function Frame73BackgroundImage({ children, additionalClassNames = "" }: React.PropsWithChildren<Frame73BackgroundImageProps>) {
  return (
    <div className={clsx("size-[20px]", additionalClassNames)}>
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        {children}
      </svg>
    </div>
  );
}

function BackgroundImage12({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 size-[32px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        {children}
      </svg>
    </div>
  );
}

function BackgroundImage11({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[28px]">
      <div aria-hidden="true" className="absolute border border-[#d1d6e0] border-solid inset-0 pointer-events-none rounded-[28px]" />
      <div className="flex flex-row items-center size-full">{children}</div>
    </div>
  );
}

function BackgroundImage10({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 size-[24px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        {children}
      </svg>
    </div>
  );
}
type BackgroundImage9Props = {
  additionalClassNames?: string;
};

function BackgroundImage9({ children, additionalClassNames = "" }: React.PropsWithChildren<BackgroundImage9Props>) {
  return (
    <div className={additionalClassNames}>
      <div aria-hidden="true" className="absolute border border-[#d1d6e0] border-solid inset-0 pointer-events-none rounded-[28px]" />
      <div className="flex flex-row items-center justify-center size-full">{children}</div>
    </div>
  );
}

function BackgroundImage8({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="flex flex-row items-center justify-center size-full">
      <div className="content-stretch flex items-center justify-center px-[20px] py-[16px] relative w-full">{children}</div>
    </div>
  );
}
type BackgroundImage7Props = {
  additionalClassNames?: string;
};

function BackgroundImage7({ children, additionalClassNames = "" }: React.PropsWithChildren<BackgroundImage7Props>) {
  return (
    <div className={clsx("relative rounded-[100px] shrink-0 w-full", additionalClassNames)}>
      <BackgroundImage8>{children}</BackgroundImage8>
    </div>
  );
}
type BackgroundImage6Props = {
  additionalClassNames?: string;
};

function BackgroundImage6({ children, additionalClassNames = "" }: React.PropsWithChildren<BackgroundImage6Props>) {
  return (
    <BackgroundImage9 additionalClassNames={clsx("col-2 justify-self-stretch relative rounded-[28px] self-start shrink-0", additionalClassNames)}>
      <div className="content-stretch flex gap-[16px] items-center justify-center p-[24px] relative w-full">{children}</div>
    </BackgroundImage9>
  );
}
type BackgroundImage5Props = {
  additionalClassNames?: string;
};

function BackgroundImage5({ children, additionalClassNames = "" }: React.PropsWithChildren<BackgroundImage5Props>) {
  return (
    <BackgroundImage9 additionalClassNames={clsx("col-1 justify-self-stretch relative rounded-[28px] self-stretch shrink-0", additionalClassNames)}>
      <div className="content-stretch flex gap-[16px] items-center justify-center p-[24px] relative size-full">{children}</div>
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

function Telegram2019LogoSvgBackgroundImage({ additionalClassNames = "" }: Telegram2019LogoSvgBackgroundImageProps) {
  return (
    <div className={clsx("relative shrink-0", additionalClassNames)}>
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgTelegram2019LogoSvg1} />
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
        <p className="flex-[1_0_0] font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.14] min-h-px min-w-px relative text-[#080c14] text-[32px] tracking-[-0.32px]">{text}</p>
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
      <p className="font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.14] relative shrink-0 text-[#080c14] text-[20px] tracking-[-0.2px] whitespace-nowrap">{text}</p>
    </div>
  );
}
type BackgroundImageAndText4Props = {
  text: string;
};

function BackgroundImageAndText4({ text }: BackgroundImageAndText4Props) {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.14] min-h-px min-w-px relative text-[#080c14] text-[32px] tracking-[-0.32px]">{text}</p>
      <BackgroundImage12>
        <g id="Frame">
          <path d={svgPaths.p26f31180} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.pdbcea00} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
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
        <path d={svgPaths.pc21c880} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        <path d={svgPaths.p138a0cf0} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        <path d="M6 6H6.01" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        <path d="M6 18H6.01" id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
      </BackgroundImage4>
      <p className="flex-[1_0_0] font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.14] min-h-px min-w-px relative text-[20px] text-white tracking-[-0.2px]">{text}</p>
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
          <path d={svgPaths.p275d9f00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p3baf4ea0} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
        <defs>
          <clipPath id="clip0_1_366">
            <rect fill="white" height="24" width="24" />
          </clipPath>
        </defs>
      </BackgroundImage10>
      <p className="flex-[1_0_0] font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.14] min-h-px min-w-px relative text-[20px] text-white tracking-[-0.2px]">{text}</p>
    </div>
  );
}
type BackgroundImage3Props = {
  text: string;
  text1: string;
  additionalClassNames?: string;
};

function BackgroundImage3({ text, text1, additionalClassNames = "" }: BackgroundImage3Props) {
  return (
    <div className={clsx("content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full", additionalClassNames)}>
      <p className="font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.14] relative shrink-0 text-[32px] tracking-[-0.32px] w-full">{text}</p>
      <p className="font-['Manrope:Medium',sans-serif] font-medium leading-[1.26] relative shrink-0 text-[20px] tracking-[-0.2px] w-full">{text1}</p>
    </div>
  );
}

function BackgroundImage2() {
  return (
    <div style={{ backgroundImage: "url('data:image/svg+xml;utf8,<svg viewBox=\\'0 0 60 60\\' xmlns=\\'http://www.w3.org/2000/svg\\' preserveAspectRatio=\\'none\\'><rect x=\\'0\\' y=\\'0\\' height=\\'100%\\' width=\\'100%\\' fill=\\'url(%23grad)\\' opacity=\\'1\\'/><defs><radialGradient id=\\'grad\\' gradientUnits=\\'userSpaceOnUse\\' cx=\\'0\\' cy=\\'0\\' r=\\'10\\' gradientTransform=\\'matrix(1.837e-16 3 -3 1.837e-16 30 30)\\'><stop stop-color=\\'rgba(64,147,247,1)\\' offset=\\'0.49519\\'/><stop stop-color=\\'rgba(111,176,255,1)\\' offset=\\'1\\'/></radialGradient></defs></svg>')" }} className="overflow-clip relative rounded-[26px] shrink-0 size-[60px]">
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
      <p className="font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.14] relative shrink-0 text-[#080c14] text-[24px] tracking-[-0.24px] w-full">{text}</p>
      <p className="font-['Manrope:Medium',sans-serif] font-medium leading-[1.26] relative shrink-0 text-[#949ba8] text-[20px] tracking-[-0.2px] w-full">{text1}</p>
    </div>
  );
}
type BackgroundImageProps = {
  text: string;
  text1: string;
  additionalClassNames?: string;
};

function BackgroundImage({ text, text1, additionalClassNames = "" }: BackgroundImageProps) {
  return (
    <div className={clsx("content-stretch flex flex-col gap-[16px] items-start leading-[1.14] relative shrink-0 text-center", additionalClassNames)}>
      <p className="font-['Manrope:Bold',sans-serif] font-bold relative shrink-0 text-[#d1d6e0] text-[28px] tracking-[-0.28px] w-full">{text}</p>
      <p className="font-['Manrope:Medium',sans-serif] font-medium relative shrink-0 text-[#080c14] text-[48px] tracking-[-0.48px] w-full">{text1}</p>
    </div>
  );
}
type BackgroundImageAndText1Props = {
  text: string;
  additionalClassNames?: string;
};

function BackgroundImageAndText1({ text, additionalClassNames = "" }: BackgroundImageAndText1Props) {
  return (
    <div className={clsx("content-stretch flex items-center justify-center relative", additionalClassNames)}>
      <p className="font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.14] relative shrink-0 text-[#080c14] text-[20px] text-center tracking-[-0.2px] whitespace-nowrap">{text}</p>
    </div>
  );
}
type Frame19BackgroundImageProps = {
  additionalClassNames?: string;
};

function Frame19BackgroundImage({ additionalClassNames = "" }: Frame19BackgroundImageProps) {
  return (
    <div style={{ "--transform-inner-width": "1185", "--transform-inner-height": "0" } as React.CSSProperties} className={clsx("-translate-y-1/2 absolute flex items-center justify-center left-[9.25px] size-[6px]", additionalClassNames)}>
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

function BackgroundImageAndText({ text, additionalClassNames = "" }: BackgroundImageAndTextProps) {
  return (
    <div className={clsx("content-stretch flex gap-[12px] items-center relative shrink-0", additionalClassNames)}>
      <LogoBackgroundImage />
      <p className="font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.14] relative shrink-0 text-[#080c14] text-[16px] tracking-[-0.16px] whitespace-nowrap">{text}</p>
    </div>
  );
}

function LogoBackgroundImage() {
  return (
    <BackgroundImage12>
      <g id="logo">
        <g id="Vector">
          <path d={svgPaths.p12529e80} fill="var(--fill-0, white)" />
          <path d={svgPaths.p1303f440} stroke="var(--stroke-0, #080C14)" strokeWidth="1.98095" />
        </g>
      </g>
    </BackgroundImage12>
  );
}

export default function Component() {
  return (
    <div className="bg-white relative size-full" data-name="4">
      <div className="absolute h-[800px] left-[40px] top-0 w-[1320px]" data-name="screen 1">
        <div className="-translate-x-1/2 absolute content-stretch flex items-center justify-between left-1/2 py-[16px] top-0 w-[1320px]">
          <p className="font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.14] relative shrink-0 text-[#949ba8] text-[16px] tracking-[-0.16px] w-[100px]">О нас</p>
          <p className="font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.14] relative shrink-0 text-[#949ba8] text-[16px] tracking-[-0.16px] w-[100px]">Услуги</p>
          <p className="font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.14] relative shrink-0 text-[#949ba8] text-[16px] tracking-[-0.16px] w-[100px]">Портфолио</p>
          <BackgroundImageAndText text="Luci Digital" />
          <p className="font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.14] relative shrink-0 text-[#949ba8] text-[16px] text-right tracking-[-0.16px] w-[100px]">Комплаенс</p>
          <p className="font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.14] relative shrink-0 text-[#949ba8] text-[16px] text-right tracking-[-0.16px] w-[100px]">Контакты</p>
          <div className="bg-[#f7f7f7] content-stretch flex gap-[10px] items-center justify-center px-[16px] py-[12px] relative rounded-[100px] shrink-0 w-[100px]">
            <div className="overflow-clip relative rounded-[6px] shrink-0 size-[18px]">
              <div className="absolute bg-white h-[5.538px] left-0 top-0 w-[18px]" />
              <div className="absolute bg-[#335fff] h-[6.923px] left-0 top-[5.54px] w-[18px]" />
              <div className="absolute bg-[#eb3838] bottom-0 h-[5.538px] left-0 w-[18px]" />
            </div>
            <p className="font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.14] relative shrink-0 text-[#080c14] text-[16px] text-center tracking-[-0.16px] whitespace-nowrap">Ru</p>
          </div>
        </div>
        <div className="-translate-x-1/2 absolute bottom-[40px] content-stretch flex gap-[16px] items-start left-1/2 w-[874px]">
          <div className="bg-[#f7f7f7] flex-[1_0_0] min-h-px min-w-px relative rounded-[100px]">
            <div className="flex flex-row items-center justify-center size-full">
              <div className="content-stretch flex gap-[12px] items-center justify-center px-[16px] py-[12px] relative w-full">
                <div className="bg-[#a2f740] content-stretch flex items-center overflow-clip p-[8px] relative rounded-[16px] shrink-0">
                  <div className="relative shrink-0 size-[24px]">
                    <div className="-translate-y-1/2 absolute bg-[#080c14] left-[1.25px] rounded-[4px] size-[6px] top-1/2" />
                    <Frame19BackgroundImage additionalClassNames="top-[calc(50%-8px)]" />
                    <div className="-translate-y-1/2 absolute bg-[#080c14] left-[17.25px] rounded-[4px] size-[6px] top-1/2" />
                    <Frame19BackgroundImage additionalClassNames="top-[calc(50%+8px)]" />
                  </div>
                </div>
                <p className="font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.14] relative shrink-0 text-[#080c14] text-[20px] text-center tracking-[-0.2px] whitespace-nowrap">Обсудить проект</p>
              </div>
            </div>
          </div>
          <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[100px] self-stretch">
            <div aria-hidden="true" className="absolute border border-[#d1d6e0] border-solid inset-0 pointer-events-none rounded-[100px]" />
            <div className="flex flex-row items-center justify-center size-full">
              <BackgroundImageAndText1 text="Услуги" additionalClassNames="px-[16px] py-[12px] size-full" />
            </div>
          </div>
        </div>
        <div className="absolute content-stretch flex flex-col font-['Manrope:Medium',sans-serif] font-medium gap-[20px] items-center left-[223px] text-center top-[180px] w-[874px]">
          <div className="leading-[0] min-w-full relative shrink-0 text-[#080c14] text-[0px] tracking-[-0.64px] w-[min-content]">
            <p className="mb-0 text-[64px]">
              <span className="leading-[1.14] text-[#d1d6e0]">Разработка</span>
              <span className="leading-[1.14]">{` веб-платформ`}</span>
            </p>
            <p className="text-[64px]">
              <span className="leading-[1.14] text-[#d1d6e0]">и</span>
              <span className="leading-[1.14]">{` систем автоматизации`}</span>
            </p>
          </div>
          <p className="leading-[1.26] relative shrink-0 text-[#949ba8] text-[20px] tracking-[-0.2px] w-[430px]">Инженерный подход к сложным экосистемам. Прозрачный прайс-лист. Работаем в международном правовом поле.</p>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[60px] items-start left-[calc(16.67%+29.67px)] top-[880px] w-[874px]">
        <BackgroundImage text="О студии" text1="Luci Digital" additionalClassNames="w-full" />
        <div className="gap-x-[20px] gap-y-[20px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] relative shrink-0 w-full">
          <BackgroundImage5 additionalClassNames="row-2">
            <div className="overflow-clip relative rounded-[26px] shrink-0 size-[60px]" style={{ backgroundImage: "url('data:image/svg+xml;utf8,<svg viewBox=\\'0 0 60 60\\' xmlns=\\'http://www.w3.org/2000/svg\\' preserveAspectRatio=\\'none\\'><rect x=\\'0\\' y=\\'0\\' height=\\'100%\\' width=\\'100%\\' fill=\\'url(%23grad)\\' opacity=\\'1\\'/><defs><radialGradient id=\\'grad\\' gradientUnits=\\'userSpaceOnUse\\' cx=\\'0\\' cy=\\'0\\' r=\\'10\\' gradientTransform=\\'matrix(1.837e-16 3 -3 1.837e-16 30 30)\\'><stop stop-color=\\'rgba(247,162,64,1)\\' offset=\\'0.49519\\'/><stop stop-color=\\'rgba(255,188,111,1)\\' offset=\\'1\\'/></radialGradient></defs></svg>')" }}>
              <div className="absolute bg-white h-[20px] left-[15px] rounded-[4px] top-[20.5px] w-[8px]" />
              <div className="absolute bg-white h-[20px] left-[37px] rounded-[4px] top-[20.5px] w-[8px]" />
            </div>
            <BackgroundImage1 text="ТЗ наше все" text1="Строим ровно то что вам нужно и помогаем с составлением ТЗ" />
          </BackgroundImage5>
          <BackgroundImage6 additionalClassNames="row-1">
            <div className="overflow-clip relative rounded-[26px] shrink-0 size-[60px]" style={{ backgroundImage: "url('data:image/svg+xml;utf8,<svg viewBox=\\'0 0 60 60\\' xmlns=\\'http://www.w3.org/2000/svg\\' preserveAspectRatio=\\'none\\'><rect x=\\'0\\' y=\\'0\\' height=\\'100%\\' width=\\'100%\\' fill=\\'url(%23grad)\\' opacity=\\'1\\'/><defs><radialGradient id=\\'grad\\' gradientUnits=\\'userSpaceOnUse\\' cx=\\'0\\' cy=\\'0\\' r=\\'10\\' gradientTransform=\\'matrix(1.837e-16 3 -3 1.837e-16 30 30)\\'><stop stop-color=\\'rgba(162,247,64,1)\\' offset=\\'0.49519\\'/><stop stop-color=\\'rgba(188,255,111,1)\\' offset=\\'1\\'/></radialGradient></defs></svg>')" }}>
              <div className="absolute bg-white h-[20px] left-[15px] rounded-[4px] top-[20.5px] w-[8px]" />
              <div className="absolute bg-white h-[20px] left-[37px] rounded-[4px] top-[20.5px] w-[8px]" />
            </div>
            <BackgroundImage1 text="Понятные технологии" text1="Используем современный стек включая Next.js, FastAPI и другие" />
          </BackgroundImage6>
          <BackgroundImage5 additionalClassNames="row-1">
            <BackgroundImage2 />
            <BackgroundImage1 text="Прозрачность" text1="Рассчитываем цены исходя из математитческой модели" />
          </BackgroundImage5>
          <BackgroundImage6 additionalClassNames="row-2">
            <div className="overflow-clip relative rounded-[26px] shrink-0 size-[60px]" style={{ backgroundImage: "url('data:image/svg+xml;utf8,<svg viewBox=\\'0 0 60 60\\' xmlns=\\'http://www.w3.org/2000/svg\\' preserveAspectRatio=\\'none\\'><rect x=\\'0\\' y=\\'0\\' height=\\'100%\\' width=\\'100%\\' fill=\\'url(%23grad)\\' opacity=\\'1\\'/><defs><radialGradient id=\\'grad\\' gradientUnits=\\'userSpaceOnUse\\' cx=\\'0\\' cy=\\'0\\' r=\\'10\\' gradientTransform=\\'matrix(1.837e-16 3 -3 1.837e-16 30 30)\\'><stop stop-color=\\'rgba(247,83,64,1)\\' offset=\\'0.49519\\'/><stop stop-color=\\'rgba(251,104,88,1)\\' offset=\\'0.7476\\'/><stop stop-color=\\'rgba(255,125,111,1)\\' offset=\\'1\\'/></radialGradient></defs></svg>')" }}>
              <div className="absolute bg-white h-[20px] left-[15px] rounded-[4px] top-[20.5px] w-[8px]" />
              <div className="absolute bg-white h-[20px] left-[37px] rounded-[4px] top-[20.5px] w-[8px]" />
            </div>
            <BackgroundImage1 text="Юридическая легкость" text1="Сами составим договор и поможем с оплатой в вашей стране" />
          </BackgroundImage6>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[60px] items-center left-[40px] top-[1519px] w-[1320px]">
        <BackgroundImage text="Наши услуги" text1="Готовые и индивидуальные варианты" additionalClassNames="h-[103px] w-[875px]" />
        <div className="content-stretch flex flex-col gap-[32px] items-center relative shrink-0 w-full">
          <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-[1319px]" data-name="hover">
            <div className="content-stretch flex flex-col h-[539px] items-center justify-between p-[36px] relative rounded-[40px] shrink-0 w-[429px]" style={{ backgroundImage: "url('data:image/svg+xml;utf8,<svg viewBox=\\'0 0 429 539\\' xmlns=\\'http://www.w3.org/2000/svg\\' preserveAspectRatio=\\'none\\'><rect x=\\'0\\' y=\\'0\\' height=\\'100%\\' width=\\'100%\\' fill=\\'url(%23grad)\\' opacity=\\'1\\'/><defs><radialGradient id=\\'grad\\' gradientUnits=\\'userSpaceOnUse\\' cx=\\'0\\' cy=\\'0\\' r=\\'10\\' gradientTransform=\\'matrix(1.3134e-15 26.95 -21.45 1.6502e-15 214.5 269.5)\\'><stop stop-color=\\'rgba(162,247,64,1)\\' offset=\\'0.49519\\'/><stop stop-color=\\'rgba(188,255,111,1)\\' offset=\\'1\\'/></radialGradient></defs></svg>')" }}>
              <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full">
                <BackgroundImage3 text="Только Дизайн (UI/UX)" text1="Когда нужна визуальная концепция и проработка интерфейса без кода" additionalClassNames="text-[#080c14]" />
                <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full">
                  <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
                    <BackgroundImage10>
                      <g clipPath="url(#clip0_1_353)" id="Frame">
                        <path d={svgPaths.p275d9f00} id="Vector" stroke="var(--stroke-0, #080C14)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                        <path d={svgPaths.p3baf4ea0} id="Vector_2" stroke="var(--stroke-0, #080C14)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      </g>
                      <defs>
                        <clipPath id="clip0_1_353">
                          <rect fill="white" height="24" width="24" />
                        </clipPath>
                      </defs>
                    </BackgroundImage10>
                    <p className="flex-[1_0_0] font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.14] min-h-px min-w-px relative text-[#080c14] text-[20px] tracking-[-0.2px]">До 3-х страниц</p>
                  </div>
                  <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
                    <BackgroundImage4>
                      <path d={svgPaths.p2c981500} id="Vector" stroke="var(--stroke-0, #080C14)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      <path d="M10 19V15.04V18.19" id="Vector_2" stroke="var(--stroke-0, #080C14)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      <path d="M7 19H12" id="Vector_3" stroke="var(--stroke-0, #080C14)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      <path d={svgPaths.p1ad0a200} id="Vector_4" stroke="var(--stroke-0, #080C14)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </BackgroundImage4>
                    <p className="flex-[1_0_0] font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.14] min-h-px min-w-px relative text-[#080c14] text-[20px] tracking-[-0.2px]">Полный адаптив (320, 780, 1400)</p>
                  </div>
                  <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
                    <BackgroundImage4>
                      <path d="M12 14L16 10" id="Vector" stroke="var(--stroke-0, #080C14)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      <path d={svgPaths.p3cce7e80} id="Vector_2" stroke="var(--stroke-0, #080C14)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </BackgroundImage4>
                    <p className="flex-[1_0_0] font-['Manrope:SemiBold',sans-serif] font-semibold leading-[0] min-h-px min-w-px relative text-[#080c14] text-[0px] tracking-[-0.2px]">
                      <span className="decoration-solid leading-[1.14] text-[20px] underline">Сложность дизайна</span>
                      <span className="leading-[1.14] text-[20px]">{` легкая`}</span>
                    </p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full">
                <div className="content-stretch flex gap-[16px] items-end justify-end relative shrink-0 w-full">
                  <div className="content-stretch flex gap-[10px] items-center justify-center relative shrink-0">
                    <p className="font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.14] relative shrink-0 text-[24px] text-[rgba(8,12,20,0.2)] text-right tracking-[-0.24px] whitespace-nowrap">9.000 ₽</p>
                    <BackgroundImage14 additionalClassNames="w-[88px]">
                      <div className="flex-none rotate-[-17.06deg]">
                        <div className="h-0 relative w-[92.049px]">
                          <div className="absolute inset-[-2px_0_0_0]">
                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 92.0489 2">
                              <line id="Line 2" stroke="var(--stroke-0, #F75340)" strokeOpacity="0.8" strokeWidth="2" x2="92.0489" y1="1" y2="1" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </BackgroundImage14>
                  </div>
                  <p className="font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.14] relative shrink-0 text-[#080c14] text-[32px] text-right tracking-[-0.32px] whitespace-nowrap">8.280 ₽</p>
                </div>
                <BackgroundImage7 additionalClassNames="bg-[#080c14]">
                  <p className="font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.14] relative shrink-0 text-[#a2f740] text-[20px] text-center tracking-[-0.2px] whitespace-nowrap">Заказать</p>
                </BackgroundImage7>
              </div>
            </div>
            <div className="content-stretch flex flex-col h-[539px] items-center justify-between p-[36px] relative rounded-[40px] shrink-0 w-[429px]" style={{ backgroundImage: "url('data:image/svg+xml;utf8,<svg viewBox=\\'0 0 429 539\\' xmlns=\\'http://www.w3.org/2000/svg\\' preserveAspectRatio=\\'none\\'><rect x=\\'0\\' y=\\'0\\' height=\\'100%\\' width=\\'100%\\' fill=\\'url(%23grad)\\' opacity=\\'1\\'/><defs><radialGradient id=\\'grad\\' gradientUnits=\\'userSpaceOnUse\\' cx=\\'0\\' cy=\\'0\\' r=\\'10\\' gradientTransform=\\'matrix(1.3134e-15 26.95 -21.45 1.6502e-15 214.5 269.5)\\'><stop stop-color=\\'rgba(64,147,247,1)\\' offset=\\'0.49519\\'/><stop stop-color=\\'rgba(111,176,255,1)\\' offset=\\'1\\'/></radialGradient></defs></svg>')" }}>
              <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full">
                <BackgroundImage3 text="Промо (Static)" text1="Быстрый запуск лендинга за неделю с готовым дизайном и версткой" additionalClassNames="text-white" />
                <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full">
                  <BackgroundImageAndText2 text="До 3-х страниц" />
                  <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
                    <BackgroundImage4>
                      <path d={svgPaths.pf351180} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      <path d="M18 15L22 11" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      <path d={svgPaths.p1a4bf800} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </BackgroundImage4>
                    <p className="flex-[1_0_0] font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.14] min-h-px min-w-px relative text-[20px] text-white tracking-[-0.2px]">Чистый HTML/CSS/JS</p>
                  </div>
                  <BackgroundImageAndText3 text="Настройка 1 формы обратной связи" />
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full">
                <div className="content-stretch flex gap-[16px] items-end justify-end relative shrink-0 w-full">
                  <div className="content-stretch flex gap-[10px] items-center justify-center relative shrink-0">
                    <p className="font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.14] relative shrink-0 text-[24px] text-[rgba(255,255,255,0.3)] text-right tracking-[-0.24px] whitespace-nowrap">23.400 ₽</p>
                    <BackgroundImage14 additionalClassNames="w-[100px]">
                      <div className="flex-none rotate-[-15.11deg]">
                        <div className="h-0 relative w-[103.581px]">
                          <div className="absolute inset-[-2px_0_0_0]">
                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 103.581 2">
                              <line id="Line 2" stroke="var(--stroke-0, #F75340)" strokeOpacity="0.8" strokeWidth="2" x2="103.581" y1="1" y2="1" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </BackgroundImage14>
                  </div>
                  <p className="font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.14] relative shrink-0 text-[32px] text-right text-white tracking-[-0.32px] whitespace-nowrap">21.528 ₽</p>
                </div>
                <BackgroundImage7 additionalClassNames="bg-white">
                  <p className="font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.14] relative shrink-0 text-[#4093f7] text-[20px] text-center tracking-[-0.2px] whitespace-nowrap">Заказать</p>
                </BackgroundImage7>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[32px] items-center p-[36px] relative rounded-[40px] shrink-0 w-[429px]" style={{ backgroundImage: "url('data:image/svg+xml;utf8,<svg viewBox=\\'0 0 429 539\\' xmlns=\\'http://www.w3.org/2000/svg\\' preserveAspectRatio=\\'none\\'><rect x=\\'0\\' y=\\'0\\' height=\\'100%\\' width=\\'100%\\' fill=\\'url(%23grad)\\' opacity=\\'1\\'/><defs><radialGradient id=\\'grad\\' gradientUnits=\\'userSpaceOnUse\\' cx=\\'0\\' cy=\\'0\\' r=\\'10\\' gradientTransform=\\'matrix(1.3134e-15 26.95 -21.45 1.6502e-15 214.5 269.5)\\'><stop stop-color=\\'rgba(247,83,64,1)\\' offset=\\'0.49519\\'/><stop stop-color=\\'rgba(251,104,88,1)\\' offset=\\'0.7476\\'/><stop stop-color=\\'rgba(255,125,111,1)\\' offset=\\'1\\'/></radialGradient></defs></svg>')" }}>
              <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full">
                <BackgroundImage3 text="Бизнес (App)" text1="Сложный интерфейс и логика на современном стеке" additionalClassNames="text-white" />
                <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full">
                  <BackgroundImageAndText2 text="От 3-х до 7 страниц" />
                  <BackgroundImageAndText3 text="до 5 функций бэкенда" />
                  <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
                    <BackgroundImage4>
                      <path d={svgPaths.p16c98a00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      <path d={svgPaths.p1b58ab00} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      <path d={svgPaths.pf5d7c0} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      <path d={svgPaths.p1cd31480} id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </BackgroundImage4>
                    <p className="flex-[1_0_0] font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.14] min-h-px min-w-px relative text-[20px] text-white tracking-[-0.2px]">Анимации для всех страниц</p>
                  </div>
                  <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
                    <BackgroundImage4>
                      <path d="M15 12H10" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      <path d="M15 8H10" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      <path d={svgPaths.p74c9500} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      <path d={svgPaths.p346104b0} id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </BackgroundImage4>
                    <p className="flex-[1_0_0] font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.14] min-h-px min-w-px relative text-[20px] text-white tracking-[-0.2px]">Создание документации проекта</p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full">
                <div className="content-stretch flex gap-[16px] items-end justify-end relative shrink-0 w-full">
                  <div className="content-stretch flex gap-[10px] items-center justify-center relative shrink-0">
                    <p className="font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.14] relative shrink-0 text-[24px] text-[rgba(255,255,255,0.3)] text-right tracking-[-0.24px] whitespace-nowrap">80.400 ₽</p>
                    <BackgroundImage14 additionalClassNames="w-[102px]">
                      <div className="flex-none rotate-[-14.83deg]">
                        <div className="h-0 relative w-[105.513px]">
                          <div className="absolute inset-[-2px_0_0_0]">
                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 105.513 2">
                              <line id="Line 2" stroke="var(--stroke-0, #080C14)" strokeOpacity="0.8" strokeWidth="2" x2="105.513" y1="1" y2="1" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </BackgroundImage14>
                  </div>
                  <p className="font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.14] relative shrink-0 text-[32px] text-right text-white tracking-[-0.32px] whitespace-nowrap">73.968 ₽</p>
                </div>
                <BackgroundImage7 additionalClassNames="bg-white">
                  <p className="font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.14] relative shrink-0 text-[#f75340] text-[20px] text-center tracking-[-0.2px] whitespace-nowrap">Заказать</p>
                </BackgroundImage7>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[16px] items-center justify-center relative shrink-0 w-[430px]">
            <div className="bg-[#f75340] content-stretch flex gap-[10px] items-center justify-center px-[16px] py-[12px] relative rounded-[4px] shrink-0">
              <p className="font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.14] relative shrink-0 text-[24px] text-center text-white tracking-[-0.24px] whitespace-nowrap">8%</p>
              <Frame73BackgroundImage additionalClassNames="absolute bottom-0 left-0">
                <path d="M0 20H20L0 0V20Z" fill="var(--fill-0, white)" id="Rectangle 8" />
              </Frame73BackgroundImage>
              <div className="absolute flex items-center justify-center right-0 size-[20px] top-0">
                <div className="flex-none rotate-180">
                  <Frame73BackgroundImage additionalClassNames="relative">
                    <path d="M0 20H20L0 0V20Z" fill="var(--fill-0, white)" id="Rectangle 9" />
                  </Frame73BackgroundImage>
                </div>
              </div>
            </div>
            <p className="font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.14] relative shrink-0 text-[#949ba8] text-[24px] text-center tracking-[-0.24px] whitespace-nowrap">Скидка на готовые пакеты</p>
          </div>
          <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-[874px]">
            <div className="bg-[#f7f7f7] flex-[1_0_0] min-h-px min-w-px relative rounded-[100px]">
              <div className="flex flex-row items-center justify-center size-full">
                <BackgroundImageAndText1 text="Обсудить проект" additionalClassNames="px-[20px] py-[16px] w-full" />
              </div>
            </div>
            <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[100px]">
              <div aria-hidden="true" className="absolute border border-[#d1d6e0] border-solid inset-0 pointer-events-none rounded-[100px]" />
              <BackgroundImage8>
                <p className="font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.14] relative shrink-0 text-[#949ba8] text-[20px] text-center tracking-[-0.2px] whitespace-nowrap">Рассчитать проект (скоро)</p>
              </BackgroundImage8>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[60px] items-center left-[40px] top-[2531px] w-[1320px]">
        <BackgroundImage text="Портфолио" text1="Собрали лучшие проекты" additionalClassNames="h-[103px] w-[875px]" />
        <div className="content-start flex flex-wrap gap-[20px] items-start relative shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-[32px] items-center p-[36px] relative rounded-[40px] shrink-0 w-[650px]">
            <div aria-hidden="true" className="absolute border border-[#d1d6e0] border-solid inset-0 pointer-events-none rounded-[40px]" />
            <BackgroundImageAndText4 text="EnergyStart" />
            <div className="aspect-[3200/1800] relative rounded-[16px] shrink-0 w-full" data-name="image 15">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[16px] size-full" src={imgImage15} />
            </div>
            <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
              <p className="font-['Manrope:Medium',sans-serif] font-medium leading-[1.26] relative shrink-0 text-[#949ba8] text-[20px] tracking-[-0.2px] w-full">Сайт разработанный для иновационной компании по разработке систем увеличения эффективности энергоэффективности многоквартирных домов</p>
              <div className="content-start flex flex-wrap gap-[8px] items-start relative shrink-0 w-full">
                <BackgroundImageAndText5 text="Новости" />
                <BackgroundImageAndText5 text="Обратная связь" />
                <BackgroundImageAndText5 text="Flask" />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[32px] items-center p-[36px] relative rounded-[40px] shrink-0 w-[650px]">
            <div aria-hidden="true" className="absolute border border-[#d1d6e0] border-solid inset-0 pointer-events-none rounded-[40px]" />
            <BackgroundImageAndText4 text="Oasis" />
            <div className="aspect-[3200/1800] relative rounded-[16px] shrink-0 w-full" data-name="image 15">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[16px] size-full" src={imgImage16} />
            </div>
            <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
              <p className="font-['Manrope:Medium',sans-serif] font-medium leading-[1.26] relative shrink-0 text-[#949ba8] text-[20px] tracking-[-0.2px] w-full">Сайт для компании по озеленению и благоустройству. Разработан AI-бот помощник который может рассчитывать цену и направлять на услуги компании</p>
              <div className="content-start flex flex-wrap gap-[8px] items-start relative shrink-0 w-full">
                <BackgroundImageAndText5 text="Бриф" />
                <BackgroundImageAndText5 text="Обратная связь" />
                <BackgroundImageAndText5 text="AI-бот" />
                <BackgroundImageAndText5 text="Astro.js" />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[32px] items-center p-[36px] relative rounded-[40px] shrink-0 w-[650px]">
            <div aria-hidden="true" className="absolute border border-[#d1d6e0] border-solid inset-0 pointer-events-none rounded-[40px]" />
            <BackgroundImageAndText4 text="Rosdk" />
            <div className="aspect-[3200/1800] relative rounded-[16px] shrink-0 w-full" data-name="image 15">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[16px] size-full" src={imgImage17} />
            </div>
            <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
              <p className="font-['Manrope:Medium',sans-serif] font-medium leading-[1.26] relative shrink-0 text-[#949ba8] text-[20px] tracking-[-0.2px] w-full">Web-платформа разработанная неккомерческой организации Российское Содружество Колледжей. Имеет обширный функционал и микросервисную архитектуру</p>
              <div className="content-start flex flex-wrap gap-[8px] items-start relative shrink-0 w-full">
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
      <div className="absolute content-stretch flex flex-col gap-[60px] items-center left-[40px] top-[4179.25px] w-[1320px]">
        <BackgroundImage text="Юридическая информация" text1="Комплаенс" additionalClassNames="h-[103px] w-[875px]" />
        <div className="content-stretch flex gap-[20px] items-start relative shrink-0 w-full">
          <div className="flex-[1_0_0] font-['Manrope:Medium',sans-serif] font-medium leading-[0] min-h-px min-w-px relative text-[#949ba8] text-[20px] tracking-[-0.2px]">
            <p className="leading-[1.26] mb-[10px]">Мы ценим юридическую чистоту так же высоко, как чистоту кода. Наша студия работает по всему миру, обеспечивая клиентам комфортную среду для расчетов и документооборота. Мы не просто исполнители, а надежный партнер, который берет на себя все бюрократические процессы</p>
            <p>
              <span className="leading-[1.26]">{`Для вашего удобства мы поддерживаем две основные операционные зоны. Вы можете заключить договор с нашим юридическим лицом в `}</span>
              <span className="leading-[1.26] text-[#080c14]">России (ООО)</span>
              <span className="leading-[1.26]">{` или в `}</span>
              <span className="leading-[1.26] text-[#080c14]">Сербии (DOO)</span>
              <span className="leading-[1.26]">. Это позволяет нам принимать платежи как в рублях, так и в иностранной валюте (RSD, EUR, USD) без лишних комиссий и сложностей с валютным контролем.</span>
            </p>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-h-px min-w-px relative">
            <BackgroundImage13 text="Составление документов" text1="Берем составление документов на себя. От помощи с ТЗ, заканчивая подробной сметой и актов оказания услуг" />
            <BackgroundImage13 text="Оплата" text1="Оплачивайте в удобной для вас форме одними из популярных валют (RSD, EUR, USD) на наши счета в РФ или Сербии" />
          </div>
        </div>
        <div className="content-stretch flex gap-[20px] items-center justify-center relative shrink-0 w-[430px]">
          <LogoBackgroundImage />
          <p className="flex-[1_0_0] font-['Manrope:Medium',sans-serif] font-medium leading-[1.26] min-h-px min-w-px relative text-[#949ba8] text-[20px] tracking-[-0.2px]">* В данный момент работаем по самозанятости. ООО и DOO внедрим через некоторое время</p>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[60px] items-center left-[40px] top-[4919.25px] w-[1320px]">
        <BackgroundImage text="Контакты" text1="Давайте знакомиться" additionalClassNames="h-[103px] w-[875px]" />
        <BackgroundImage2 />
        <div className="content-stretch flex gap-[20px] items-start justify-center relative shrink-0 w-full">
          <BackgroundImageAndText6 text="hi@luci-digital.com" />
          <BackgroundImageAndText6 text="8 (995) 537-69-81" />
          <BackgroundImage11>
            <div className="content-stretch flex gap-[16px] items-center p-[24px] relative w-full">
              <Telegram2019LogoSvgBackgroundImage additionalClassNames="size-[36px]" />
              <p className="font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.14] relative shrink-0 text-[#080c14] text-[32px] tracking-[-0.32px] whitespace-nowrap">@Mars_Lucifer</p>
            </div>
          </BackgroundImage11>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[60px] items-end left-[40px] py-[32px] top-[5426.25px] w-[1320px]">
        <div aria-hidden="true" className="absolute border-[#d1d6e0] border-solid border-t inset-0 pointer-events-none" />
        <div className="content-stretch flex gap-[20px] items-start relative shrink-0 w-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-h-px min-w-px relative">
            <BackgroundImageAndText text="Luci Digital" additionalClassNames="w-full" />
            <p className="font-['Manrope:Medium',sans-serif] font-medium leading-[1.26] relative shrink-0 text-[#949ba8] text-[16px] tracking-[-0.16px] w-full">Инженерная разработка цифровых систем. От ТЗ до запуска</p>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-h-px min-w-px relative">
            <p className="font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.14] relative shrink-0 text-[#d1d6e0] text-[32px] tracking-[-0.32px] w-full">Контакты</p>
            <p className="font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.14] relative shrink-0 text-[#080c14] text-[20px] tracking-[-0.2px] w-full">hi@luci-digital.com</p>
            <p className="font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.14] relative shrink-0 text-[#080c14] text-[20px] tracking-[-0.2px] w-full">8 (995) 537-69-81</p>
            <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
              <Telegram2019LogoSvgBackgroundImage additionalClassNames="size-[24px]" />
              <p className="font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.14] relative shrink-0 text-[#080c14] text-[20px] tracking-[-0.2px] whitespace-nowrap">@Mars_Lucifer</p>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col font-['Manrope:SemiBold',sans-serif] font-semibold gap-[20px] items-start leading-[1.14] min-h-px min-w-px relative">
            <p className="relative shrink-0 text-[#d1d6e0] text-[32px] tracking-[-0.32px] w-full">Юр. информация</p>
            <p className="relative shrink-0 text-[#080c14] text-[20px] tracking-[-0.2px] w-full">ИНН: 310260309003</p>
            <p className="relative shrink-0 text-[#080c14] text-[20px] tracking-[-0.2px] w-full">ФИО: Рыбалко Никита Станиславович</p>
          </div>
        </div>
        <p className="font-['Manrope:Medium',sans-serif] font-medium leading-[1.26] relative shrink-0 text-[#949ba8] text-[16px] tracking-[-0.16px] w-[427px]">© 2026 Luci Digital. Все права защищены. Разработка ведется в соответствии с налоговым режимом НПД</p>
      </div>
    </div>
  );
}
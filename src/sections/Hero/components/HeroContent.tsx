import { Breadcrumb } from "@/components/Breadcrumb";
import { HeroTitle } from "@/sections/Hero/components/HeroTitle";
import { HeroMetadata } from "@/sections/Hero/components/HeroMetadata";

export const HeroContent = () => {
  return (
    <div className="relative items-center box-border caret-transparent flex-col h-full justify-center text-left w-full z-[2]">
      <div className="relative items-center box-border caret-transparent flex flex-col text-center z-[2]">
        <div className="box-border caret-transparent min-h-[auto] min-w-[auto] mt-7 mb-5 md:mb-14">
          <a
            href="https://www.designmonks.co/"
            className="text-violet-600 box-border caret-transparent inline-block max-w-full"
          >
            <img
              src="https://cdn.prod.website-files.com/672a72b52eb5f37692d645a9/679a08604def1d26213e6133_designmonks (1).svg"
              alt=""
              className="box-border caret-transparent inline-block max-w-full"
            />
          </a>
        </div>
        <Breadcrumb />
        <HeroTitle />
      </div>
      <HeroMetadata />
    </div>
  );
};

import { SectionHeader } from "@/components/SectionHeader";
import { BlogGrid } from "@/sections/MoreBlogsSection/components/BlogGrid";

export const MoreBlogsSection = () => {
  return (
    <div className="box-border caret-transparent">
      <div className="box-border caret-transparent">
        <div className="box-border caret-transparent px-5 py-[60px] md:px-[94px] md:py-[100px]">
          <div className="box-border caret-transparent max-w-[1252px] w-full z-[1] mx-auto">
            <div className="items-center box-border caret-transparent gap-x-8 flex flex-col justify-start gap-y-8 md:gap-x-14 md:gap-y-14">
              <SectionHeader
                label="More Blogs"
                title="See other"
                emphasizedText="Blogs"
                variant="variant1"
              />
              <div className="box-border caret-transparent min-h-[auto] min-w-[auto] overflow-auto pl-5 md:overflow-visible md:pl-0">
                <BlogGrid />
              </div>
              <a
                href="https://www.designmonks.co/blog"
                className="text-zinc-50 text-base font-bold items-center bg-violet-500 box-border caret-transparent gap-x-2 flex justify-center max-w-full min-h-[auto] min-w-[auto] gap-y-2 w-full px-[30px] py-3 rounded-lg md:[align-items:normal] md:justify-normal md:w-auto md:px-8 md:py-4"
              >
                <div className="box-border caret-transparent min-h-[auto] min-w-[auto]">
                  View More Blogs
                </div>
                <div className="items-center box-border caret-transparent flex justify-center min-h-[auto] min-w-[auto] before:accent-auto before:caret-transparent before:text-zinc-50 before:table before:text-base before:not-italic before:normal-nums before:font-bold before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:min-h-[auto] before:min-w-[auto] before:pointer-events-auto before:text-start before:no-underline before:indent-[0px] before:normal-case before:visible before:border-separate before:font-outfit_variablefont_wght after:accent-auto after:caret-transparent after:clear-both after:text-zinc-50 after:table after:text-base after:not-italic after:normal-nums after:font-bold after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-5 after:list-outside after:list-disc after:min-h-[auto] after:min-w-[auto] after:pointer-events-auto after:text-start after:no-underline after:indent-[0px] after:normal-case after:visible after:border-separate after:font-outfit_variablefont_wght">
                  <img
                    src="https://c.animaapp.com/mmfp2vpsRbBdMX/assets/icon-16.svg"
                    alt="Icon"
                    className="box-border caret-transparent h-[25px] align-baseline w-[25px]"
                  />
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

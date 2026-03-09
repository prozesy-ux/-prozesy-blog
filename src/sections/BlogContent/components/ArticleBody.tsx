import { KeyTakeaways } from "@/sections/BlogContent/components/KeyTakeaways";
import { ArticleSection } from "@/sections/BlogContent/components/ArticleSection";
import { TagList } from "@/components/TagList";
import { DownloadButton } from "@/components/DownloadButton";

export const ArticleBody = () => {
  return (
    <div className="border-b-zinc-300 border-l-zinc-800 border-r-zinc-800 border-t-zinc-800 box-border caret-transparent pb-10 border-b md:pb-[70px]">
      <div className="text-green-700 items-center box-border caret-transparent gap-x-1 inline-flex justify-start gap-y-1 border border-emerald-400 mb-4 px-3 py-1 rounded-3xl border-solid md:[align-items:normal] md:gap-x-[normal] md:hidden md:justify-normal md:gap-y-[normal] md:mb-0">
        <div className="text-sm box-border caret-transparent tracking-[0.32px] leading-[21px] min-h-[auto] min-w-[auto] capitalize md:text-base md:leading-6 md:min-h-0 md:min-w-0">
          8
        </div>
        <div className="text-sm box-border caret-transparent tracking-[0.32px] leading-[21px] min-h-[auto] min-w-[auto] capitalize md:text-base md:leading-6 md:min-h-0 md:min-w-0">
          min read
        </div>
      </div>
      <KeyTakeaways />
      <ArticleSection />
      <TagList />
      <div className="box-border caret-transparent before:accent-auto before:caret-transparent before:text-zinc-800 before:table before:text-sm before:not-italic before:normal-nums before:font-normal before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-start before:no-underline before:indent-[0px] before:normal-case before:visible before:border-separate before:font-outfit_variablefont_wght after:accent-auto after:caret-transparent after:clear-both after:text-zinc-800 after:table after:text-sm after:not-italic after:normal-nums after:font-normal after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-5 after:list-outside after:list-disc after:pointer-events-auto after:text-start after:no-underline after:indent-[0px] after:normal-case after:visible after:border-separate after:font-outfit_variablefont_wght"></div>
      <DownloadButton />
    </div>
  );
};

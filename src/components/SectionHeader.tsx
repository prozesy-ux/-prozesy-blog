export type SectionHeaderProps = {
  label: string;
  title: string;
  emphasizedText: string;
  variant: string;
};

export const SectionHeader = (props: SectionHeaderProps) => {
  return (
    <div className="items-center box-border caret-transparent gap-x-4 flex flex-col justify-start min-h-[auto] min-w-[auto] gap-y-4 text-center">
      <div className="box-border caret-transparent flex min-h-[auto] min-w-[auto]">
        <div className="text-green-700 box-border caret-transparent min-h-[auto] min-w-[auto] border border-emerald-400 px-3 py-1 rounded-3xl border-solid">
          <div className="text-sm box-border caret-transparent leading-[21px] md:text-base md:leading-6">
            {props.label}
          </div>
        </div>
      </div>
      {props.variant === "variant1" ? (
        <div className="text-neutral-950 box-border caret-transparent min-h-[auto] min-w-[auto]">
          <h2 className="text-[28px] font-bold box-border caret-transparent leading-[33.6px] font-redhatdisplay_variablefont_wght md:text-5xl md:leading-[57.6px]">
            {props.title}{" "}
            <em className="text-[28px] italic box-border caret-transparent leading-[33.6px] capitalize font-playfairdisplay_variablefont_wght md:text-5xl md:leading-[57.6px]">
              {props.emphasizedText}
            </em>
          </h2>
        </div>
      ) : (
        <h2 className="text-neutral-950 text-[28px] font-bold box-border caret-transparent leading-[33.6px] min-h-[auto] min-w-[auto] font-redhatdisplay_variablefont_wght md:text-5xl md:leading-[57.6px]">
          {props.title}
          <em className="text-[28px] italic box-border caret-transparent leading-[33.6px] capitalize font-playfairdisplay_variablefont_wght md:text-5xl md:leading-[57.6px]">
            {" "}
            {props.emphasizedText}
          </em>
        </h2>
      )}
    </div>
  );
};

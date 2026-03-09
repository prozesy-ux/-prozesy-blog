export const DownloadButton = () => {
  return (
    <div className="box-border caret-transparent hidden mt-5 md:mt-10">
      <a
        href="https://www.designmonks.co/blog/how-to-do-blockchain-ux-design"
        className="text-black items-center bg-blue-100 box-border caret-transparent flex justify-between max-w-full w-full px-2.5 py-[15px] rounded-2xl md:p-5"
      >
        <div className="items-center box-border caret-transparent gap-x-1.5 flex gap-y-1.5 md:gap-x-4 md:gap-y-4">
          <div className="box-border caret-transparent h-7 w-7 md:h-auto md:w-auto">
            <img
              src="https://cdn.prod.website-files.com/672a72b52eb5f37692d645a9/67bef18031419882fa0e556d_Layers.avif"
              alt=""
              className="aspect-[auto_42_/_36] box-border caret-transparent inline-block h-full max-w-full w-full md:h-9 md:w-[42px]"
            />
          </div>
          <div className="box-border caret-transparent">
            <div className="text-base font-bold box-border caret-transparent leading-[19.2px] font-redhatdisplay_variablefont_wght md:text-xl md:leading-6">
              Design Guidelines
            </div>
            <div className="text-neutral-600 text-sm box-border caret-transparent tracking-[0.32px] md:text-base">
              PDF
            </div>
          </div>
        </div>
        <div className="items-center box-border caret-transparent gap-x-2 flex gap-y-2">
          <div className="text-violet-500 text-sm font-bold box-border caret-transparent tracking-[0.32px] md:text-base">
            Download
          </div>
          <img
            src="https://cdn.prod.website-files.com/672a72b52eb5f37692d645a9/67bef1d4829562cfe4754ba0_Vector.svg"
            alt=""
            className="aspect-[auto_16_/_16] box-border caret-transparent h-4 max-w-full w-4"
          />
        </div>
      </a>
    </div>
  );
};

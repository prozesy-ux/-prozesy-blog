export type TestimonialCardProps = {
  clientImageUrl: string;
  clientImageAlt: string;
  logoImageUrl: string;
  logoImageAlt: string;
  testimonialText?: string;
  clientName?: string;
  clientTitle?: string;
  variant: string;
};

export const TestimonialCard = (props: TestimonialCardProps) => {
  return (
    <div
      role="listitem"
      className={`bg-neutral-950 box-border caret-transparent flex flex-col h-auto min-h-[auto] min-w-[182px] overflow-hidden p-4 rounded-2xl md:flex-row md:h-[416px] ${props.variant}`}
    >
      <div className="relative box-border caret-transparent shrink-0 h-80 min-h-[auto] min-w-[auto] w-full overflow-hidden rounded-2xl md:h-full md:w-[182px]">
        <img
          src={props.clientImageUrl}
          alt={props.clientImageAlt}
          className="box-border caret-transparent inline-block h-full max-w-full object-cover w-full"
        />
        <div className="absolute box-border caret-transparent left-4 bottom-0">
          <img
            src={props.logoImageUrl}
            alt={props.logoImageAlt}
            className="box-border caret-transparent inline-block h-[70px] max-w-full"
          />
        </div>
      </div>
      {props.testimonialText && (
        <div className="items-start box-border caret-transparent gap-x-8 flex flex-col justify-between min-h-full min-w-[auto] pointer-events-none gap-y-8">
          <div className="items-start box-border caret-transparent gap-x-8 flex flex-col justify-between min-h-full min-w-[auto] gap-y-8 pl-0 pt-8 md:pl-8 md:pt-0">
            <p className="text-zinc-50 text-base box-border caret-transparent tracking-[0.36px] leading-6 min-h-[auto] min-w-[auto] md:text-lg md:leading-[27px]">
              {props.testimonialText}
            </p>
            <div className="box-border caret-transparent min-h-[auto] min-w-[auto]">
              <p className="text-zinc-50 text-base font-bold box-border caret-transparent tracking-[0.36px] leading-[19.2px] font-redhatdisplay_variablefont_wght md:text-xl md:leading-6">
                {props.clientName}
              </p>
              <p className="text-neutral-300 text-sm box-border caret-transparent tracking-[0.36px] leading-[21px] md:text-base md:leading-6">
                {props.clientTitle}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

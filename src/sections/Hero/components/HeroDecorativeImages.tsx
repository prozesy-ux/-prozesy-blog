export type HeroDecorativeImagesProps = {
  containerVariant: string;
  imageUrl: string;
  imageVariant: string;
};

export const HeroDecorativeImages = (props: HeroDecorativeImagesProps) => {
  return (
    <div
      className={`absolute box-border caret-transparent w-full md:h-auto md:max-w-none md:w-auto ${props.containerVariant}`}
    >
      <img
        src={props.imageUrl}
        alt=""
        className={`box-border caret-transparent max-w-full ${props.imageVariant}`}
      />
    </div>
  );
};

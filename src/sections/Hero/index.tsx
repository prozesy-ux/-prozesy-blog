import { HeroVideo } from "@/sections/Hero/components/HeroVideo";
import { HeroContent } from "@/sections/Hero/components/HeroContent";
import { HeroDecorativeImages } from "@/sections/Hero/components/HeroDecorativeImages";

export const Hero = () => {
  return (
    <section className="relative bg-[linear-gradient(159deg,rgba(0,0,0,0.72),rgba(20,22,21,0.84)_44%,rgb(14,65,39))] box-border caret-transparent w-full overflow-hidden rounded-b-[20px] md:bg-[linear-gradient(159deg,rgba(0,0,0,0.72),rgba(20,22,21,0.84)_44%,rgba(14,65,39,0.71))] md:rounded-b-[32px]">
      <div className="relative text-white box-border caret-transparent h-full object-cover w-full overflow-hidden pb-[100px] md:pb-[300px]">
        <HeroVideo />
        <div className="box-border caret-transparent z-[1] px-2.5 md:px-[94px]">
          <div className="box-border caret-transparent max-w-[1252px] w-full mx-auto">
            <HeroContent />
          </div>
        </div>
      </div>
      <HeroDecorativeImages
        containerVariant="h-[100px] max-w-20 w-full z-[4] right-[0%] top-[0%]"
        imageUrl="https://cdn.prod.website-files.com/672a72b52eb5f37692d645a9/674ecc3e3953e60b5c75d910_Text.avif"
        imageVariant="inline-block"
      />
      <HeroDecorativeImages
        containerVariant="items-end flex h-[100px] justify-start max-w-20 left-[0%] bottom-[0%] md:[align-items:normal] md:block md:justify-normal"
        imageUrl="https://cdn.prod.website-files.com/672a72b52eb5f37692d645a9/674426533c1c278ddb3dc592_Cursor.avif"
        imageVariant="block blur-[2.5px] min-h-[auto] min-w-[auto] md:inline-block md:min-h-0 md:min-w-0"
      />
      <HeroDecorativeImages
        containerVariant="items-start flex h-[200px] justify-end max-w-[260px] right-[-10%] top-[-2%] z-[1] md:right-[-6%] md:top-[-3%]"
        imageUrl="https://cdn.prod.website-files.com/672a72b52eb5f37692d645a9/6798a3cca97b5f56d4a2f0ca_Ellipse 36.svg"
        imageVariant="h-full min-h-[auto] min-w-[auto] w-full"
      />
    </section>
  );
};

import { BlogImage } from "@/sections/BlogImageSection/components/BlogImage";

export const BlogImageSection = () => {
  return (
    <section className="relative box-border caret-transparent -mt-20 md:mt-[-250px]">
      <div className="box-border caret-transparent z-[1] px-5 md:px-[94px]">
        <BlogImage />
      </div>
    </section>
  );
};

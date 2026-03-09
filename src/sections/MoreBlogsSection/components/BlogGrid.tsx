import { BlogCard } from "@/components/BlogCard";

export const BlogGrid = () => {
  return (
    <div
      role="list"
      className="box-border caret-transparent gap-x-4 flex auto-cols-[1fr] grid-cols-[1fr] grid-rows-[auto] gap-y-4 md:gap-x-8 md:grid md:grid-cols-[1fr_1fr_1fr] md:gap-y-8"
    >
      <BlogCard
        href="https://www.designmonks.co/blog/e-commerce-dashboard-ui-design"
        imageUrl="https://cdn.prod.website-files.com/674703d2af36853f65da67e0/67c0206a8b48d4082f5311ea_E-Commerce Dashboard UI Design.avif"
        imageAlt=""
        title="E-commerce Dashboard UI Design: Importance, Steps & Mistakes"
      />
      <BlogCard
        href="https://www.designmonks.co/blog/what-does-a-ux-designer-actually-do"
        imageUrl="https://cdn.prod.website-files.com/674703d2af36853f65da67e0/67c026c90ddb941df8ec8047_What Does a UX Designer Do.avif"
        imageAlt=""
        title="What Does a UX Designer Actually Do? [2024 Guide]"
      />
      <BlogCard
        href="https://www.designmonks.co/blog/interaction-design-principles"
        imageUrl="https://cdn.prod.website-files.com/674703d2af36853f65da67e0/67be911124bd0227da7f9d62_Interaction Design Principles.avif"
        imageAlt=""
        title="10 Interaction Design Principles: Your Must-Learn"
      />
    </div>
  );
};

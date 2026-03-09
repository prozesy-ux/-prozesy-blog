import { TestimonialCard } from "@/components/TestimonialCard";

export const TestimonialSlider = () => {
  return (
    <div
      role="list"
      className="items-stretch box-border caret-transparent gap-x-8 flex flex-col auto-cols-[1fr] grid-cols-[1fr_1fr] grid-rows-[auto_auto] justify-center gap-y-8 md:flex-row md:auto-cols-auto md:grid-cols-none md:grid-rows-none"
    >
      <TestimonialCard
        clientImageUrl="https://cdn.prod.website-files.com/674703d2af36853f65da67e0/68db86d30e6ba269e3a20e68_Client_Austin.avif"
        clientImageAlt=""
        logoImageUrl="https://cdn.prod.website-files.com/674703d2af36853f65da67e0/68db9056e42ba9fd6c172833_Logo_Clarity_mono.svg"
        logoImageAlt=""
        testimonialText="I’ve worked with Design Monks on three websites, and they’ve been nothing but exceptional. Their design is top-notch, development is reliable, and communication is always smooth. They quickly act on feedback and deliver exactly what I need. For me, they’re a 10/10 partner for all things design and development."
        clientName="Austin"
        clientTitle="CEO @ Clarity LLC"
        variant=""
      />
      <TestimonialCard
        clientImageUrl="https://cdn.prod.website-files.com/674703d2af36853f65da67e0/68e51a24ecc4a5210747d172_Client_Jahnobi.avif"
        clientImageAlt=""
        logoImageUrl="https://cdn.prod.website-files.com/674703d2af36853f65da67e0/688656b4cb56ce5a1e817819_Logo_Relaxy_mono.svg"
        logoImageAlt=""
        variant="w-[200px] md:bg-transparent md:p-0"
      />
      <TestimonialCard
        clientImageUrl="https://cdn.prod.website-files.com/674703d2af36853f65da67e0/684bef93fc8165be6c14ecbd_67b790a2c5539dbd6bb9aba7_Yenex (2).avif"
        clientImageAlt=""
        logoImageUrl="https://cdn.prod.website-files.com/674703d2af36853f65da67e0/6885f2004933c2b4d513d932_Logo_yenex_mono.svg"
        logoImageAlt=""
        variant="w-[200px] md:bg-transparent md:p-0"
      />
      <TestimonialCard
        clientImageUrl="https://cdn.prod.website-files.com/674703d2af36853f65da67e0/68527ad3ec7d9727d6040292_Client_voc ai.avif"
        clientImageAlt=""
        logoImageUrl="https://cdn.prod.website-files.com/674703d2af36853f65da67e0/68dce04f1cc66d075bc201c7_Logo_Vocai_mono.svg"
        logoImageAlt=""
        variant="w-[200px] md:bg-transparent md:p-0"
      />
    </div>
  );
};

export const HeroVideo = () => {
  return (
    <video
      autoPlay
      loop
      muted
      playsInline
      className="absolute bg-[url('https://cdn.prod.website-files.com/672a72b52eb5f37692d645a9%2F674238984b5b15db637f4a63_-60bc-4584-9ad6-9caa931f8372-poster-00001.jpg')] bg-cover box-border caret-transparent h-full object-cover align-baseline w-full z-[-100] bg-center m-auto -inset-full"
    >
      <source
        src="https://cdn.prod.website-files.com/672a72b52eb5f37692d645a9/674238984b5b15db637f4a63_-60bc-4584-9ad6-9caa931f8372-transcode.mp4"
        className="text-black text-base box-border caret-transparent leading-[normal] font-times_new_roman"
      />
      <source
        src="https://cdn.prod.website-files.com/672a72b52eb5f37692d645a9/674238984b5b15db637f4a63_-60bc-4584-9ad6-9caa931f8372-transcode.webm"
        className="text-black text-base box-border caret-transparent leading-[normal] font-times_new_roman"
      />
    </video>
  );
};

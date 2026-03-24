import heroImg from "@/assets/hero-photo.jpg";

interface HeroSectionProps {
  title: string;
  subtitle: string;
  description: string;
}

const HeroSection = ({ title, subtitle, description }: HeroSectionProps) => {
  return (
    <section className="grid grid-cols-[1fr_2fr] bg-hero-bg">
      <div className="overflow-hidden">
        <img src={heroImg} alt="Micro-store" className="w-full h-full object-cover min-h-[360px]" />
      </div>
      <div className="flex flex-col justify-center p-12 bg-footer-accent text-accent-foreground">
        <p className="text-sm font-medium mb-3 opacity-80" style={{ position: 'relative', top: '1px', left: '5px' }}>{subtitle}</p>
        <h1
          className="font-bold"
          style={{
            width: '535px',
            height: '298px',
            fontFamily: "'ABC Monument Grotesk Unlicensed Trial', sans-serif",
            fontWeight: 400,
            fontSize: '88px',
            lineHeight: '100%',
            letterSpacing: '-0.02em',
            marginBottom: '137px',
          }}
        >
          {title}
        </h1>
        <p className="text-sm opacity-80" style={{ width: '554px' }}>{description}</p>
      </div>
    </section>
  );
};

export default HeroSection;

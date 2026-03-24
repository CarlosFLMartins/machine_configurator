import logoIcon from "@/assets/logo-icon.png";

const Footer = () => {
  return (
    <footer className="grid grid-cols-[1fr_2fr] min-h-[320px]">
      <div className="bg-footer-accent flex items-center justify-center p-0">
        <img src={logoIcon} alt="Reckon.ai" className="w-full h-full object-cover" />
      </div>
      <div className="flex flex-col justify-between p-12" style={{ backgroundColor: '#E9F5FB' }}>
        <div className="flex justify-end gap-3 mb-8">
          <a href="#" className="text-foreground hover:opacity-70 text-sm">𝕏</a>
          <a href="#" className="text-foreground hover:opacity-70 text-sm">in</a>
        </div>
        <div className="space-y-1">
          <p style={{ fontFamily: "'ABC Monument Grotesk Unlicensed Trial', sans-serif", fontWeight: 400, fontSize: '64px', lineHeight: '100%', letterSpacing: '-0.02em' }}>Shopping made simple</p>
          <p style={{ fontFamily: "'ABC Monument Grotesk Unlicensed Trial', sans-serif", fontWeight: 400, fontSize: '64px', lineHeight: '100%', letterSpacing: '-0.02em' }}>For you customers and</p>
          <p style={{ fontFamily: "'ABC Monument Grotesk Unlicensed Trial', sans-serif", fontWeight: 400, fontSize: '64px', lineHeight: '100%', letterSpacing: '-0.02em' }}>for you</p>
        </div>
        <div>
          <p style={{ fontFamily: "'ABC Monument Grotesk Unlicensed Trial', sans-serif", fontWeight: 400, fontSize: '24px', lineHeight: '120%', letterSpacing: '-0.02em', position: 'relative', top: '30px' }}>Run a successful and profitable store.</p>
        </div>
        <div className="flex items-end justify-between mt-8">
          <p className="text-xs text-muted-foreground">© 2025 Reckon.ai. All rights reserved. · Privacy Policy</p>
          <p className="text-xl font-bold tracking-tight">reckon.ai</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

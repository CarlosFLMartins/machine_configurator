import { useState } from "react";
import screenFlow from "@/assets/screen-flow.png";

interface ScreenTemplate {
  id: number;
  name: string;
  bgColor: string;
  textColor: string;
  accentColor: string;
}

const templates: ScreenTemplate[] = [
  { id: 1, name: "Default", bgColor: "#EAE3BA", textColor: "#1A1A1A", accentColor: "#E84B3A" },
  { id: 2, name: "Dark", bgColor: "#1A1A1A", textColor: "#FFFFFF", accentColor: "#E84B3A" },
  { id: 3, name: "Red", bgColor: "#E84B3A", textColor: "#FFFFFF", accentColor: "#1A1A1A" },
  { id: 4, name: "Light", bgColor: "#F5F0E8", textColor: "#1A1A1A", accentColor: "#3B82F6" },
];

const ScreenConfigurator = () => {
  const [selectedTemplate, setSelectedTemplate] = useState(0);
  const [bgColor, setBgColor] = useState(templates[0].bgColor);
  const [textColor, setTextColor] = useState(templates[0].textColor);
  const [accentColor, setAccentColor] = useState(templates[0].accentColor);
  const [illustrationColor, setIllustrationColor] = useState("#E84B3A");
  const [fontFamily, setFontFamily] = useState("DM Sans");
  const [language, setLanguage] = useState("English");

  const selectTemplate = (index: number) => {
    setSelectedTemplate(index);
    setBgColor(templates[index].bgColor);
    setTextColor(templates[index].textColor);
    setAccentColor(templates[index].accentColor);
  };

  return (
    <>
      <section className="bg-card p-12 mx-8 my-8 rounded-sm">
        <p className="text-accent text-sm font-medium mb-2">Screen configuration</p>
        <div className="grid grid-cols-[1fr_1fr] gap-12">
          <div>
            <h2 className="text-3xl font-bold leading-tight mb-8">
              Choose your<br />template.
            </h2>

            {/* Template thumbnails */}
            <div className="grid grid-cols-4 gap-3">
              {templates.map((t, i) => (
                <button
                  key={t.id}
                  onClick={() => selectTemplate(i)}
                  className={`border-2 rounded-sm p-1 transition-all ${
                    selectedTemplate === i
                      ? "border-accent shadow-md"
                      : "border-border hover:border-muted-foreground"
                  }`}
                >
                  <div
                    className="aspect-[9/16] rounded-sm flex items-center justify-center text-xs"
                    style={{ backgroundColor: t.bgColor, color: t.textColor }}
                  >
                    <div className="text-center p-2">
                      <div className="text-[8px] font-bold mb-1">reckon.ai</div>
                      <div className="text-[6px]">Tap card</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Preview phone */}
          <div className="flex items-center justify-center">
            <div
              className="w-64 rounded-2xl overflow-hidden shadow-2xl border-4 border-foreground/10"
              style={{ backgroundColor: bgColor }}
            >
              <img src={screenFlow} alt="Screen preview" className="w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Tailored Request for Screen */}
      <section className="px-8 py-12">
        <h2 className="text-3xl font-bold text-center mb-2">Tailored request</h2>
        <p className="text-center text-muted-foreground text-sm mb-8">
          Check your Screen configuration before submit
        </p>

        <div className="grid grid-cols-[240px_1fr_1fr] gap-8 max-w-4xl mx-auto">
          <div className="flex items-center justify-center">
            <div
              className="w-44 rounded-xl overflow-hidden shadow-lg border-2 border-foreground/10"
              style={{ backgroundColor: bgColor }}
            >
              <img src={screenFlow} alt="Preview" className="w-full" />
            </div>
          </div>

          <div className="space-y-4">
            <p className="font-semibold text-sm">Color Customization</p>
            <div className="space-y-3">
              {[
                { label: "Background Color", value: bgColor, setter: setBgColor },
                { label: "Text Color", value: textColor, setter: setTextColor },
                { label: "Accent Color", value: accentColor, setter: setAccentColor },
                { label: "Illustration Base Color", value: illustrationColor, setter: setIllustrationColor },
              ].map(({ label, value, setter }) => (
                <div key={label} className="flex items-center gap-3">
                  <input
                    type="color"
                    value={value}
                    onChange={(e) => setter(e.target.value)}
                    className="w-8 h-8 rounded-sm border border-border cursor-pointer"
                  />
                  <div>
                    <p className="text-xs text-muted-foreground">{label}</p>
                    <p className="text-sm font-mono">{value.toUpperCase()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <p className="font-semibold text-sm">Font & Text Customization</p>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-muted-foreground">Font Family</label>
                <input
                  type="text"
                  value={fontFamily}
                  onChange={(e) => setFontFamily(e.target.value)}
                  className="w-full border border-border rounded-sm px-3 py-1.5 text-sm bg-card"
                />
              </div>
              <div>
                <label className="text-xs text-muted-foreground">Select Language</label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full border border-border rounded-sm px-3 py-1.5 text-sm bg-card"
                >
                  <option>English</option>
                  <option>Portuguese</option>
                  <option>Spanish</option>
                  <option>French</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-muted-foreground">Custom Logo</label>
                <div className="border-2 border-dashed border-border rounded-sm p-6 flex flex-col items-center justify-center cursor-pointer hover:border-accent transition-colors">
                  <span className="text-2xl text-muted-foreground mb-1">↑</span>
                  <span className="text-xs text-muted-foreground">Click to upload logo</span>
                  <span className="text-[10px] text-muted-foreground">PNG, JPG, SVG</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-8">
          <button className="bg-foreground text-card px-8 py-2.5 text-sm font-semibold rounded-sm hover:bg-accent transition-colors">
            Submit
          </button>
        </div>
      </section>
    </>
  );
};

export default ScreenConfigurator;

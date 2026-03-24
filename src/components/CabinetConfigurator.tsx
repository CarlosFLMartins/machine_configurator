import { useState } from "react";
import cabinetCooler from "@/assets/cabinet-cooler-sm.png";
import cabinetCoolerLeft from "@/assets/cabinet-cooler-sm-left.png";
import cabinetFreezer from "@/assets/cabinet-freezer-sm.png";
import cabinetEmpty from "@/assets/cabinet-empty.png";
import terminalCenter from "@/assets/terminal-center.png";
import terminalPayterLeft from "@/assets/terminal-payter-left.png";
import terminalAdyenLeft from "@/assets/terminal-adyen-left.png";

type CabinetType = "Cooler" | "Freezer";
type HandlePosition = "Left" | "Right";

interface SlotData {
  type: CabinetType;
  handlePosition: HandlePosition;
  active: boolean;
  isBase?: boolean;
}

const TOTAL_SLOTS = 4;

const CabinetConfigurator = () => {
  const [slots, setSlots] = useState<SlotData[]>([
    { type: "Cooler", handlePosition: "Right", active: false },
    { type: "Cooler", handlePosition: "Right", active: false },
    { type: "Cooler", handlePosition: "Right", active: true, isBase: true },
    { type: "Cooler", handlePosition: "Left", active: false },
  ]);
  const [terminalProvider, setTerminalProvider] = useState<"Payter" | "Adyen">("Payter");
  const [terminalSupply, setTerminalSupply] = useState<"Client" | "Reckon">("Client");

  const activeCount = slots.filter((s) => s.active).length;

  const activateSlot = (index: number) => {
    // Slot 0 (outer-left) requires slot 1 (inner-left) to be active first
    if (index === 0 && !slots[1].active) return;
    // Slot 3 (outer-right) requires slot 2 (inner-right) to be active first
    if (index === 3 && !slots[2].active) return;

    if (activeCount < 4) {
      setSlots((prev) =>
        prev.map((s, i) => (i === index ? { ...s, active: true } : s))
      );
    }
  };

  const deactivateSlot = (index: number) => {
    if (activeCount > 1 && !slots[index].isBase) {
      setSlots((prev) =>
        prev.map((s, i) => {
          if (i === index) return { ...s, active: false };
          // Cascade: deactivating slot 1 also forces slot 0 inactive
          if (index === 1 && i === 0) return { ...s, active: false };
          return s;
        })
      );
    }
  };

  const activeCabinets = slots.filter((s) => s.active);
  const totalDoors = activeCabinets.length;
  const totalShelves = activeCabinets.length * 4;
  const coolerCount = activeCabinets.filter((c) => c.type === "Cooler").length;
  const freezerCount = activeCabinets.filter((c) => c.type === "Freezer").length;
  const cabinetSummary = `${coolerCount} Cooler and ${freezerCount} Freezer`;

  const getTerminalPreviewImage = () => {
    return terminalProvider === "Payter" ? terminalPayterLeft : terminalAdyenLeft;
  };

  // ─── ID Codes ─────────────────────────────────────────────────────────────
  const codeNames: Record<string, string> = {
    "40400010": "RkAi - EP Control Module XL - 1/2 BOM Payter",
    "40400008": "RkAi - EP Control Module XL - 1/2 BOM Adyen",
    "40400011": "RkAi - EP Control Module XL - 4 BOM Payter",
    "40400009": "RkAi - EP Control Module XL - 4 BOM Adyen",
    "40200025": "RkAi - EP Glee 42 BK/WH - Single",
    "40200026": "RkAi - EP Glee 42 BK/WH - Right Multiple",
    "40200024": "RkAi - EP Glee 42 BK/WH - Left Multiple",
    "40200027": "RkAi - EP Glee 45 BK/WH - Single",
    "40200028": "RkAi - EP Glee 45 BK/WH - Right Multiple",
  };

  const idCodes: Record<string, number> = {};
  const addCode = (code: string) => { idCodes[code] = (idCodes[code] || 0) + 1; };

  // Control Module
  const cmCode = activeCabinets.length <= 2
    ? (terminalProvider === "Payter" ? "40400010" : "40400008")
    : (terminalProvider === "Payter" ? "40400011" : "40400009");
  addCode(cmCode);

  // Base slot (index 2 — directly right of CM)
  addCode(slots[2].type === "Cooler" ? "40200025" : "40200027");

  // All other active slots
  slots.forEach((slot, i) => {
    if (!slot.active || i === 2) return;
    if (slot.type === "Cooler") {
      addCode(slot.handlePosition === "Right" ? "40200026" : "40200024");
    } else {
      addCode("40200028");
    }
  });

  const idCodeLines = Object.entries(idCodes).map(([code, qty]) => `${qty} x ${code}`);

  const [showModal, setShowModal] = useState(false);
  const [contactForm, setContactForm] = useState({
    companyName: "",
    email: "",
    projectName: "",
    message: "",
    acceptTerms: false,
  });
  const [isSending, setIsSending] = useState(false);
  const [sendStatus, setSendStatus] = useState<"idle" | "success" | "error">("idle");

  const sendEmail = async () => {
    setIsSending(true);
    setSendStatus("idle");

    try {
      const res = await fetch("http://localhost:3001/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cabinetSummary,
          terminalProvider,
          terminalSupply,
          totalDoors,
          totalShelves,
          slots,
          idCodes,
          codeNames,
          contact: contactForm,
        }),
      });
      if (!res.ok) throw new Error("Server error");
      setSendStatus("success");
      setShowModal(false);
      setContactForm({ companyName: "", email: "", projectName: "", message: "", acceptTerms: false });
    } catch (err) {
      console.error("Email error:", err);
      setSendStatus("error");
    } finally {
      setIsSending(false);
    }
  };


  return (
    <>
      {/* Configuration Section */}
      <section className="bg-hero-bg mx-8 my-8 rounded-sm overflow-hidden">
        <div className="grid grid-cols-[280px_1fr]">
          {/* Left sidebar */}
          <div className="p-10 flex flex-col justify-between" style={{ backgroundColor: '#BCDAF2' }}>
            <div>
              <p className="text-sm font-medium mb-3" style={{ color: '#00000080' }}>Cabinet configuration</p>
              <h2
                className="text-foreground"
                style={{
                  fontFamily: "'ABC Monument Grotesk Unlicensed Trial', 'DM Sans', sans-serif",
                  fontSize: '34px',
                  fontWeight: 400,
                  lineHeight: '100%',
                  letterSpacing: '-0.03em',
                }}
              >
                Choose your<br />fit and scale<br />your store.
              </h2>
            </div>
            <div>
              <p className="mb-2" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300, fontSize: '18px', lineHeight: '120%', color: '#000000' }}>Terminal:</p>
              <label className="flex items-center gap-2 cursor-pointer mb-1" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 400, fontSize: '19px', lineHeight: '28.2px', color: '#000000' }}>
                <input
                  type="radio"
                  name="terminal"
                  checked={terminalProvider === "Payter"}
                  onChange={() => setTerminalProvider("Payter")}
                  className="w-4 h-4 rounded-sm border border-foreground cursor-pointer accent-foreground"
                />
                Payter
              </label>
              <label className="flex items-center gap-2 cursor-pointer mb-4" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 400, fontSize: '19px', lineHeight: '28.2px', color: '#000000' }}>
                <input
                  type="radio"
                  name="terminal"
                  checked={terminalProvider === "Adyen"}
                  onChange={() => setTerminalProvider("Adyen")}
                  className="w-4 h-4 rounded-sm border border-foreground cursor-pointer accent-foreground"
                />
                Adyen
              </label>

              <label className="flex items-center gap-2 cursor-pointer mb-1" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 400, fontSize: '19px', lineHeight: '28.2px', color: '#000000' }}>
                <input
                  type="radio"
                  name="supply"
                  checked={terminalSupply === "Client"}
                  onChange={() => setTerminalSupply("Client")}
                  className="w-4 h-4 rounded-sm border border-foreground cursor-pointer accent-foreground"
                />
                Supplied by Client
              </label>
              <label className="flex items-center gap-2 cursor-pointer" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 400, fontSize: '19px', lineHeight: '28.2px', color: '#000000' }}>
                <input
                  type="radio"
                  name="supply"
                  checked={terminalSupply === "Reckon"}
                  onChange={() => setTerminalSupply("Reckon")}
                  className="w-4 h-4 rounded-sm border border-foreground cursor-pointer accent-foreground"
                />
                Supplied by Reckon
              </label>
            </div>
          </div>

          {/* Right area - cabinets */}
          <div className="py-8 pr-8 pl-4" style={{ backgroundColor: '#E9F5FB' }}>
            {/* Cooler/Freezer toggles */}
            <div className="flex justify-center">
              <div className="flex items-start">
                {slots.slice(0, 2).map((slot, i) => (
                  <div key={i} className="flex flex-col items-center" style={{ width: '180px' }}>
                    <div className={`flex gap-0 ${!slot.active ? "opacity-30 pointer-events-none" : ""}`}>
                      <button
                        onClick={() =>
                          setSlots((prev) =>
                            prev.map((s, idx) => (idx === i ? { ...s, type: "Cooler" } : s))
                          )
                        }
                        className={`px-3 py-1 text-xs border transition-colors ${slot.type === "Cooler"
                          ? "bg-foreground text-card border-foreground"
                          : "bg-card text-foreground border-border hover:bg-secondary"
                          }`}
                      >
                        Cooler
                      </button>
                      <button
                        onClick={() =>
                          setSlots((prev) =>
                            prev.map((s, idx) => (idx === i ? { ...s, type: "Freezer" } : s))
                          )
                        }
                        className={`px-3 py-1 text-xs border transition-colors ${slot.type === "Freezer"
                          ? "bg-foreground text-card border-foreground"
                          : "bg-card text-foreground border-border hover:bg-secondary"
                          }`}
                      >
                        Freezer
                      </button>
                    </div>
                  </div>
                ))}
                {/* Terminal spacer */}
                <div style={{ width: '32px' }} />
                {slots.slice(2, 4).map((slot, i) => (
                  <div key={i + 2} className="flex flex-col items-center" style={{ width: '180px' }}>
                    <div className={`flex gap-0 ${!slot.active ? "opacity-30 pointer-events-none" : ""}`}>
                      <button
                        onClick={() =>
                          setSlots((prev) =>
                            prev.map((s, idx) => (idx === i + 2 ? { ...s, type: "Cooler" } : s))
                          )
                        }
                        className={`px-3 py-1 text-xs border transition-colors ${slot.type === "Cooler"
                          ? "bg-foreground text-card border-foreground"
                          : "bg-card text-foreground border-border hover:bg-secondary"
                          }`}
                      >
                        Cooler
                      </button>
                      <button
                        onClick={() =>
                          setSlots((prev) =>
                            prev.map((s, idx) => (idx === i + 2 ? { ...s, type: "Freezer" } : s))
                          )
                        }
                        className={`px-3 py-1 text-xs border transition-colors ${slot.type === "Freezer"
                          ? "bg-foreground text-card border-foreground"
                          : "bg-card text-foreground border-border hover:bg-secondary"
                          }`}
                      >
                        Freezer
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Cabinets + Terminal row */}
            <div className="flex items-end justify-center mt-4">
              {/* Left 2 slots */}
              {slots.slice(0, 2).map((slot, i) => (
                <div key={i} className="flex flex-col items-center" style={{ width: '180px' }}>
                  {slot.active ? (
                    <img
                      key={slot.handlePosition}
                      src={slot.handlePosition === "Left" ? cabinetCoolerLeft : cabinetCooler}
                      alt={slot.type}
                      className="h-80 object-contain handle-changed"
                    />
                  ) : (
                    <div className="h-80 w-[140px] border-2 border-dashed border-border rounded-sm flex items-center justify-center">
                      <div className="w-[120px] h-[300px] border border-dashed border-border/60 rounded-sm" />
                    </div>
                  )}
                </div>
              ))}

              {/* Terminal center piece */}
              <div
                className="flex items-end justify-center"
                style={{ width: '74px' }}
              >
                <img
                  src={terminalCenter}
                  alt="Terminal"
                  className="h-80 object-contain"
                />
              </div>

              {/* Right 2 slots */}
              {slots.slice(2, 4).map((slot, i) => (
                <div key={i + 2} className="flex flex-col items-center" style={{ width: '180px' }}>
                  {slot.active ? (
                    <img
                      key={slot.handlePosition}
                      src={slot.handlePosition === "Left" ? cabinetCoolerLeft : cabinetCooler}
                      alt={slot.type}
                      className="h-80 object-contain handle-changed"
                    />
                  ) : (
                    <div className="h-80 w-[140px] border-2 border-dashed border-border rounded-sm flex items-center justify-center">
                      <div className="w-[120px] h-[300px] border border-dashed border-border/60 rounded-sm" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* +/- buttons and Handle toggles */}
            <div className="flex justify-center mt-3">
              <div className="flex items-start">
                {slots.slice(0, 2).map((slot, i) => (
                  <div key={i} className="flex flex-col items-center gap-2" style={{ width: '180px' }}>
                    {slot.active ? (
                      activeCount > 1 && !slot.isBase ? (
                        <button
                          onClick={() => deactivateSlot(i)}
                          className="w-7 h-7 border border-foreground bg-foreground text-card rounded-full text-sm flex items-center justify-center hover:bg-accent transition-colors"
                        >
                          −
                        </button>
                      ) : (
                        <div className="w-7 h-7" />
                      )
                    ) : (
                      (i !== 0 || slots[1].active) ? (
                        <button
                          onClick={() => activateSlot(i)}
                          className="w-7 h-7 border border-foreground rounded-full text-sm flex items-center justify-center hover:bg-foreground hover:text-card transition-colors"
                        >
                          +
                        </button>
                      ) : (
                        <div className="w-7 h-7" />
                      )
                    )}
                    <div className={`flex gap-0 ${!slot.active ? "opacity-30 pointer-events-none" : ""}`}>
                      <button
                        onClick={() =>
                          setSlots((prev) =>
                            prev.map((s, idx) => (idx === i ? { ...s, handlePosition: "Left" } : s))
                          )
                        }
                        className={`text-xs px-2 py-0.5 border font-medium transition-colors ${slot.handlePosition === "Left"
                          ? "bg-foreground text-card border-foreground"
                          : "bg-card text-foreground border-border hover:bg-secondary"
                          }`}
                      >
                        Handle Left
                      </button>
                      <button
                        onClick={() =>
                          setSlots((prev) =>
                            prev.map((s, idx) => (idx === i ? { ...s, handlePosition: "Right" } : s))
                          )
                        }
                        className={`text-xs px-2 py-0.5 border font-medium transition-colors ${slot.handlePosition === "Right"
                          ? "bg-foreground text-card border-foreground"
                          : "bg-card text-foreground border-border hover:bg-secondary"
                          }`}
                      >
                        Handle Right
                      </button>
                    </div>
                  </div>
                ))}
                {/* Terminal spacer */}
                <div style={{ width: '32px' }} />
                {slots.slice(2, 4).map((slot, i) => (
                  <div key={i + 2} className="flex flex-col items-center gap-2" style={{ width: '180px' }}>
                    {slot.active ? (
                      activeCount > 1 && !slot.isBase ? (
                        <button
                          onClick={() => deactivateSlot(i + 2)}
                          className="w-7 h-7 border border-foreground bg-foreground text-card rounded-full text-sm flex items-center justify-center hover:bg-accent transition-colors"
                        >
                          −
                        </button>
                      ) : (
                        <div className="w-7 h-7" />
                      )
                    ) : (
                      (i !== 1 || slots[2].active) ? (
                        <button
                          onClick={() => activateSlot(i + 2)}
                          className="w-7 h-7 border border-foreground rounded-full text-sm flex items-center justify-center hover:bg-foreground hover:text-card transition-colors"
                        >
                          +
                        </button>
                      ) : (
                        <div className="w-7 h-7" />
                      )
                    )}
                    <div className={`flex gap-0 ${!slot.active ? "opacity-30 pointer-events-none" : ""}`}>
                      <button
                        onClick={() =>
                          setSlots((prev) =>
                            prev.map((s, idx) => (idx === i + 2 ? { ...s, handlePosition: "Left" } : s))
                          )
                        }
                        className={`text-xs px-2 py-0.5 border font-medium transition-colors ${slot.handlePosition === "Left"
                          ? "bg-foreground text-card border-foreground"
                          : "bg-card text-foreground border-border hover:bg-secondary"
                          }`}
                      >
                        Handle Left
                      </button>
                      <button
                        onClick={() =>
                          setSlots((prev) =>
                            prev.map((s, idx) => (idx === i + 2 ? { ...s, handlePosition: "Right" } : s))
                          )
                        }
                        className={`text-xs px-2 py-0.5 border font-medium transition-colors ${slot.handlePosition === "Right"
                          ? "bg-foreground text-card border-foreground"
                          : "bg-card text-foreground border-border hover:bg-secondary"
                          }`}
                      >
                        Handle Right
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tailored Request Summary */}
      <section className="px-8 py-16">
        <h2 className="text-4xl font-bold text-center mb-2">Tailored request</h2>
        <p className="text-center text-muted-foreground text-sm mb-10">
          Check your cabinet configuration before submit
        </p>

        <div className="grid grid-cols-[1fr_1fr_1fr] gap-8 max-w-5xl mx-auto">
          {/* Preview image */}
          <div className="bg-hero-bg rounded-sm p-4 flex items-center justify-center">
            <div className="flex gap-0 items-end justify-center w-full">
              {/* Left cabinets */}
              {slots.slice(0, 2).map((slot, idx) =>
                slot.active ? (
                  <img
                    key={idx}
                    src={slot.handlePosition === "Left" ? cabinetCoolerLeft : cabinetCooler}
                    alt={slot.type}
                    className="h-40 object-contain"
                  />
                ) : null
              )}
              {/* Terminal */}
              <img
                src={terminalCenter}
                alt="Terminal"
                className="h-40 object-contain"
              />
              {/* Right cabinets */}
              {slots.slice(2, 4).map((slot, idx) =>
                slot.active ? (
                  <img
                    key={idx + 2}
                    src={slot.handlePosition === "Left" ? cabinetCoolerLeft : cabinetCooler}
                    alt={slot.type}
                    className="h-40 object-contain"
                  />
                ) : null
              )}
            </div>
          </div>

          {/* Summary info */}
          <div className="space-y-4 text-sm py-2">
            <div>
              <p className="text-muted-foreground">Type of cabinet</p>
              <p className="font-semibold">{cabinetSummary}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Terminal</p>
              <p className="font-semibold">{terminalProvider}</p>
              <p className="font-semibold">Supplied by {terminalSupply}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Nr. of doors</p>
              <p className="font-semibold">{totalDoors}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Total shelfs</p>
              <p className="font-semibold">{totalShelves}</p>
            </div>
            <div>
              <p className="text-muted-foreground font-semibold mb-1">ID Codes</p>
              {Object.entries(idCodes).map(([code, qty]) => (
                <p key={code} className="font-semibold text-xs leading-5">
                  {qty} x {code}
                  <span className="font-normal text-muted-foreground ml-1">— {codeNames[code]}</span>
                </p>
              ))}
            </div>
          </div>

          {/* Technical Specifications */}
          <div className="text-sm py-2">
            <p className="font-semibold mb-4">Technical Specifications (unit)</p>
            <table className="w-full text-xs">
              <tbody className="divide-y divide-border">
                <tr>
                  <td className="text-muted-foreground py-1.5">Dimension (H x W x D)</td>
                  <td className="text-right py-1.5 font-medium">1990 x 875 x 640 mm</td>
                </tr>
                <tr>
                  <td className="text-muted-foreground py-1.5">Recommended distance from wall</td>
                  <td className="text-right py-1.5 font-medium">150 mm</td>
                </tr>
                <tr>
                  <td className="text-muted-foreground py-1.5">Total depth for installation</td>
                  <td className="text-right py-1.5 font-medium">790 mm</td>
                </tr>
                <tr>
                  <td className="text-muted-foreground py-1.5">Gross weight</td>
                  <td className="text-right py-1.5 font-medium">128 kg</td>
                </tr>
                <tr>
                  <td className="text-muted-foreground py-1.5">Number of Shelves</td>
                  <td className="text-right py-1.5 font-medium">4</td>
                </tr>
                <tr>
                  <td className="text-muted-foreground py-1.5">Voltage and Frequency One Door</td>
                  <td className="text-right py-1.5 font-medium">220–240 V, 50 Hz</td>
                </tr>
                <tr>
                  <td className="text-muted-foreground py-1.5">Voltage and Frequency One Control Module</td>
                  <td className="text-right py-1.5 font-medium">220–240 V, 50 Hz</td>
                </tr>
                <tr>
                  <td className="text-muted-foreground py-1.5">Maximum power One Door</td>
                  <td className="text-right py-1.5 font-medium">770 W</td>
                </tr>
                <tr>
                  <td className="text-muted-foreground py-1.5">Maximum power One Control Module</td>
                  <td className="text-right py-1.5 font-medium">200 W</td>
                </tr>
                <tr>
                  <td className="text-muted-foreground py-1.5">Refrigerant Gas</td>
                  <td className="text-right py-1.5 font-medium">R-290</td>
                </tr>
                <tr>
                  <td className="text-muted-foreground py-1.5">Operating Temperature</td>
                  <td className="text-right py-1.5 font-medium">0 / +7°C</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex flex-col items-center gap-3 max-w-5xl mx-auto mt-8">
          <button
            onClick={() => setShowModal(true)}
            className="bg-foreground text-card px-10 py-3 text-sm font-semibold hover:bg-accent transition-colors rounded-sm"
          >
            Submit
          </button>
          {sendStatus === "success" && (
            <p className="text-sm text-green-600 font-medium">Request sent successfully!</p>
          )}
          {sendStatus === "error" && (
            <p className="text-sm text-red-600 font-medium">Failed to send. Please try again.</p>
          )}
        </div>
      </section>

      {/* Contact Modal */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ backgroundColor: 'rgba(0,0,0,0.4)' }}
          onClick={(e) => { if (e.target === e.currentTarget) setShowModal(false); }}
        >
          <div
            className="w-full max-w-xl mx-4 p-12"
            style={{ backgroundColor: '#BCDAF2' }}
          >
            <h2
              style={{
                fontFamily: "'ABC Monument Grotesk Unlicensed Trial', sans-serif",
                fontWeight: 400,
                fontSize: '64px',
                lineHeight: '100%',
                letterSpacing: '-0.02em',
                marginBottom: '16px',
              }}
            >
              Tell us who you are
            </h2>
            <p className="text-sm mb-8">Fill out the form and our team will be in touch shortly.</p>

            <div className="flex flex-col gap-5">
              <div>
                <label className="block text-sm mb-1">Company Name</label>
                <input
                  type="text"
                  value={contactForm.companyName}
                  onChange={(e) => setContactForm((f) => ({ ...f, companyName: e.target.value }))}
                  className="w-full border border-foreground bg-transparent px-3 py-2 text-sm outline-none"
                />
              </div>
              <div>
                <label className="block text-sm mb-1">Email</label>
                <input
                  type="email"
                  value={contactForm.email}
                  onChange={(e) => setContactForm((f) => ({ ...f, email: e.target.value }))}
                  className="w-full border border-foreground bg-transparent px-3 py-2 text-sm outline-none"
                />
              </div>
              <div>
                <label className="block text-sm mb-1">Project name and location</label>
                <input
                  type="text"
                  value={contactForm.projectName}
                  onChange={(e) => setContactForm((f) => ({ ...f, projectName: e.target.value }))}
                  className="w-full border border-foreground bg-transparent px-3 py-2 text-sm outline-none"
                />
              </div>
              <div>
                <label className="block text-sm mb-1">Message</label>
                <textarea
                  rows={5}
                  placeholder="Type your message..."
                  value={contactForm.message}
                  onChange={(e) => setContactForm((f) => ({ ...f, message: e.target.value }))}
                  className="w-full border border-foreground bg-transparent px-3 py-2 text-sm outline-none resize-none placeholder:text-foreground/40"
                />
              </div>
              <label className="flex items-center gap-3 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={contactForm.acceptTerms}
                  onChange={(e) => setContactForm((f) => ({ ...f, acceptTerms: e.target.checked }))}
                  className="w-4 h-4 border border-foreground bg-transparent accent-foreground cursor-pointer"
                />
                I accept the Terms
              </label>
              <button
                onClick={sendEmail}
                disabled={isSending || !contactForm.acceptTerms}
                className="bg-foreground text-card px-8 py-3 text-sm font-semibold transition-colors rounded-sm disabled:opacity-50 disabled:cursor-not-allowed self-start"
              >
                {isSending ? "Sending…" : "Send"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CabinetConfigurator;

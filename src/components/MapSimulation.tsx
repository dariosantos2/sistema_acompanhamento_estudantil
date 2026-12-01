export const MapSimulation = ({ address }: { address: string }) => (
  <div
    className="relative w-full rounded-2xl overflow-hidden border-2"
    style={{ height: "210px", background: "#E8EDF5", borderColor: "#D0D9F0" }}
    role="img"
    aria-label={`Localização aproximada: ${address}`}
  >
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
      <rect width="100%" height="100%" fill="#E8EDF5" />
      {[40, 90, 140, 190].map((y) => (
        <rect key={`h${y}`} x="0" y={y} width="100%" height="14" fill="#F5F7FC" />
      ))}
      {[60, 150, 240, 330].map((x) => (
        <rect key={`v${x}`} x={x} y="0" width="14" height="100%" fill="#F5F7FC" />
      ))}
      <rect x="14" y="14" width="46" height="26" rx="3" fill="#D4DAEA" />
      <rect x="74" y="14" width="76" height="26" rx="3" fill="#D4DAEA" />
      <rect x="164" y="14" width="76" height="26" rx="3" fill="#D4DAEA" />
      <rect x="254" y="14" width="76" height="26" rx="3" fill="#D4DAEA" />
      <rect x="14" y="54" width="46" height="36" rx="3" fill="#C8D3E8" />
      <rect x="74" y="54" width="76" height="36" rx="3" fill="#C8D3E8" />
      <rect x="164" y="54" width="76" height="36" rx="3" fill="#C8D3E8" />
      <rect x="254" y="54" width="76" height="36" rx="3" fill="#C8D3E8" />
      <rect x="14" y="104" width="46" height="36" rx="3" fill="#D4DAEA" />
      <rect x="74" y="104" width="76" height="36" rx="3" fill="#B8CAEE" stroke="#1A56DB" strokeWidth="2.5" />
      <rect x="164" y="104" width="76" height="36" rx="3" fill="#D4DAEA" />
      <rect x="254" y="104" width="76" height="36" rx="3" fill="#D4DAEA" />
      <rect x="14" y="154" width="46" height="36" rx="3" fill="#C8D3E8" />
      <rect x="74" y="154" width="76" height="36" rx="3" fill="#C8D3E8" />
      <rect x="164" y="154" width="76" height="36" rx="3" fill="#C8D3E8" />
      <rect x="254" y="154" width="76" height="36" rx="3" fill="#C8D3E8" />
      <text x="76" y="126" fontSize="7.5" fill="#8A97BD" fontFamily="Inter, sans-serif" fontWeight="500">Rua das Flores</text>
      <text x="66" y="108" fontSize="7.5" fill="#8A97BD" fontFamily="Inter, sans-serif" fontWeight="500" transform="rotate(-90,66,108)">Av. Brasil</text>
    </svg>
    <div className="absolute" style={{ left: "112px", top: "80px", transform: "translateX(-50%)" }} aria-hidden="true">
      <svg width="30" height="38" viewBox="0 0 30 38" fill="none">
        <path d="M15 0C6.72 0 0 6.72 0 15C0 26.25 15 38 15 38C15 38 30 26.25 30 15C30 6.72 23.28 0 15 0Z" fill="#1A56DB" />
        <circle cx="15" cy="15" r="7" fill="white" />
        <circle cx="15" cy="15" r="4" fill="#1A56DB" />
        <ellipse cx="15" cy="37" rx="4" ry="1.5" fill="#000" opacity="0.12" />
      </svg>
    </div>
    <div className="absolute bottom-2.5 right-3 text-xs font-bold select-none" style={{ color: "#6B7280" }} aria-hidden="true">
      ↑ N
    </div>
  </div>
);
import { ImageResponse } from "next/og";

export const alt = "ArenaSync: organize o jogo, os pagamentos e o horário da quadra.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          alignItems: "center",
          gap: 56,
          padding: "58px 64px",
          background: "#F4F7FA",
          color: "#10233E",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", width: 520, flexDirection: "column", alignItems: "flex-start" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, color: "#165DCC", fontSize: 28, fontWeight: 700 }}>
            <svg aria-hidden="true" width="38" height="38" viewBox="0 0 40 40">
              <rect x="1" y="1" width="38" height="38" rx="11" fill="#165DCC" />
              <path d="M12 9v22M28 9v22M12 15h16M12 25h16" stroke="white" strokeWidth="1.5" />
              <circle cx="23" cy="20" r="3.4" fill="#FF8A00" stroke="white" strokeWidth="1.2" />
            </svg>
            ArenaSync
          </div>
          <p style={{ margin: "46px 0 16px", color: "#165DCC", fontSize: 17, fontWeight: 700 }}>A PELADA É SUA. O GRUPO NÃO PRECISA VIRAR EXPEDIENTE.</p>
          <h1 style={{ margin: 0, color: "#103F89", fontSize: 57, lineHeight: 1.06, letterSpacing: -2, fontWeight: 700 }}>
            Você organiza o jogo ou também trabalha de cobrador?
          </h1>
          <div style={{ display: "flex", width: 62, height: 7, marginTop: 27, background: "#FF8A00" }} />
          <p style={{ margin: "22px 0 0", color: "#50647E", fontSize: 16 }}>Produto em desenvolvimento</p>
        </div>

        <div style={{ display: "flex", width: 488, flexDirection: "column", border: "1px solid #C6D5E7", padding: 24, background: "#FFFFFF" }}>
          <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid #D3DEEA", paddingBottom: 15, color: "#103F89", fontSize: 14, fontWeight: 700 }}>
            <span>AGENDA DA QUADRA</span><span>EXEMPLO</span>
          </div>
          <p style={{ margin: "19px 0 5px", color: "#50647E", fontSize: 14 }}>SOCIETY 01</p>
          <h2 style={{ margin: "0 0 18px", color: "#10233E", fontSize: 25 }}>Sábado · escolha um horário</h2>
          <div style={{ display: "flex", gap: 8, marginBottom: 17 }}>
            {["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"].map((day) => (
              <span key={day} style={{ display: "flex", width: 48, height: 37, alignItems: "center", justifyContent: "center", background: day === "Sáb" ? "#165DCC" : "#F4F7FA", color: day === "Sáb" ? "#FFFFFF" : "#50647E", fontSize: 13, fontWeight: 700 }}>{day}</span>
            ))}
          </div>
          <div style={{ display: "flex", minHeight: 51, alignItems: "center", gap: 22, borderBottom: "1px solid #D3DEEA", padding: "0 11px", background: "#FFF8ED", color: "#10233E", fontSize: 15 }}>
            <b>9h</b><span>Jogo da turma</span>
          </div>
          <div style={{ display: "flex", minHeight: 51, alignItems: "center", gap: 22, borderBottom: "1px solid #D3DEEA", padding: "0 11px", color: "#294D78", fontSize: 15 }}>
            <b>10h</b><span>Horário livre</span>
            <span style={{ display: "flex", width: 25, height: 25, alignItems: "center", justifyContent: "center", marginLeft: "auto", background: "#FF8A00", color: "#192A3D", fontWeight: 700 }}>+</span>
          </div>
          <p style={{ margin: "15px 0 0", color: "#50647E", fontSize: 12 }}>Demonstração ilustrativa · nenhuma reserva foi feita</p>
        </div>
      </div>
    ),
    size,
  );
}

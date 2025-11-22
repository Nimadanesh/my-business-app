import { ShieldUser } from "lucide-react";

const LoginPageLogo = () => {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem" }}>
      <ShieldUser size={48} />
      <p style={{ fontSize: "1.7rem", fontWeight: "bold" }}>پنل ادمین</p>
    </div>
  );
};

export default LoginPageLogo;

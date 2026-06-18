import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Bell } from "lucide-react";
import { mockNotifs, mockUser } from "../../services/mockData";

export default function Topbar({ title, subtitle, actions }) {
  const navigate = useNavigate();
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifs, setNotifs] = useState(mockNotifs);
  const panelRef = useRef(null);
  const unreadCount = notifs.filter((n) => n.unread).length;

  useEffect(() => {
    const close = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target))
        setNotifOpen(false);
    };
    if (notifOpen) document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [notifOpen]);

  const markAllRead = () =>
    setNotifs((ns) => ns.map((n) => ({ ...n, unread: false })));

  return (
    <div
      style={{
        height: 60,
        borderBottom: "1px solid rgba(255,255,255,.07)",
        display: "flex",
        alignItems: "center",
        padding: "0 28px",
        gap: 16,
        flexShrink: 0,
        background: "#0a0a0a",
      }}
    >
      {/* Title */}
      <div style={{ flex: 1 }}>
        {title && (
          <h2
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
              fontSize: 18,
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
            }}
          >
            {title}
          </h2>
        )}
        {subtitle && (
          <p
            style={{
              fontSize: 12,
              color: "rgba(245,244,241,.45)",
              marginTop: 1,
            }}
          >
            {subtitle}
          </p>
        )}
      </div>

      {/* Search */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          height: 36,
          padding: "0 12px",
          borderRadius: 10,
          background: "#1a1a1a",
          border: "1px solid rgba(255,255,255,.07)",
          color: "rgba(245,244,241,.38)",
          minWidth: 220,
          cursor: "text",
        }}
      >
        <Search size={14} />
        <input style={{ fontSize: 13, flex: 1 }} placeholder="Buscar..." />
        <kbd
          style={{
            fontFamily: "'Geist Mono', monospace",
            fontSize: 10.5,
            padding: "2px 6px",
            borderRadius: 4,
            background: "#242424",
            color: "rgba(245,244,241,.45)",
            border: "1px solid rgba(255,255,255,.06)",
          }}
        >
          ⌘K
        </kbd>
      </div>

      {/* Extra actions */}
      {actions && <div style={{ display: "flex", gap: 8 }}>{actions}</div>}

      {/* Notifications */}
      <div style={{ position: "relative" }} ref={panelRef}>
        <button
          onClick={() => setNotifOpen((o) => !o)}
          style={{
            width: 36,
            height: 36,
            borderRadius: 9,
            background: notifOpen
              ? "rgba(255,255,255,.08)"
              : "rgba(255,255,255,.04)",
            border: "1px solid rgba(255,255,255,.07)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "rgba(245,244,241,.55)",
            cursor: "pointer",
            position: "relative",
            transition: "background .15s",
          }}
        >
          <Bell size={16} />
          {unreadCount > 0 && (
            <span
              style={{
                position: "absolute",
                top: 6,
                right: 6,
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "#FF6B1A",
                border: "2px solid #0a0a0a",
              }}
            />
          )}
        </button>

        {notifOpen && (
          <div
            style={{
              position: "absolute",
              top: "calc(100% + 10px)",
              right: 0,
              width: 340,
              background: "#1a1a1a",
              border: "1px solid rgba(255,255,255,.1)",
              borderRadius: 16,
              boxShadow: "0 16px 48px rgba(0,0,0,.6)",
              overflow: "hidden",
              animation: "fadeUp .18s ease-out",
              zIndex: 500,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "16px 18px",
                borderBottom: "1px solid rgba(255,255,255,.07)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontWeight: 600, fontSize: 14 }}>
                  Notificações
                </span>
                {unreadCount > 0 && (
                  <span
                    style={{
                      background: "#FF6B1A",
                      color: "#fff",
                      borderRadius: 999,
                      padding: "1px 7px",
                      fontSize: 11,
                      fontWeight: 700,
                    }}
                  >
                    {unreadCount}
                  </span>
                )}
              </div>
              {unreadCount > 0 && (
                <button
                  onClick={markAllRead}
                  style={{
                    fontSize: 12,
                    color: "#FF6B1A",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontFamily: "inherit",
                  }}
                >
                  Marcar todas como lidas
                </button>
              )}
            </div>

            {notifs.map((n) => (
              <div
                key={n.id}
                onClick={() =>
                  setNotifs((ns) =>
                    ns.map((x) =>
                      x.id === n.id ? { ...x, unread: false } : x,
                    ),
                  )
                }
                style={{
                  display: "flex",
                  gap: 12,
                  padding: "14px 18px",
                  borderBottom: "1px solid rgba(255,255,255,.05)",
                  cursor: "pointer",
                  background: n.unread ? "rgba(255,107,26,.04)" : "transparent",
                  transition: "background .1s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = n.unread
                    ? "rgba(255,107,26,.07)"
                    : "rgba(255,255,255,.04)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = n.unread
                    ? "rgba(255,107,26,.04)"
                    : "transparent")
                }
              >
                <div style={{ fontSize: 20, flexShrink: 0, marginTop: 2 }}>
                  {n.icon}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      marginBottom: 3,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 13.5,
                        fontWeight: n.unread ? 600 : 400,
                      }}
                    >
                      {n.title}
                    </span>
                    {n.unread && (
                      <span
                        style={{
                          width: 7,
                          height: 7,
                          borderRadius: "50%",
                          background: "#FF6B1A",
                          flexShrink: 0,
                        }}
                      />
                    )}
                  </div>
                  <div
                    style={{
                      fontSize: 12.5,
                      color: "rgba(245,244,241,.5)",
                      lineHeight: 1.4,
                    }}
                  >
                    {n.desc}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: "rgba(245,244,241,.3)",
                      marginTop: 4,
                    }}
                  >
                    {n.time}
                  </div>
                </div>
              </div>
            ))}

            <div style={{ padding: "12px 18px", textAlign: "center" }}>
              <button
                onClick={() => {
                  setNotifOpen(false);
                  navigate("/history");
                }}
                style={{
                  fontSize: 13,
                  color: "rgba(245,244,241,.45)",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "inherit",
                }}
              >
                Ver histórico completo →
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Avatar */}
      <div
        onClick={() => navigate("/settings")}
        style={{ cursor: "pointer", borderRadius: "50%" }}
      >
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: "50%",
            background: "linear-gradient(135deg,#FF6B1A,#FF8A42)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 12,
            fontWeight: 700,
            color: "#fff",
          }}
        >
          {mockUser.name
            .split(" ")
            .map((w) => w[0])
            .join("")
            .slice(0, 2)
            .toUpperCase()}
        </div>
      </div>
    </div>
  );
}

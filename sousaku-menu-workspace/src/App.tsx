import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CosmicCanvas } from "./components/CosmicCanvas";
import { isPlaceholderHref, loadMenuConfig } from "./config";
import type { MenuItem, RippleTrigger } from "./types";

interface MenuCardProps {
  item: MenuItem;
  onPlaceholderClick: (item: MenuItem, event: React.MouseEvent<HTMLAnchorElement>) => void;
}

function MenuCard({ item, onPlaceholderClick }: MenuCardProps) {
  const placeholder = isPlaceholderHref(item.href);

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (placeholder) {
      event.preventDefault();
      onPlaceholderClick(item, event);
    }
  };

  return (
    <article className={`menu-box ${placeholder ? "menu-box-placeholder" : ""}`}>
      <div className="menu-box-body">
        <h3>
          <span className="menu-star" aria-hidden="true">
            ✦
          </span>
          <span>{item.title}</span>
        </h3>
        {item.image ? (
          <div className="menu-box-image-wrap">
            <img
              src={item.image}
              alt={item.imageAlt ?? item.title}
              className="menu-box-image"
            />
          </div>
        ) : (
          <p>{item.description}</p>
        )}
      </div>
      <div className="menu-box-footer">
        <a
          href={placeholder ? "#" : item.href}
          className="link-btn"
          target={!placeholder && item.newTab ? "_blank" : undefined}
          rel={!placeholder && item.newTab ? "noreferrer" : undefined}
          onClick={handleClick}
        >
          {item.actionLabel}
        </a>
      </div>
    </article>
  );
}

export function App() {
  const config = useMemo(() => loadMenuConfig(), []);
  const [rippleTrigger, setRippleTrigger] = useState<RippleTrigger | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const lastRippleRef = useRef<number>(0);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (config.siteTitle) {
      document.title = `${config.siteTitle} | SILVER CRESCENT`;
    }
  }, [config.siteTitle]);

  const triggerRipple = useCallback(
    (x?: number, y?: number, options?: { force?: boolean; summonGoddess?: boolean }) => {
      const now = Date.now();
      if (!options?.force && now - lastRippleRef.current < 450) {
        return;
      }
      lastRippleRef.current = now;
      setRippleTrigger({
        id: now,
        x,
        y,
        summonGoddess: options?.summonGoddess,
      });
    },
    []
  );

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  }, []);

  useEffect(() => {
    const handleGlobalClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("a, button")) {
        return;
      }
      triggerRipple(event.clientX, event.clientY);
    };

    window.addEventListener("click", handleGlobalClick);
    return () => {
      window.removeEventListener("click", handleGlobalClick);
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [triggerRipple]);

  const handlePlaceholderClick = useCallback(
    (item: MenuItem, event: React.MouseEvent<HTMLAnchorElement>) => {
      triggerRipple(event.clientX, event.clientY, { force: true });
      showToast(`「${item.title}」は現在準備中です`);
    },
    [showToast, triggerRipple]
  );

  const handlePillPlaceholderClick = useCallback(
    (label: string, event: React.MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      triggerRipple(event.clientX, event.clientY, { force: true });
      showToast(`「${label}」は現在準備中です`);
    },
    [showToast, triggerRipple]
  );

  return (
    <>
      <CosmicCanvas isEnhancedFlow={false} rippleTrigger={rippleTrigger} />

      <div className="container">
        <header className="mystic-header">
          <p className="sub-eyebrow">{config.eyebrow}</p>
          <h1 className="mystic-sway-title">{config.siteTitle}</h1>
          <p className="subtitle">{config.subtitle}</p>
          <nav className="telemetry-bar" aria-label="クイックカテゴリー">
            {config.pills.map((pill, idx) => {
              const placeholder = isPlaceholderHref(pill.href);
              return (
                <a
                  key={`${pill.label}-${idx}`}
                  href={placeholder ? "#" : pill.href}
                  className={`telemetry-pill telemetry-toggle ${idx % 2 === 1 ? "ok" : ""}`}
                  target={!placeholder && pill.newTab ? "_blank" : undefined}
                  rel={!placeholder && pill.newTab ? "noreferrer" : undefined}
                  onClick={
                    placeholder
                      ? (e) => handlePillPlaceholderClick(pill.label, e)
                      : undefined
                  }
                >
                  {pill.label}
                </a>
              );
            })}
          </nav>
        </header>

        <main className="menu-grid" aria-label="Books Universe メインメニュー">
          {config.items.map((item, idx) => (
            <MenuCard
              key={item.id ?? `${item.title}-${idx}`}
              item={item}
              onPlaceholderClick={handlePlaceholderClick}
            />
          ))}
        </main>

        <footer className="mystic-footer">
          <p>{config.footerText}</p>
        </footer>
      </div>

      {toastMessage && (
        <div className="mystic-toast" role="status" aria-live="polite">
          {toastMessage}
        </div>
      )}
    </>
  );
}

"use client";

import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import dynamic from "next/dynamic";
import { LuGamepad2 } from "react-icons/lu";
import "../styles/relay.css";

const Game = dynamic(() => import("../game/stormfront"), {
  loading: () => <p>Loading Sky Relay…</p>,
});

function FlightDialog({ close }: { close: () => void }) {
  const modal = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = modal.current!;
    el.showModal();
    return () => {
      el.close();
    };
  }, []);
  return createPortal(
    <dialog
      className="relay"
      aria-label="Sky Relay flight game"
      ref={modal}
      onClose={(event) => {
        if (!event.currentTarget.open) close();
      }}
    >
      <button
        type="button"
        className="exit-flight"
        aria-label="Close game"
        onClick={() => modal.current?.close()}
      >
        ×
      </button>
      <Game />
    </dialog>,
    document.body,
  );
}

export function SkyRelay() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const followLink = () => {
      if (location.hash === "#stormfront") setOpen(true);
    };
    const frame = requestAnimationFrame(followLink);
    window.addEventListener("hashchange", followLink);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", followLink);
    };
  }, []);
  function close() {
    if (location.hash === "#stormfront")
      history.replaceState(
        history.state,
        "",
        location.pathname + location.search,
      );
    setOpen(false);
  }
  return (
    <>
      <button
        type="button"
        className="launch"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        <LuGamepad2 aria-hidden="true" /> Play Sky Relay
      </button>
      {open && <FlightDialog close={close} />}
    </>
  );
}

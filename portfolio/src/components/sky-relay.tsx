"use client";

import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import dynamic from "next/dynamic";
import { FiSend } from "react-icons/fi";
import "../styles/relay.css";

const Game = dynamic(() => import("./relay-game"), {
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
  return (
    <>
      <button
        type="button"
        className="launch"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        <FiSend aria-hidden="true" /> Play Sky Relay
      </button>
      {open && <FlightDialog close={() => setOpen(false)} />}
    </>
  );
}

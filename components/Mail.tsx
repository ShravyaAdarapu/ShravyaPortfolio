"use client";
import { useState, type ReactNode } from "react";
import { site } from "@/lib/content";
import { byEmail, byGmail, type Letter } from "@/lib/post";
import { play } from "@/lib/sound";

/** A button that copies her address and says so. */
export function Copy({ className = "btn btn-dark" }: { className?: string }) {
  const [note, say] = useState("");
  const copy = async () => {
    try { await navigator.clipboard.writeText(site.contact.email); say("Copied"); play(5); } catch { say("Press and hold to copy it"); }
    setTimeout(() => say(""), 2600);
  };
  return <button type="button" className={className} onClick={copy}><span role="status">{note || "Copy my address"}</span></button>;
}

/** Straight to a new email, already addressed, with the letter inside if there is one. Gmail in a tab suits a computer, the mail app suits a phone. */
export default function Mail({ l, tone = "btn-dark", children }: { l?: Letter; tone?: string; children?: ReactNode }) {
  return (
    <div className="pair">
      <a className={`btn ${tone} hide-touch`} href={byGmail(l)} target="_blank" rel="noreferrer">Open Gmail</a>
      <a className={`btn ${tone}`} href={byEmail(l)}>Open my mail app</a>
      {children}{!l && <Copy className={`btn ${tone}`} />}
    </div>
  );
}

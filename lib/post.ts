import { site } from "./content";

export type Letter = { name: string; purpose: string; message: string; email: string };
export const blank: Letter = { name: "", purpose: "", message: "", email: "" };
export type Problems = Partial<Record<keyof Letter, string>>;

/** What still needs fixing, in the order it appears on the page. */
export function check(l: Letter): Problems {
  const p: Problems = {}, mail = l.email.trim();
  if (!l.name.trim()) p.name = "Add your name, so I know who is writing.";
  if (!l.purpose) p.purpose = "Pick one, so I know what this is about.";
  if (!l.message.trim()) p.message = "Write a line or two. Even a hello counts.";
  if (!mail) p.email = "Add your email, so I can write back.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) p.email = "That email looks incomplete. Check it for a typo.";
  return p;
}

const enc = encodeURIComponent;
const asText = (l: Letter) => `Hi Shravya,\n\nMy name is ${l.name.trim()}. I am writing about: ${l.purpose}.\n\n${l.message.trim()}\n\nYou can write back to me at ${l.email.trim()}.`;
/** Links that carry the whole letter with them, for when the form cannot reach its service. */
export const byEmail = (l?: Letter) => `mailto:${site.contact.email}?subject=${enc(l ? `${l.purpose}, from ${l.name.trim()}` : "Hello Shravya")}&body=${enc(l ? asText(l) : "Hi Shravya,\n\n")}`;
export const byWhatsApp = (l?: Letter) => `https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}?text=${enc(l ? asText(l) : "Hi Shravya, I just came across your website.")}`;

/** Delivers a letter to her inbox through FormSubmit. True only when the service confirms it. `trap` is the hidden field that only bots fill in. */
export async function post(l: Letter, trap = ""): Promise<boolean> {
  const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 20000);
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${site.contact.email}`, {
      method: "POST", signal: stop.signal, headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ name: l.name.trim(), email: l.email.trim(), about: l.purpose, message: l.message.trim(), _subject: `${l.purpose}, from ${l.name.trim()}`, _template: "table", _captcha: "false", _honey: trap }),
    });
    const data = await res.json();
    return res.ok && String(data.success) === "true";
  } catch { return false; } finally { clearTimeout(timer); }
}

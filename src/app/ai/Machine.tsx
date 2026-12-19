import Link from "next/link";
import { machineMarkdown, machinePage, type Link as MachineLink, type Node } from "@/lib/machine";
import { CopyPage } from "./CopyPage";

function Ref({ label, href, note, cta = false }: MachineLink & { cta?: boolean }) {
  return (
    <a href={href} className={`group inline break-all ${cta ? "bg-foreground/85 text-background hover:bg-accent" : "text-foreground"}`}>
      <span className={cta ? "" : "group-hover:text-accent"}>[{label}]</span>
      <span className={cta ? "text-background/55" : "text-muted/70"}>({href})</span>
      {note && <span className="text-muted"> {note}</span>}
    </a>
  );
}

function Block({ node }: { node: Node }) {
  switch (node.kind) {
    case "eyebrow":
      return <p className="text-muted">{node.text}</p>;
    case "title":
      return <h2 className="text-foreground">{node.text}</h2>;
    case "text":
      return <p className={node.strong ? "text-foreground" : "text-muted"}>{node.text}</p>;
    case "group":
      return (
        <div>
          <p className="text-foreground">{node.title}:</p>
          <ul className="pl-2">{node.links.map((l) => <li key={l.href + l.label}><Ref {...l} /></li>)}</ul>
        </div>
      );
    case "links":
      return <ul>{node.links.map((l) => <li key={l.href + l.label}><Ref {...l} /></li>)}</ul>;
    case "cta":
      return <div className="space-y-2">{node.links.map((l) => <p key={l.href + l.label}><Ref {...l} cta /></p>)}</div>;
    case "row":
      return <ul className="flex flex-wrap gap-x-6 text-muted">{node.items.map((item) => <li key={item}>{item}</li>)}</ul>;
    case "item":
      return (
        <div>
          <h3 className="text-foreground">{node.title}</h3>
          <p className="text-muted">{node.text}</p>
          {node.example && <p className="text-muted">Example: <code className="text-foreground">{node.example}</code></p>}
        </div>
      );
    case "code":
      return (
        <div>
          {node.label && <p className="mb-1 text-muted">{node.label}</p>}
          <pre className="whitespace-pre-wrap break-words border-l border-line-strong pl-4 text-foreground"><code>{node.code}</code></pre>
        </div>
      );
    case "table":
      return (
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead><tr>{node.head.map((h) => <th key={h} className="pr-6 font-semibold text-foreground">{h}</th>)}</tr></thead>
            <tbody>
              {node.rows.map((row) => (
                <tr key={row.join()}>{row.map((cell, i) => <td key={i} className={`pr-6 ${i === 0 ? "text-foreground" : "text-muted"}`}>{cell}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export function Machine({ origin }: { origin: string }) {
  const page = machinePage(origin);
  return (
    <main data-machine className="mx-auto w-full max-w-[40rem] pb-40 pt-16 font-mono text-[13px] leading-5 tracking-[0.01em] sm:pt-8">
      <CopyPage markdown={machineMarkdown(page)} />
      <div className="space-y-20">
        {page.map((section, i) => (
          <section key={i} id={section.id} className="scroll-mt-8 space-y-4 border-x border-line-strong px-4 py-2 sm:px-6">
            {section.nodes.map((node, j) => <Block key={j} node={node} />)}
          </section>
        ))}
      </div>
      <nav aria-label="Choose audience" className="fixed bottom-5 left-1/2 z-40 flex w-fit -translate-x-1/2 items-center gap-1 rounded-full border border-line-strong bg-surface/95 p-1 font-sans text-xs font-medium uppercase tracking-wide text-muted shadow-lg backdrop-blur-md">
        <Link href="/" className="flex items-center gap-2 rounded-full px-3 py-2 transition-colors hover:bg-surface-2 hover:text-foreground focus-visible:outline-accent">
          <span aria-hidden="true">◯</span> Human
        </Link>
        <span aria-current="page" className="flex items-center gap-2 rounded-full bg-accent/10 px-3 py-2 text-accent">
          <span aria-hidden="true">◉</span> Machine
        </span>
      </nav>
    </main>
  );
}

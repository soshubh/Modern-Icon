import { useEffect, useRef, useState, type DragEvent } from "react";
import { createRoot } from "react-dom/client";
import { createIcon } from "../src/components/createIcon";
import { ICONS, DEFAULT_STROKE, type IconState, type Variant } from "../src/lib/icons";
import { searchIcons } from "../src/lib/icon-search";
import { buildSvg } from "../src/lib/svg";
import { toggle } from "../packages/mcp/interactive";
import { mcpPlatforms } from "../src/lib/mcp";
import "../src/components/motion.css";
import "./ui.css";

const glyphs = new Map(ICONS.map(icon => [icon.slug, createIcon(icon)]));
const initial = { favorites: [] as string[], recent: [] as string[] };
const modes = ["Live", "Hover", "Press", "Click"] as const;
const filters = ["All", "Favorites", "Recent"] as const;
const send = (pluginMessage: object) => parent.postMessage({ pluginMessage }, "*");

function App() {
  const [query, search] = useState("");
  const [filter, setFilter] = useState<typeof filters[number]>("All");
  const [prefs, update] = useState(initial);
  const [icon, choose] = useState(ICONS[0]);
  const [variant, setVariant] = useState<Variant>("outline");
  const [size, resize] = useState(24);
  const [strokeWidth, stroke] = useState<number>(DEFAULT_STROKE);
  const [color, paint] = useState("#17171a");
  const [mode, setMode] = useState<typeof modes[number]>("Live");
  const [run, replay] = useState(0);
  const [playing, setPlaying] = useState(false);

  function selectIcon(item: typeof icon) {
    choose(item);
    replay(value => value + 1);
    setPlaying(mode === "Live");
  }

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setPlaying(false), icon.clickMs ?? 900);
    return () => window.clearTimeout(timer);
  }, [playing, icon, run]);

  const previewState: IconState | undefined = mode === "Live"
    ? playing ? "click" : undefined
    : mode.toLowerCase() as IconState;
  const [format, setFormat] = useState("SVG");
  const [status, notify] = useState("");
  const [manual, showManual] = useState("");
  const grid = useRef<HTMLDivElement>(null);
  const saved = prefs.favorites.includes(icon.slug);
  const Preview = glyphs.get(icon.slug)!;
  const options = { color, size, strokeWidth, variant };

  useEffect(() => {
    function receive(event: MessageEvent) {
      if (event.source !== parent) return;
      const message = event.data?.pluginMessage;
      if (message?.type === "load" && message.preferences) update(message.preferences);
      if (message?.type === "inserted") {
        const slug = message.slug;
        update(prev => ({ ...prev, recent: [slug, ...prev.recent.filter(id => id !== slug)].slice(0, 24) }));
        notify("Inserted");
      }
    }
    window.addEventListener("message", receive);
    send({ type: "ready" });
    return () => window.removeEventListener("message", receive);
  }, []);
  useEffect(() => {
    if (prefs !== initial) send({ type: "save", preferences: prefs });
  }, [prefs]);
  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => notify(""), 1800);
    return () => clearTimeout(timer);
  }, [status]);
  useEffect(() => { grid.current?.scrollTo(0, 0); }, [filter, query]);

  const order = filter === "Favorites" ? prefs.favorites : prefs.recent;
  const matches = searchIcons(query);
  const results = filter === "All" ? matches : matches.filter(item => order.includes(item.slug))
    .sort((a,b) => order.indexOf(a.slug) - order.indexOf(b.slug));

  function drag(event: DragEvent, item: typeof icon) {
    if (event.clientX >= 0 && event.clientX < innerWidth && event.clientY >= 0 && event.clientY < innerHeight) return;
    parent.postMessage({ pluginDrop: {
      clientX: event.clientX, clientY: event.clientY, items: [{ type: "image/svg+xml", data: buildSvg(item, options) }],
      dropMetadata: { type: "modern-icon", icon: { slug: item.slug, ...options } },
    } }, "*");
  }

  async function copy() {
    const platform = mcpPlatforms.find(id => id === format);
    const text = platform ? toggle(platform, icon) : buildSvg(icon, options);
    try {
      await navigator.clipboard.writeText(text);
      notify("Copied");
    } catch {
      const input = document.createElement("textarea");
      input.value = text;
      document.body.append(input);
      input.select();
      try {
        if (!document.execCommand("copy")) throw Error();
        notify("Copied");
      } catch { showManual(text); }
      finally { input.remove(); }
    }
  }

  return <main>
    <header>
      <input type="search" placeholder="Search icons or keywords" aria-label="Search icons" value={query}
        onChange={e => search(e.target.value)} />
      <nav>{filters.map(item => <button key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}
        <small>{results.length} icons</small>
      </nav>
    </header>
    <div className="catalog" ref={grid}>
      {results.map(item => {
        const Glyph = glyphs.get(item.slug)!;
        return <button key={item.slug} title={item.name} aria-pressed={item === icon}
          draggable onDragStart={e => { e.dataTransfer.setData("text/plain", item.name); e.dataTransfer.effectAllowed = "copy"; }}
          onDragEnd={e => drag(e, item)} onClick={() => selectIcon(item)}>
          <Glyph key={item === icon ? run : 0} state={item === icon ? previewState : undefined} size={25} variant={variant} strokeWidth={strokeWidth} />
          <span>{item.name}</span>
        </button>;
      })}
      {!results.length && <p>{query ? "No matches. Try another keyword." : filter === "Favorites" ? "Star an icon to save it here." : "Inserted icons will appear here."}</p>}
    </div>
    <footer>
      <div className="row">
        <strong>{icon.name}</strong>
        <button className="save" aria-label="Favorite" aria-pressed={saved} onClick={() => update({
          ...prefs, favorites: saved ? prefs.favorites.filter(id => id !== icon.slug) : [icon.slug, ...prefs.favorites],
        })}>{saved ? "★" : "☆"}</button>
        <div className="segment">{(["outline","filled"] as const).map(v =>
          <button key={v} aria-pressed={v === variant} onClick={() => setVariant(v)}>{v}</button>)}</div>
      </div>
      <div className="row">
        <div className="preview" style={{backgroundColor: parseInt(color.slice(3,5),16) > 155 ? "#19191b" : "#f4f4f6"}}>
          <Preview key={run} {...options} size={40} state={previewState} />
        </div>
        <div className="segment">{modes.map(v =>
          <button key={v} aria-pressed={mode === v} onClick={() => { setPlaying(false); setMode(v); replay(value => value + 1); }}>{v}</button>)}</div>
      </div>
      <div className="row controls">
        <label>Size<select value={size} onChange={e => resize(+e.target.value)}>{[12,16,20,24,28,32,40,48,64,96,128,256].map(v => <option key={v} value={v}>{v} px</option>)}</select></label>
        <label>Stroke<select value={strokeWidth} onChange={e => stroke(+e.target.value)}>{[1,1.25,1.5,1.75,2,2.25,2.5].map(v => <option key={v}>{v}</option>)}</select></label>
        <label>Color<span className="color"><input type="color" value={color} onChange={e => paint(e.target.value)} />{color.toUpperCase()}</span></label>
      </div>
      <div className="row actions">
        <select aria-label="Copy format" value={format} onChange={e => setFormat(e.target.value)}>
          <option>SVG</option>{mcpPlatforms.map(id => <option key={id} value={id}>{id}</option>)}
        </select>
        <button onClick={copy}>Copy</button>
        <button className="primary" onClick={() => send({type:"insert",icon:{slug:icon.slug,...options}})}>Insert icon</button>
      </div>
      <small role="status">{status || (format === "SVG" ? "Drag an icon or insert an editable vector." : "Copy an animated toggle example or insert a vector.")}</small>
    </footer>
    {manual && <div className="manual"><textarea readOnly autoFocus onFocus={e=>e.target.select()} value={manual}/><button onClick={()=>showManual("")}>Done</button></div>}
  </main>;
}

createRoot(document.getElementById("root")!).render(<App />);

import type { ReactNode } from "react";
import Link from "next/link";
import { SectionNavigation } from "@/components/SectionNavigation";
import { DEFAULT_STROKE } from "@/lib/icons";
import { pageMetadata } from "@/lib/site";
import { IconDemo } from "./IconDemo";

export const metadata = pageMetadata({
  title: "How to Create an Interactive SVG Icon | Modern Icon",
  description: "How to draw, fill and animate a new Modern Icon: the grid, shape roles, the modern look and motion that is unique to each symbol.",
  path: "/create",
});

const sections = [
  { id: "interactive-icons", title: "What is an interactive icon?" },
  { id: "overview", title: "How an icon is made" },
  { id: "grid", title: "Grid and safe area" },
  { id: "modern", title: "Make it look modern" },
  { id: "roles", title: "Shape roles" },
  { id: "fill", title: "Filled and active" },
  { id: "unique-shape", title: "A unique silhouette" },
  { id: "motion", title: "Anatomy of motion" },
  { id: "meaning", title: "Motion with meaning" },
  { id: "unique-motion", title: "Unique motion" },
  { id: "hover", title: "Hover, press and states" },
  { id: "notes", title: "Write the notes" },
  { id: "workflow", title: "Step by step" },
  { id: "checklist", title: "Checklist" },
];

function Code({ children }: { children: string }) {
  return <pre className="overflow-x-auto rounded-xl border border-line-strong bg-surface p-5 font-mono text-sm leading-6"><code>{children}</code></pre>;
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-8 space-y-4">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

function Rules({ items }: { items: [string, ReactNode][] }) {
  return (
    <dl className="divide-y divide-line rounded-xl border border-line-strong">
      {items.map(([term, text]) => (
        <div key={term} className="grid gap-1 px-4 py-3 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-4">
          <dt className="font-medium">{term}</dt>
          <dd className="text-muted">{text}</dd>
        </div>
      ))}
    </dl>
  );
}

function DoDont({ good, bad }: { good: string[]; bad: string[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <div className="rounded-xl border border-line-strong p-4">
        <p className="font-medium text-accent">Do</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">{good.map(text => <li key={text}>{text}</li>)}</ul>
      </div>
      <div className="rounded-xl border border-line-strong p-4">
        <p className="font-medium">Avoid</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">{bad.map(text => <li key={text}>{text}</li>)}</ul>
      </div>
    </div>
  );
}

const P = ({ children }: { children: ReactNode }) => <p className="text-muted">{children}</p>;
const C = ({ children }: { children: ReactNode }) => <code className="rounded bg-surface px-1 py-0.5 font-mono text-[0.9em] text-foreground">{children}</code>;

export default function CreatePage() {
  return (
    <main className="pb-24 pt-16 md:pt-24">
      <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">How to create an interactive SVG icon</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
        Draw a recognizable shape on a 24 × 24 grid, separate the parts that move and define how they respond to input.
        Follow the Cart example from SVG paths to a working animation.
      </p>
      <div className="mt-7 flex flex-wrap items-center gap-5">
        <a href="#workflow" className="text-sm font-medium text-accent hover:underline">Jump to the steps ↓</a>
        <Link href="/iconography" className="text-sm font-medium text-accent hover:underline">Iconography ↗</Link>
      </div>

      <div className="mt-14 grid items-start gap-12 border-t border-line-strong pt-10 md:grid-cols-[13rem_minmax(0,1fr)]">
        <SectionNavigation sections={sections} />
        <article className="min-w-0 space-y-14 leading-7">
          <Section id="interactive-icons" title="What is an interactive icon?">
            <P>
              An interactive icon changes in response to a user action. A looping animation can play on its own.
              An interactive bookmark responds when someone saves a page and stays filled until they remove it.
            </P>
            <P>
              Use motion for brief feedback and a lasting change in shape or fill for the selected state.
              Try the <Link href="/icons/bookmark" className="text-accent hover:underline">Bookmark preview</Link>,
              then choose Active to see how the saved state looks without motion.
            </P>
          </Section>

          <Section id="overview" title="How an icon is made">
            <P>
              Every icon is an <C>IconDef</C>: a name, a few search tags and a list of parts. A part is a group of shapes that
              moves together. Shapes are plain SVG paths, circles, rectangles and lines on a 24 × 24 canvas, each with a role that
              decides how it draws in outline and in filled. Here is the whole Cart:
            </P>
            <Code>{`symbol("Cart", ["shop", "basket", "checkout", "buy"], [
  moving("basket", [
    path("M3.5 4.5h2L6.25 8", "stroke"),          // handle: always a line
    path("M6.25 8H20.5l-1.6 5.5H7.6Z"),            // basket: outline or solid
  ], "rotate(-4deg)", "cart-basket", "9.5px 16.5px"),
  moving("wheels", [wheel(9.5), wheel(17)], "translate(.5px,0px)", "cart-wheels"),
], sweep)`}</Code>
            <P>
              <C>symbol()</C> turns the name into the slug (<C>cart</C>) and adds the shared press. <C>moving()</C> creates a part
              with a hover transform, a click animation called <C>mi-cart-basket</C> and a pivot point. The last argument picks how
              the active liquid enters. The helpers live in <C>src/lib/icon-kit.ts</C>; use them instead of raw numbers so the
              library keeps one vocabulary.
            </P>
            <IconDemo caption="Click any tile to play its animation. Hover to see the hint." items={[
              { slug: "cart" }, { slug: "cart", look: "filled", label: "Cart filled" }, { slug: "cart", look: "active", label: "Cart active" },
            ]} />
          </Section>

          <Section id="grid" title="Grid and safe area">
            <P>
              All icons share one 24 × 24 canvas with the center at 12, 12. Users can set any stroke from 1 to 2.5, so the
              geometry has to leave room for the heaviest stroke. Keep every point between <C>3.25</C> and <C>20.75</C> on both
              axes. That leaves a two unit margin even at a 2.5 stroke, and the test suite fails any icon that crosses it.
            </P>
            <Rules items={[
              ["Canvas", "24 × 24 units, center 12, 12. Curves may fall between grid lines; corners and endpoints should land on whole or half units."],
              ["Safe area", "3.25 to 20.75 at rest. Motion may briefly cross it, but the resting icon never does."],
              ["Optical size", <>The main silhouette spans about 16 to 17 units. <C>tile()</C> (3.5 to 20.5) and <C>disc()</C> (radius 8.5) are the references. A circle looks smaller than a square of the same width, so round icons may run slightly larger.</>],
              ["Balance", "Judge the visual center, not the math center. A heavy handle pulls the eye, so Search moves its lens up and left to compensate."],
              ["Proportion", "Wide objects (Mail, Truck) get a wide box, tall objects (Bookmark, File) a tall one. Do not force everything into a square."],
            ]} />
          </Section>

          <Section id="modern" title="Make it look modern">
            <P>
              Modern here means calm, soft and confident: few parts, generous rounding, one even stroke, and details that
              survive at 16 pixels. If an icon looks busy at small sizes, remove detail until only the idea is left.
            </P>
            <Rules items={[
              ["One stroke", <>The default is {DEFAULT_STROKE}. Never mix weights inside an icon; secondary details get the same weight, not a thinner one.</>],
              ["Round everything", "Round caps and round joins on every line. Sharp corners look dated and extend past the shape at heavy strokes."],
              ["Corner scale", <>Rounded rectangles use only three radii: small 1.75, medium 3, large 5 (<C>rect(x, y, w, h, &quot;medium&quot;)</C>). Paths should round their corners with arcs or quadratic curves of a similar size.</>],
              ["Few parts", "Three or four shapes is typical. Each one must earn its place by making the symbol clearer or by moving."],
              ["Breathing room", "Keep at least 1.5 units between parallel details so they do not merge at heavy strokes or in the filled version."],
              ["Front view", "Draw objects flat and straight on. No perspective, no 3D shading, no drop shadows."],
              ["No text", "Avoid letters unless the glyph is the meaning, like @, $ or %."],
              ["Shared pieces", <>Reuse the same piece when two icons share an idea. Cart and Truck both use <C>wheel()</C>, so their wheels match exactly.</>],
            ]} />
            <IconDemo caption="Shared wheels and one stroke weight make Cart and Truck read as a family, even though their silhouettes differ." items={[
              { slug: "cart" }, { slug: "truck" }, { slug: "bell" }, { slug: "image" },
            ]} />
          </Section>

          <Section id="roles" title="Shape roles">
            <P>
              The role of each shape decides how it draws. Pick roles deliberately: they are what make the filled version
              clean without drawing it twice.
            </P>
            <Rules items={[
              ["fill (default)", <>A closed body. Outline draws its edge; filled paints it solid. Use <C>path(d)</C>, <C>rect()</C>, <C>circle()</C>.</>],
              ["stroke", <>An open line that is always a line, in both variants, like the Cart handle. Use <C>ink(d)</C> or <C>path(d, &quot;stroke&quot;)</C>.</>],
              ["knockLine", <>A detail line. It draws as a stroke in outline and is cut out of the solid in filled, like the Image hills or the File fold. Use <C>groove(d)</C>.</>],
              ["knock", <>A solid detail, such as a dot or a small shape. Drawn as a shape in outline, cut out of the solid in filled. Use <C>cut(d)</C> or <C>dot(x, y)</C>.</>],
              ["plate", <>A background that only exists in filled and active, like the disc behind Refresh. It lets open symbols (arrows, signs) have a solid version without adding a frame to the outline. Use <C>plate()</C> or <C>platedSymbol()</C>.</>],
              ["only", <>Add <C>only: &quot;outline&quot;</C> or <C>only: &quot;filled&quot;</C> to a shape when the two variants need different details. Refresh uses full arrows in outline and smaller arrows cut into the plate in filled.</>],
            ]} />
            <IconDemo caption="Grooves become cut-outs in filled. Refresh gains its plate only when filled." items={[
              { slug: "image" }, { slug: "image", look: "filled", label: "Image filled" }, { slug: "refresh" }, { slug: "refresh", look: "filled", label: "Refresh filled" },
            ]} />
          </Section>

          <Section id="fill" title="Filled and active">
            <P>
              The filled variant is the same icon with its bodies painted solid and its details cut out. Check it as carefully
              as the outline: details must stay visible as gaps, never disappear into the solid.
            </P>
            <P>
              The active state fills the outline with an animated liquid, like a selected tab. It needs at least one
              <C> fill</C> or <C>plate</C> shape to fill; the tests reject icons without one. Choose how the color enters:
            </P>
            <Rules items={[
              ["liquid (default)", "Rises from the bottom like water. Right for containers: bags, folders, files, bells."],
              ["bloom", <>Grows from the center. Right for round or radiant symbols: suns, targets, coins. Pass <C>bloom</C>.</>],
              ["sweep", <>Moves left to right. Right for things with direction or progress: carts, trucks, charts. Pass <C>sweep</C>.</>],
            ]} />
            <IconDemo items={[
              { slug: "bell", look: "active", label: "Liquid" }, { slug: "heart", look: "active", label: "Heart" }, { slug: "cart", look: "active", label: "Sweep" }, { slug: "star", look: "active", label: "Star" },
            ]} />
          </Section>

          <Section id="unique-shape" title="A unique silhouette">
            <P>
              Before drawing, name the single detail that makes this object recognizable, and protect it. A truck is its
              cab; a bell is its flared rim; a bookmark is its notch. Everything else is support and can be simplified.
            </P>
            <Rules items={[
              ["Signature detail", "Find the one feature that separates the object from its neighbors and make it the clearest thing in the icon."],
              ["Squint test", "Blur your eyes or view at 16 pixels. If you cannot tell it apart from a nearby icon, exaggerate the signature detail."],
              ["Neighbor test", "Place it beside its closest relatives (Cart and Truck, File and Folder, Bell and Alert). They should share pieces but never silhouettes."],
              ["Meaningful parts", "Split the icon into parts along the lines that will move. A bell is a body and a clapper because the clapper swings on its own."],
              ["Name and tags", "The slug must be new. Tags are three to five words people actually search for, not synonyms of the name."],
            ]} />
          </Section>

          <Section id="motion" title="Anatomy of motion">
            <P>
              Each icon has three layers of motion. Hover is a small hint, press is a shared squeeze, and click is the full
              story. Click animations are CSS keyframes named <C>mi-&lt;slug&gt;-&lt;part&gt;</C> in <C>src/components/motion.css</C>,
              played over 720 ms with ease in out.
            </P>
            <Code>{`@keyframes mi-cart-basket {
  20% { transform: translateX(-.5px) rotate(-7deg); }   /* tip back */
  45% { transform: translateX(1.5px) rotate(3deg); }    /* roll forward */
  68% { transform: translateX(.5px) rotate(-1deg); }    /* settle */
  85% { transform: rotate(.5deg); }
}

@keyframes mi-cart-wheels {
  20% { transform: translateX(-.5px); }
  45% { transform: translateX(1.5px); }
  68% { transform: translateX(.5px); }
}`}</Code>
            <Rules items={[
              ["Transform and opacity", "Animate only transform and opacity. They are smooth everywhere and the native exports can translate them."],
              ["Return to rest", "Leave out 0% and 100% (or set them to identity) so the icon always ends exactly where it started."],
              ["Pivot point", <>Set the origin where the real object would pivot. The basket tips around its wheel (<C>9.5px 16.5px</C>), the bell swings from its crown, the pencil writes from its tip.</>],
              ["Amplitude", "Translate up to about 2.5 units, rotate up to about 25° unless the object truly spins, scale between 0.7 and 1.25. Big enough to read at 24 pixels, small enough to feel calm."],
              ["Overshoot and settle", "Real objects overshoot and settle. A main move, a smaller counter move and a tiny last move feels physical."],
              ["Choreography", "When several parts move, offset them. The parts should act like one object, not like separate stickers."],
            ]} />
          </Section>

          <Section id="meaning" title="Motion with meaning">
            <P>
              The click should show what the object does, or what pressing it means. Ask one question before writing any
              keyframe: <span className="text-foreground">if this object were real and you used it, what would move?</span> Animate exactly that.
            </P>
            <Rules items={[
              ["Bell", "Swings from its crown while the clapper lags behind. It rings."],
              ["Cart", "The basket tips back on its wheels, then rolls forward. It is pushed."],
              ["Heart", "Beats once and sends out rays. It is felt."],
              ["Refresh", "The arrows travel around their circle. Something reloads."],
              ["Search", "The lens sweeps as if scanning. Something is looked for."],
              ["Edit", "The pencil writes from its tip. Something is changed."],
            ]} />
            <P>
              Compare a borrowed generic motion with the real one. The left Cart reuses the heart beat: it moves, but it says
              nothing. The right Cart is pushed, and you understand it without a label.
            </P>
            <IconDemo caption="Click both. Generic motion only decorates; meaningful motion explains." items={[
              { slug: "cart", borrow: "mi-beat 650ms ease-out", label: "Generic: borrowed beat" }, { slug: "cart", label: "Meaningful: pushed" },
              { slug: "bell", borrow: "mi-beat 650ms ease-out", label: "Generic: borrowed beat" }, { slug: "bell", label: "Meaningful: rings" },
            ]} />
            <DoDont
              good={["Move the part that does the work: a knob slides, a needle sweeps, a lid opens.", "Show the result of the action: a coin lands, a tick appears, an arrow leaves.", "Use the object's real pivot and weight."]}
              bad={["A wiggle, bounce or spin added because the icon needs some motion.", "Moving the whole icon when only one part would move in reality.", "Motion that contradicts the meaning, like a download arrow moving up."]}
            />
          </Section>

          <Section id="unique-motion" title="Unique motion">
            <P>
              No two icons may share the same click. The test suite compares every icon&apos;s keyframe values and fails on a
              duplicate, but uniqueness is a design goal first: when every icon moves in its own way, the motion becomes part of
              how people recognize it. These are the tools for making motion unique, from strongest to weakest.
            </P>
            <ol className="list-decimal space-y-3 pl-5 text-muted">
              <li><span className="font-medium text-foreground">The object&apos;s own behavior.</span> A truck and a cart both roll, but a truck&apos;s body rocks on its suspension while a cart&apos;s basket tips. Find the behavior only this object has.</li>
              <li><span className="font-medium text-foreground">Which part moves.</span> The same verb on different parts reads differently. A folder&apos;s flap opening is not a file&apos;s corner folding.</li>
              <li><span className="font-medium text-foreground">The pivot.</span> A swing from the top (bell) and a swing from the bottom (flag on a pole, a metronome) are different gestures even with similar angles.</li>
              <li><span className="font-medium text-foreground">Choreography between parts.</span> Lead and follow, lag, stagger. The bell&apos;s clapper arrives late; the cart&apos;s wheels move but never tilt.</li>
              <li><span className="font-medium text-foreground">Rhythm.</span> One beat, a double tap, a long sweep, a quick strike and settle. Timing alone can separate two similar moves.</li>
            </ol>
            <P>
              Never copy a keyframe block from another icon and change one number. If a new icon wants the same motion as an
              existing one, that is a sign the meaning is not specific enough yet: go back to the question of what this object
              does that the other does not.
            </P>
            <IconDemo caption="Eight icons that all move, and none move the same way." items={[
              { slug: "bell" }, { slug: "truck" }, { slug: "toggle" }, { slug: "gauge" },
              { slug: "piggybank" }, { slug: "hourglass" }, { slug: "kanban" }, { slug: "cloudupload" },
            ]} />
          </Section>

          <Section id="hover" title="Hover, press and states">
            <Rules items={[
              ["Hover", <>A small preview of the click, in the same direction: <C>translate(0px,-1px)</C>, <C>rotate(-4deg)</C>, <C>scale(1.08)</C>. It invites the click without spending it.</>],
              ["Press", <>Shared by every icon through <C>symbol()</C>: a quick <C>scale(.88)</C>. Do not redesign it per icon.</>],
              ["Reduced motion", "Users who ask for reduced motion see no click animations. The icon must make complete sense standing still."],
              ["Disabled and loading", "Handled for you: disabled dims and ignores input, loading swaps the icon for a spinner. You never write code for these."],
              ["Success and error", "Handled by color only. Do not encode success or error into an icon's motion."],
            ]} />
          </Section>

          <Section id="notes" title="Write the notes">
            <P>
              Every icon can have notes on the Iconography page: four short answers about scale, stroke, fill and motion.
              Write them for a designer who has never seen the icon. Use plain, specific sentences, name the detail you mean,
              and do not use em dashes.
            </P>
            <Code>{`cart: {
  scale: "Look at the gap between the basket and the wheels. It keeps the cart readable at 16 pixels.",
  stroke: "The handle and basket share one stroke. Heavier strokes close the basket corners first.",
  fill: "The basket fills solid while the wheels and handle stay separate.",
  motion: "The basket tips back on its wheels as the cart is pushed forward.",
},`}</Code>
          </Section>

          <Section id="workflow" title="Step by step">
            <ol className="list-decimal space-y-4 pl-5 text-muted">
              <li>
                <span className="font-medium text-foreground">Define the idea.</span> Write one sentence: what the object is, its signature detail and what moves when you use it.
              </li>
              <li>
                <span className="font-medium text-foreground">Sketch on the grid.</span> Draw the silhouette inside 3.25 to 20.75 at about 17 units. Split it into the parts that will move.
              </li>
              <li>
                <span className="font-medium text-foreground">Write the data.</span> Add the icon to its set in <C>src/lib/icon-sets/&lt;set&gt;.ts</C> using the helpers from <C>icon-kit.ts</C>, and choose roles for every shape.
              </li>
              <li>
                <span className="font-medium text-foreground">Write the motion.</span> Add <C>@keyframes mi-&lt;slug&gt;-&lt;part&gt;</C> for each moving part, with a real pivot and a settle.
              </li>
              <li>
                <span className="font-medium text-foreground">Preview.</span> Run the preview to see outline, filled, active and six click frames side by side, with automatic checks for margins, fills, names and keyframes.
                <div className="mt-3"><Code>{`node scripts/preview-set.mjs <set>`}</Code></div>
              </li>
              <li>
                <span className="font-medium text-foreground">Judge it like a stranger.</span> At 16 pixels, next to its neighbors, in filled, with motion off. Fix and preview again.
              </li>
              <li>
                <span className="font-medium text-foreground">Write the notes</span> and register the set in <C>src/lib/icons.ts</C>.
              </li>
              <li>
                <span className="font-medium text-foreground">Test and build.</span>
                <div className="mt-3"><Code>{`npm run test:icons   # margins, fills, unique motion, keyframes
npm run assets       # rebuild packages and native exports
npm run lint`}</Code></div>
              </li>
            </ol>
          </Section>

          <Section id="checklist" title="Checklist">
            <ul className="space-y-2 text-muted">
              {[
                "The slug is new and the tags are real search words.",
                "Every point sits between 3.25 and 20.75; the silhouette spans about 16 to 17 units.",
                `One stroke weight (${DEFAULT_STROKE} by default), round caps and joins, radii from the 1.75 / 3 / 5 scale.`,
                "At least 1.5 units between parallel details.",
                "The signature detail is the clearest thing at 16 pixels, and the icon differs from its neighbors.",
                "Every shape has a deliberate role; the filled version keeps all details as cut-outs.",
                "There is a fill or plate shape, and the liquid type suits the object.",
                "The click shows what the object does, uses a real pivot, and returns to rest.",
                "The motion is not shared with any other icon, not even with one number changed.",
                "Hover previews the click in the same direction.",
                "The icon makes sense with motion turned off.",
                "Notes are written in plain sentences without em dashes.",
                "test:icons, assets and lint pass.",
              ].map(item => (
                <li key={item} className="flex gap-3"><span aria-hidden="true" className="text-accent">✓</span>{item}</li>
              ))}
            </ul>
          </Section>
        </article>
      </div>
    </main>
  );
}

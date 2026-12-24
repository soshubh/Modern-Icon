<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:modern-icon-reference -->
# Modern Icon

Integrate Modern Icon into the requested part of my project. Inspect the code first, make the changes, then run the project’s checks.

## Detect the project

Find the target app in the workspace. Read its manifest, lockfile, entry points, templates, build config and existing icon components. Identify the actual renderer and server/client boundaries. Use the project’s package manager and design tokens. If you cannot inspect files, ask for the manifest and entry point.

For native apps, follow only the mobile installation instructions below. For mobile websites, use the web packages. For Angular, Astro, other browser frameworks or unsupported framework versions, use the JavaScript package. For plain HTML or a CMS without a bundler, use the standalone script. Choose one integration per app.

## Install for the web

All four web packages are MIT licensed. The license covers the code and original artwork. Brand marks belong to their respective owners and are included for identification only.

Reuse a compatible existing installation. Choose one npm package for your framework and use your project’s package manager. Skip installation for standalone HTML.

```
# JavaScript / Web components
npm install modern-icon

# React 18–19 / Next.js
npm install modern-icon-react

# Vue 3 / Nuxt
npm install modern-icon-vue

# Svelte 5 / SvelteKit
npm install modern-icon-svelte
```

For offline or local installs only, save the matching archive in vendor/. Run npm install ./vendor/<filename> with the actual filename.

- [modern-icon](https://icon.whimsaas.online/modern-icon-0.5.0.tgz)
- [modern-icon-react](https://icon.whimsaas.online/modern-icon-react-0.5.0.tgz)
- [modern-icon-vue](https://icon.whimsaas.online/modern-icon-vue-0.5.0.tgz)
- [modern-icon-svelte](https://icon.whimsaas.online/modern-icon-svelte-0.5.0.tgz)

## MCP server

Use Node.js 24 or newer with npm to connect Modern Icon to Codex CLI, Claude Code, Claude Desktop, Cursor, VS Code, or another local MCP client. For ChatGPT on the web, use the AI reference prompt instead.

Optional setup prompt for a user to paste into an assistant (only configure MCP when requested):
Help me connect Modern Icon MCP to my AI assistant. Identify the client or ask which one I use. Check for Node.js 24+ and npm. If you can configure local stdio servers, add modern-icon using npx -y modern-icon-mcp. Preserve existing servers and avoid duplicates. Verify the connection by calling search_icons for "bookmark". If you cannot configure it, give me the steps for my client. If local MCP is unavailable, use https://icon.whimsaas.online/ai.txt as a reference instead and tell me what you could verify.

For local stdio settings use the launch command npx -y modern-icon-mcp. Separate fields use npx with arguments ["-y","modern-icon-mcp"].

Or choose your assistant at https://icon.whimsaas.online/mcp#connect.

Claude Code
Run in your project terminal, then reconnect Claude Code.
claude mcp add --transport stdio modern-icon -- npx -y modern-icon-mcp

ChatGPT (web)
ChatGPT web requires a remote MCP server. Paste this prompt into chat to use the AI reference without a live connection.
Use https://icon.whimsaas.online/ai.txt as the Modern Icon reference. Ask which platform I use and help me add an animated icon with its original interactions. If you cannot read the link, ask me to paste the reference.

Codex CLI
Run in your terminal, then start a new Codex session.
codex mcp add modern-icon -- npx -y modern-icon-mcp

Claude Desktop
Merge the modern-icon entry into claude_desktop_config.json and restart Claude Desktop.
{
  "mcpServers": {
    "modern-icon": {
      "command": "npx",
      "args": [
        "-y",
        "modern-icon-mcp"
      ]
    }
  }
}

Cursor
Merge the modern-icon entry into .cursor/mcp.json in your project.
{
  "mcpServers": {
    "modern-icon": {
      "command": "npx",
      "args": [
        "-y",
        "modern-icon-mcp"
      ]
    }
  }
}

VS Code
Merge the modern-icon entry into .vscode/mcp.json in your workspace.
{
  "servers": {
    "modern-icon": {
      "command": "npx",
      "args": [
        "-y",
        "modern-icon-mcp"
      ]
    }
  }
}

Other local MCP clients
Add a local stdio server named modern-icon. Use npx as the command and enter -y and modern-icon-mcp as separate arguments. For clients using mcpServers, merge this entry into settings.
{
  "mcpServers": {
    "modern-icon": {
      "command": "npx",
      "args": [
        "-y",
        "modern-icon-mcp"
      ]
    }
  }
}

Use search_icons or list_icons to discover icons and get_icon to confirm a name. Use get_installation and get_code for the target platform, get_svg for static artwork and get_documentation for guide topics.

MCP 0.2.0+ supports every icon on all eight platforms. Use get_interactive_code with any icon name or slug and a platform. For the full catalog call get_catalog_code with the platform, passing nextOffset as offset until it returns null. Keep the package motion and bind active to the selection or current route. Use get_animation for web keyframes and get_animated_svg for a script-free outline preview. On older servers, use get_code and get_documentation with topic states.

Setup instructions: https://icon.whimsaas.online/mcp

## Mobile apps (alpha)

React Native and Expo use the npm alpha, SwiftUI uses the GitHub version tag through Swift Package Manager, and Flutter uses the pub.dev alpha. Android Compose uses Maven Central.

React Native and Expo: In Expo, run npx expo install react-native-svg. In bare React Native, install a compatible react-native-svg 15.x. Then run npm install modern-icon-native@alpha and import icons from modern-icon-native. Rebuild bare apps after adding native dependencies. Use disabled with onPress to block repeated taps. While saving, show ActivityIndicator in the parent. Update active on confirmation and announce errors with a retry action. This renderer has no status prop.

iOS 15+ and macOS 12+: In Xcode, add https://github.com/soshubh/Modern-Icon.git using the exact version 0.3.0-alpha.1 and link the ModernIcon product. Use ProgressView while saving and disable the control with .disabled(isSaving). Update active after confirmation and show a retry action on failure. ModernIcon has no status parameter.

Android API 23+: Include mavenCentral() in dependencyResolutionManagement.repositories in settings.gradle.kts. Add implementation("io.github.soshubh:modern-icon-compose:0.3.0-alpha.2") to dependencies in the app’s build.gradle.kts and sync Gradle. Keep request state in the host composable. Show CircularProgressIndicator while saving and restore the icon on completion. Update active on success and use a Snackbar with a retry action on failure. The icon has no status parameter.

Flutter: Run flutter pub add modern_icon:0.3.0-alpha.4. Flutter supports optional request feedback. Set status to ModernIconStatus.loading to show a ring and block taps. Use ModernIconStatus.success or ModernIconStatus.error for the outcome, then null to reset. Set disabled to block taps independently. Keep active bound to selection and show a readable result message.

Pass a tap handler to play motion and bind active to your app’s selection. Verify taps, selection and reduced motion on the target platform. The remaining examples use web APIs.

[React Native guide](https://icon.whimsaas.online/mobile/react-native) · [Package](https://www.npmjs.com/package/modern-icon-native)

[SwiftUI guide](https://icon.whimsaas.online/swiftui) · [Package](https://github.com/soshubh/Modern-Icon/releases/tag/0.3.0-alpha.1)

[Android Compose guide](https://icon.whimsaas.online/mobile/android-compose) · [Package](https://central.sonatype.com/artifact/io.github.soshubh/modern-icon-compose)

[Flutter guide](https://icon.whimsaas.online/mobile/flutter) · [Package](https://pub.dev/packages/modern_icon)

## Motion and selection

On the web, state controls motion and your app controls selection. On outline icons, active=true keeps the icon filled and active=false keeps it outlined through hover, press, click and idle. The filled variant stays filled either way.

Bind active and aria-pressed to the same boolean on a toggle. The first click selects the icon and the second clears it. Both clicks animate. If saving fails, restore the previous value.

Omit state for automatic motion. For actions like Share or Download, set active to false to keep the outline. React briefly fills an outline on click when active is omitted.

## Web interaction and result states

The default appearance is the resting state. Hover and press are temporary pointer or keyboard feedback. A click runs the icon’s motion sequence; it is not a persistent result state. On touch screens, the sequence skips hover. Active is persistent selection controlled by your app.

Loading, success and error are optional status presentations. The icon does not start a request or infer a result. Set status to loading while your app waits, then set it to success or error after the operation completes. Clear status when the result message should disappear. Disabled is also controlled by your app and prevents interaction.

Loading replaces the icon with a spinner and marks it busy. Success and error recolor it using --mi-success and --mi-error. Pair these visual cues with readable text or an accessible live region so the result is clear without color. Keep disabled on while a request is in progress if repeat actions should be blocked.

```
"use client";
import { useState } from "react";
import { Bookmark } from "modern-icon-react";

type Status = "loading" | "success" | "error" | undefined;

export function SaveButton() {
  const [status, setStatus] = useState<Status>();
  const [message, setMessage] = useState("");

  async function save() {
    setStatus("loading");
    setMessage("Saving…");
    try {
      await saveItem();
      setStatus("success");
      setMessage("Saved");
    } catch {
      setStatus("error");
      setMessage("Could not save. Try again.");
    }
  }

  return (
    <>
      <button type="button" onClick={save} disabled={status === "loading"}>
        <Bookmark status={status} />
        Save
      </button>
      <p role="status" aria-live="polite">{message}</p>
    </>
  );
}
```

## React and Next.js

For React 18 or 19, import the stylesheet once in the app entry or root layout. Use named imports. Icons animate automatically on pointer input. To animate the entire button, put the hook in a client component, spread its handlers on the button and pass state to the icon. Preserve existing actions.

```
"use client";
import { useState } from "react";
import "modern-icon-react/styles.css";
import { Heart, useIconState } from "modern-icon-react";

export function LikeButton() {
  const [liked, setLiked] = useState(false);
  const { state, handlers } = useIconState();
  return (
    <button type="button" {...handlers} aria-pressed={liked}
      onClick={() => setLiked(value => !value)}>
      <Heart state={state} active={liked} /> Like
    </button>
  );
}
```

## Tab bar in React

Pass the current pathname from your router to the tab bar. Both links read the same value, so navigating to Saved clears Home. Back and Forward follow the same rule.

```
import { Home, Bookmark } from "modern-icon-react";

export function TabBar({ currentPath }) {
  return (
    <nav aria-label="Main">
      <a href="/" aria-current={currentPath === "/" ? "page" : undefined}>
        <Home active={currentPath === "/"} /> Home
      </a>
      <a href="/saved" aria-current={currentPath === "/saved" ? "page" : undefined}>
        <Bookmark active={currentPath === "/saved"} /> Saved
      </a>
    </nav>
  );
}
```

## Vue and Nuxt

For Vue 3, import components directly in script setup. The package registers the web component and includes motion styles. No compiler configuration is needed. The SVG appears when the browser loads the module.

```
<script setup>
import { ref } from "vue";
import { Heart } from "modern-icon-vue";

const liked = ref(false);
function toggleLike() {
  liked.value = !liked.value;
}
</script>

<template>
  <button type="button" :aria-pressed="liked" @click="toggleLike">
    <Heart :active="liked" /> Like
  </button>
</template>
```

## Svelte and SvelteKit

Use Svelte 5 with a Svelte-aware bundler. Registration and styles are included. The server renders the element and the browser draws the SVG.

```
<script>
  import { Heart } from "modern-icon-svelte";

  let liked = $state(false);
  function toggleLike() {
    liked = !liked;
  }
</script>

<button type="button" aria-pressed={liked} onclick={toggleLike}>
  <Heart active={liked} /> Like
</button>
```

## Web components

For a bundled app, import only the icons it uses, such as `import "modern-icon/icons/heart"`; this registers that icon and keeps unused icon data out of the bundle. Import `modern-icon` only when the app needs to resolve icon names dynamically, because that entry registers the full catalog. The runtime includes animation CSS and needs no React runtime. For SSR, register on the client after mounting. Use attributes on the custom element. It listens to its nearest button or link.

For Angular, add CUSTOM_ELEMENTS_SCHEMA to the consuming standalone component or NgModule and register in the browser entry. For Astro, use a processed script in a shared layout.

```
<button id="like" type="button" aria-pressed="false">
  <modern-icon name="heart" active="false"></modern-icon>
  Like
</button>

<script type="module">
  import "modern-icon/icons/heart";

  const button = document.querySelector("#like");
  const heart = button.querySelector("modern-icon");
  button.addEventListener("click", () => {
    const liked = button.getAttribute("aria-pressed") !== "true";
    button.setAttribute("aria-pressed", String(liked));
    heart.setAttribute("active", String(liked));
  });
</script>
```

## Plain HTML and CMS

Download https://icon.whimsaas.online/modern-icon.js into the site’s public assets. Load it once from the same site and use the same custom element markup. Adjust the path to the site’s public base.

```
<script type="module" src="/modern-icon.js"></script>
<modern-icon name="bell" size="24" aria-hidden="true"></modern-icon>
```

## Appearance and motion

Defaults are size 24, variant outline, inherited color and stroke width 1.25. Use filled for solid icons. Set strokeWidth in React, Vue or Svelte and stroke-width in HTML. Use delay with a CSS time such as 120ms for staggered clicks. Set active to true on a selected tab or toggle to fill the outline with an animated liquid, and false to drain it; in HTML use active="true" or active="false". Use disabled and status (loading, success or error) for the remaining states.

Omit state for automatic animation. For controlled animation use idle, hover, press or click, then reset to idle after the animation. Keep reduced motion support. Label icon-only buttons and hide decorative icons from assistive technology. For a meaningful standalone web component, use role="img" and aria-label.

## Available icons (526)

Each row pairs the web component export with the icon name. Use the export in React, Vue and Svelte. Use the lowercase icon name in HTML, React Native, SwiftUI, Android Compose and Flutter.

```
Component        Icon name        Keywords
Heart           heart            like, love, favorite, life, health
Star            star             rating, favorite, bookmark
Bell            bell             notification, alert, alarm
Home            home             house, start, main
Search          search           find, magnifier, zoom
Settings        settings         gear, cog, preferences
Bookmark        bookmark         save, read later, tag
Trash           trash            delete, remove, bin
Send            send             paper plane, share, message
Lock            lock             security, private, password
User            user             profile, account, person
Mail            mail             email, inbox, letter
Camera          camera           photo, picture, capture
Cloud           cloud            weather, storage, sync
Sun             sun              light mode, weather, brightness
Download        download         save, export, arrow
Moon            moon             night, dark mode, sleep
Clock           clock            time, history, timer
Calendar        calendar         date, event, schedule
Pin             pin              location, map, marker
Chat            chat             message, comment, reply
Folder          folder           files, directory, documents
Play            play             start, video, media
Plus            plus             add, create, new
Close           close            cancel, dismiss, exit, cross
Check           check            done, confirm, success, tick
Upload          upload           import, attach, arrow up
Edit            edit             pencil, write, rename, compose
Copy            copy             duplicate, clipboard, clone
Share           share            forward, network, distribute
Shield          shield           security, verified, protect, safe
Eye             eye              view, show, visible, preview
Phone           phone            call, dial, contact, telephone
Microphone      microphone       mic, voice, record, audio
Video           video            movie, meeting, webcam, video call
Cart            cart             shop, basket, checkout, buy
Image           image            photo, gallery, landscape, picture
File            file             document, page, pdf, attachment
Globe           globe            world, language, web, internet
Instagram       instagram        social, ig, photos, reels
YouTube         youtube          social, yt, video, stream
WhatsApp        whatsapp         social, wa, chat, messaging
Facebook        facebook         social, fb, meta, friends
LinkedIn        linkedin         social, jobs, career, network
X               x                social, twitter, tweet, x.com
TikTok          tiktok           social, music, short video, dance
Telegram        telegram         social, tg, messenger, channel
Pinterest       pinterest        social, pinboard, inspiration, pins
Messenger       messenger        social, facebook chat, dm, message
WeChat          wechat           chat, messaging, weixin
Android         android          google, mobile, os
Behance         behance          portfolio, design, adobe
Bluesky         bluesky          social, bsky, microblog
DeviantArt      deviantart       art, community, gallery
Discord         discord          chat, gaming, community
Dribbble        dribbble         design, portfolio, shots
Firefox         firefox          browser, mozilla, web
GitHub          github           code, git, developer
Chrome          chrome           browser, google, web
Google          google           search, g, account
Mastodon        mastodon         social, fediverse, toot
Medium          medium           blog, writing, articles
OnlyFans        onlyfans         creator, subscription, fans
Opera           opera            browser, web, o
QQ              qq               tencent, chat, messaging
Safari          safari           browser, apple, compass
Reddit          reddit           community, forum, social
Snapchat        snapchat         social, ghost, stories
SoundCloud      soundcloud       music, audio, stream
Threads         threads          social, meta, instagram
Trello          trello           board, kanban, tasks
Tumblr          tumblr           blog, social, t
Apple           apple            mac, ios, iphone
Twitch          twitch           stream, live, gaming
Vimeo           vimeo            video, stream, film
Patreon         patreon          creator, membership, support
VK              vk               social, vkontakte, russia
Weibo           weibo            social, sina, china
RSS             rss              feed, subscribe, news
WordPress       wordpress        blog, cms, website
Yelp            yelp             reviews, local, food
Windows         windows          microsoft, os, pc
Slack           slack            chat, workspace, team
ArrowLeft       arrowleft        back, previous, arrow left
ArrowRight      arrowright       next, forward, arrow right
ArrowUp         arrowup          top, increase, arrow up
ArrowDown       arrowdown        bottom, decrease, arrow down
Menu            menu             hamburger, navigation, drawer
More            more             options, ellipsis, overflow
Grid            grid             apps, dashboard, tiles
Filter          filter           funnel, refine, narrow
Sort            sort             order, ascending, descending
Refresh         refresh          reload, sync, repeat
Minus           minus            subtract, remove, decrease
Info            info             information, details, about
Help            help             support, question, faq
Alert           alert            warning, error, caution
Login           login            sign in, enter, access
Logout          logout           sign out, exit, leave
ExternalLink    externallink     external link, open, new tab
Link            link             url, chain, hyperlink
Archive         archive          box, store, inbox
Clipboard       clipboard        paste, tasks, checklist
Pause           pause            hold, playback, media
Stop            stop             end, recording, media
SkipBack        skipback         previous track, skip back, rewind
SkipForward     skipforward      next track, skip forward, fast forward
Volume          volume           sound, audio, speaker
Mute            mute             silent, sound off, volume off
Headphones      headphones       headset, audio, listen
Music           music            song, note, audio
Film            film             movie, cinema, reel
Radio           radio            broadcast, live, podcast
Laptop          laptop           computer, notebook, device
Monitor         monitor          desktop, screen, display
Smartphone      smartphone       mobile, phone, device
Battery         battery          charge, power, energy
Wifi            wifi             wi-fi, wireless, internet, network
Printer         printer          print, paper, document
Server          server           hosting, backend, rack
Database        database         data, storage, sql
Terminal        terminal         console, command, shell
Code            code             developer, html, syntax
Wallet          wallet           cash, payment, money
CreditCard      creditcard       credit card, debit, payment
Receipt         receipt          invoice, bill, order
Bag             bag              shopping, purchase, store
Gift            gift             present, reward, birthday
Tag             tag              label, price, discount
Chart           chart            analytics, bar chart, statistics
Briefcase       briefcase        work, jobs, business
Package         package          parcel, shipping, box
Truck           truck            delivery, shipping, transport
LineChart       linechart        line graph, statistics, growth, analytics
PieChart        piechart         pie graph, share, proportion, analytics
DonutChart      donutchart       ring chart, breakdown, proportion, analytics
AreaChart       areachart        area graph, volume, statistics, analytics
ScatterChart    scatterchart     scatter plot, correlation, data points, analytics
TrendUp         trendup          increase, growth, rising, profit
TrendDown       trenddown        decrease, decline, falling, loss
Gauge           gauge            speedometer, meter, performance, dashboard
Activity        activity         pulse, heartbeat, health, monitor
Target          target           goal, bullseye, aim, objective
Building        building         office, company, organization, workplace
Users           users            team, group, members, people
Kanban          kanban           board, tasks, columns, project
Dashboard       dashboard        layout, overview, widgets, admin
Sidebar         sidebar          panel, navigation, drawer, layout
Table           table            grid, spreadsheet, rows, data
Workflow        workflow         automation, process, pipeline, flow
Hierarchy       hierarchy        org chart, tree, structure, reports
Presentation    presentation     slides, pitch, meeting, board
Layers          layers           stack, levels, arrange, depth
Checkbox        checkbox         check, select, option, tick
RadioButton     radiobutton      radio button, option, choice, select
Toggle          toggle           switch, on off, setting, enable
Sliders         sliders          adjust, controls, equalizer, settings
TextField       textfield        input, text box, type, field
Dropdown        dropdown         select, menu, picker, options
Asterisk        asterisk         required, mandatory, star, field
Key             key              password, access, unlock, credentials
Form            form             survey, fields, application, sign up
Signature       signature        sign, autograph, contract, approve
FolderOpen      folderopen       open folder, directory, browse
FolderPlus      folderplus       new folder, create, directory
FileText        filetext         document, text, note, page
FilePlus        fileplus         new file, create, add document
Zip             zip              archive, compress, zip file
Files           files            documents, pages, multiple, stack
CloudUpload     cloudupload      upload, sync, backup, cloud storage
HardDrive       harddrive        disk, storage, drive, hdd
Paperclip       paperclip        attachment, attach, clip
Save            save             floppy, disk, store, keep
Inbox           inbox            incoming, tray, received, messages
Reply           reply            respond, answer, back, arrow
AtSign          atsign           mention, email, address, tag
Messages        messages         conversation, chat, thread, dm
Megaphone       megaphone        announce, broadcast, promote, loud
UserPlus        userplus         add user, invite, new member, person
ThumbsUp        thumbsup         like, approve, upvote, agree
Hand            hand             wave, hello, raise hand, stop
Contacts        contacts         address book, people, directory, phonebook
ScreenShare     screenshare      present, share screen, cast, meeting
Coins           coins            money, cash, savings, stack
Banknote        banknote         cash, bill, money, currency
Bank            bank             finance, institution, building, museum
PiggyBank       piggybank        savings, piggy bank, deposit, budget
Dollar          dollar           currency, usd, price, money
Percent         percent          discount, sale, offer, deal
Calculator      calculator       math, accounting, sum, budget
Exchange        exchange         swap, transfer, convert, trade
Vault           vault            safe, secure, deposit, locker
QRCode          qrcode           qr code, scan, pay, barcode
Ban             ban              block, forbidden, prohibited, not allowed
Hourglass       hourglass        timer, wait, pending, sand timer
Loader          loader           loading, spinner, progress, busy
WifiOff         wifioff          offline, disconnected, no internet, wireless off
Signal          signal           reception, cellular, bars, strength
Bug             bug              issue, error, debug, insect
ShieldAlert     shieldalert      security warning, threat, risk, protection
Zap             zap              lightning, power, flash, energy, instant
BellOff         belloff          notifications off, mute, silent, do not disturb
Flag            flag             report, milestone, mark, country
ChevronUp       chevronup        expand, previous
ChevronDown     chevrondown      collapse, next
ChevronLeft     chevronleft      back, previous
ChevronRight    chevronright     next, forward
ChevronsRight   chevronsright    forward, skip
ChevronsUpDown  chevronsupdown   sort, select
ArrowUpRight    arrowupright     external, diagonal
Scan            scan             capture, focus
Undo2           undo2            reverse, return
BadgeCheck      badgecheck       verified, approval
Circle          circle           round, shape
Square          square           box, shape
Dot             dot              point, indicator
Sparkles        sparkles         magic, shine
WandSparkles    wandsparkles     magic, assistant
EyeOff          eyeoff           hidden, privacy
Delete          delete           backspace, erase
BrushCleaning   brushcleaning    sweep, clear
Bot             bot              robot, assistant
PhoneCall       phonecall        ring, call
Quote           quote            citation, speech
Languages       languages        translate, locale
Newspaper       newspaper        press, news
UserPen         userpen          edit, profile
UserCog         usercog          settings, account
ShieldUser      shielduser       security, identity
IdCard          idcard           identity, pass
Handshake       handshake        deal, agreement
HeartHandshake  hearthandshake   care, partnership
Store           store            shop, retail
Ticket          ticket           pass, event
HandCoins       handcoins        donate, pay
Gem             gem              diamond, jewel
Crown           crown            royal, premium
Trophy          trophy           winner, cup
Award           award            medal, prize
List            list             menu, bullets
ListChecks      listchecks       tasks, complete
ListTodo        listtodo         tasks, checklist
NotebookPen     notebookpen      write, journal
GripVertical    gripvertical     move, drag
FileSpreadsheet filespreadsheet  sheet, table
Book            book             read, volume
BookOpen        bookopen         read, pages
Library         library          books, shelf
CalendarClock   calendarclock    appointment, schedule
CalendarCheck   calendarcheck    event, confirmed
AudioWaveform   audiowaveform    sound, voice
Map             map              travel, atlas
Compass         compass          direction, north
Route           route            trip, directions
Plane           plane            flight, travel
Car             car              vehicle, drive
Rocket          rocket           launch, space
Lightbulb       lightbulb        idea, light
Brain           brain            mind, thought
BrainCircuit    braincircuit     ai, neural
GraduationCap   graduationcap    study, degree
FlaskConical    flaskconical     science, lab
Palette         palette          color, paint
Wrench          wrench           tool, repair
Cpu             cpu              processor, chip
Leaf            leaf             nature, plant
Sprout          sprout           plant, growth
Flame           flame            fire, hot
Scale           scale            balance, justice
Utensils        utensils         food, restaurant
Atom            atom             science, physics
Bird            bird             animal, flight
Cat             cat              pet, feline
CloudFog        cloudfog         weather, mist
CloudLightning  cloudlightning   weather, storm
CloudMoon       cloudmoon        weather, night
CloudRain       cloudrain        weather, rain
CloudSnow       cloudsnow        weather, winter
CloudSun        cloudsun         weather, day
Dog             dog              pet, canine
Drop            drop             water, liquid
Feather         feather          write, quill
Flower          flower           nature, bloom
Mountains       mountains        landscape, hike
PawPrint        pawprint         pet, animal
Planet          planet           space, saturn
Snowflake       snowflake        winter, cold
SunDim          sundim           brightness, light
SunHorizon      sunhorizon       sunset, dawn
Thermometer     thermometer      temperature, fever
Tree            tree             forest, nature
Umbrella        umbrella         rain, shelter
Waves           waves            water, ocean
Wind            wind             air, breeze
ChatOff         chatoff          chat slash, mute, conversation
Hash            hash             tag, number
Mailbox         mailbox          post, mail
Numpad          numpad           digits, keypad
PhoneDisconnect phonedisconnect  hangup, end
PhoneIncoming   phoneincoming    receive, call
PhoneOutgoing   phoneoutgoing    dial, call
PhoneOff        phoneoff         phone slash, mute, call
PhoneX          phonex           reject, call
StarHalf        starhalf         rating, review
Sticker         sticker          label, peel
ThumbsDown      thumbsdown       dislike, feedback
Voicemail       voicemail        message, record
AirplaneLanding airplanelanding  arrival, flight
AirplaneTakeoff airplanetakeoff  departure, flight
Bicycle         bicycle          bike, cycle
Boat            boat             ship, sail
Bus             bus              transport, coach
ChargingStation chargingstation  energy, vehicle
FlagCheckered   flagcheckered    finish, race
GasPump         gaspump          fuel, petrol
Gps             gps              locate, position
Hospital        hospital         medical, clinic
MapPinPlus      mappinplus       location, add
Motorcycle      motorcycle       bike, motor
NavigationArrow navigationarrow  direction, location
Signpost        signpost         direction, road
SuitcaseRolling suitcaserolling  luggage, travel
Tent            tent             camp, outdoors
TrafficCone     trafficcone      warning, road
Train           train            rail, transit
CameraRotate    camerarotate     switch, camera
CameraOff       cameraoff        camera slash, photo, disabled
Captions        captions         closed captioning, captions, accessibility
Copyright       copyright        rights, license
CornersIn       cornersin        minimize, shrink
CornersOut      cornersout       expand, fullscreen
FilmSlate       filmslate        movie, clapper
Gif             gif              loop, animation
ImageBroken     imagebroken      photo, error
MicrophoneOff   microphoneoff    microphone slash, mute, voice
MiniPlayer      miniplayer       picture in picture, video, mini
PlayPause       playpause        media, toggle
Playlist        playlist         music, tracks
Queue           queue            next, queue
Repeat          repeat           loop, cycle
RepeatOnce      repeatonce       loop, single
Shuffle         shuffle          random, mix
VideoOff        videooff         video camera slash, video, off
CalendarPlus    calendarplus     event, add
CalendarX       calendarx        event, cancel
Timer           timer            clock countdown, timer, remaining
History         history          clock counter clockwise, history, rewind
Basketball      basketball       sport, ball
Confetti        confetti         party, celebrate
DiceFive        dicefive         game, chance
GameController  gamecontroller   game, console
HeartBreak      heartbreak       broken, love
PuzzlePiece     puzzlepiece      extension, game
Ranking         ranking          podium, score
SoccerBall      soccerball       football, sport
AlignBottom     alignbottom      layout, bottom
AlignCenter     aligncenter      align center horizontal, layout, center
AlignMiddle     alignmiddle      align center vertical, layout, center
AlignLeft       alignleft        layout, left
AlignRight      alignright       layout, right
AlignTop        aligntop         layout, top
BezierCurve     beziercurve      vector, curve
CircleDashed    circledashed     selection, round
CircleHalf      circlehalf       contrast, half
Columns         columns          layout, vertical
Crop            crop             trim, resize
Cube            cube             box, volume
Eraser          eraser           remove, rubber
Exclude         exclude          boolean, difference
Eyedropper      eyedropper       color, sample
FlipHorizontal  fliphorizontal   mirror, horizontal
FlipVertical    flipvertical     mirror, vertical
Gradient        gradient         shade, fade
Hexagon         hexagon          polygon, shape
Highlighter     highlighter      marker, annotate
Intersect       intersect        overlap, boolean
Lasso           lasso            selection, loop
PaintBrush      paintbrush       paint, art
PaintBucket     paintbucket      paint, fill
PenNib          pennib           vector, draw
Resize          resize           scale, expand
Rows            rows             layout, horizontal
Ruler           ruler            measure, length
Scissors        scissors         cut, trim
Scribble        scribble         draw, sketch
Selection       selection        select, marquee
Shapes          shapes           geometry, objects
SplitHorizontal splithorizontal  divide, horizontal
SplitVertical   splitvertical    divide, vertical
Stamp           stamp            seal, print
Subtract        subtract         boolean, minus
Swatches        swatches         color, samples
Triangle        triangle         shape, polygon
Unite           unite            boolean, union
Bandaids        bandaids         health, bandage
Barbell         barbell          gym, weight
Bed             bed              sleep, room
FirstAid        firstaid         medical, help
Buoy            buoy             rescue, safety, float ring
Pill            pill             medicine, capsule
Stethoscope     stethoscope      doctor, health
Syringe         syringe          injection, vaccine
AppWindow       appwindow        desktop, panel
BatteryCharging batterycharging  power, charge
BatteryEmpty    batteryempty     power, empty
BatteryLow      batterylow       power, low
BatteryWarning  batterywarning   power, alert
BellZ           bellz            sleep, silent
Bluetooth       bluetooth        wireless, connection
BluetoothOn     bluetoothon      bluetooth connected, wireless, paired
BluetoothOff    bluetoothoff     bluetooth slash, wireless, disabled
Browser         browser          web, internet
SignalOff       signaloff        cell signal slash, offline, network
CloudArrowDown  cloudarrowdown   download, cloud
CloudCheck      cloudcheck       sync, saved
CloudOff        cloudoff         cloud slash, offline, cloud
Command         command          keyboard, shortcut
Cursor          cursor           pointer, select
CursorClick     cursorclick      pointer, click
DeviceRotate    devicerotate     orientation, screen
DeviceTablet    devicetablet     tablet, screen
Devices         devices          screens, responsive
Flashlight      flashlight       torch, light
Keyboard        keyboard         typing, keys
LinkBreak       linkbreak        unlink, disconnect
ZoomOut         zoomout          magnifying glass minus, zoom, out
ZoomIn          zoomin           magnifying glass plus, zoom, in
Mouse           mouse            pointer, scroll
Plug            plug             electric, connect
PlugsConnected  plugsconnected   connection, power
Power           power            shutdown, on
ScanSmiley      scansmiley       face, recognition
SimCard         simcard          mobile, network
Tabs            tabs             browser, windows
TreeView        treeview         hierarchy, nodes
Vibrate         vibrate          phone, buzz
Divide          divide           math, division
Equals          equals           math, equal
Function        function         math, formula
Infinity        infinity         loop, forever
NotEquals       notequals        math, unequal
PlusMinus       plusminus        math, operation
Sigma           sigma            sum, math
Cake            cake             birthday, party
Coffee          coffee           drink, cafe
Contactless     contactless      contactless payment, payment, nfc
Door            door             entry, room
Factory         factory          industry, building
Hammer          hammer           tool, build
TShirt          tshirt           shirt, clothing
Toolbox         toolbox          tools, case
Warehouse       warehouse        storage, building
CornerUpRight   cornerupright    arrow bend up right, turn, forward
ArrowDownLeft   arrowdownleft    diagonal, back
ArrowDownRight  arrowdownright   diagonal, next
ArrowUpLeft     arrowupleft      diagonal, back
ArrowsMerge     arrowsmerge      combine, join
ArrowsSplit     arrowssplit      fork, branch
CaretDoubleDown caretdoubledown  down, skip
CaretDoubleLeft caretdoubleleft  back, skip
CaretDoubleUp   caretdoubleup    up, skip
Recycle         recycle          reuse, cycle
HandGrabbing    handgrabbing     grab, hold
HandPointing    handpointing     tap, finger
HandsClapping   handsclapping    applause, celebrate
Person          person           human, body
Run             run              person simple run, run, sport
Walk            walk             person simple walk, walk, steps
Smiley          smiley           happy, face
SmileyMeh       smileymeh        neutral, face
SmileySad       smileysad        sad, face
UserCheck       usercheck        profile, approved
UserDashed      userdashed       user circle dashed, account, placeholder
UserList        userlist         members, directory
UserMinus       userminus        remove, member
UserSwitch      userswitch       switch, account
Wheelchair      wheelchair       accessibility, mobility
BracketsCurly   bracketscurly    code, object
GitBranch       gitbranch        source, branch
GitCommit       gitcommit        source, revision
GitDiff         gitdiff          source, compare
GitFork         gitfork          source, fork
GitMerge        gitmerge         source, merge
GitPullRequest  gitpullrequest   source, review
Detective       detective        spy, private
Fingerprint     fingerprint      biometric, identity
LockOpen        lockopen         unlock, access
Password        password         login, secret
Siren           siren            alert, alarm
Certificate     certificate      diploma, award
Teacher         teacher          chalkboard teacher, class, lesson
Student         student          education, graduate
FileAudio       fileaudio        music, sound
FileCode        filecode         source, code
FileImage       fileimage        picture, photo
FileLock        filelock         secure, document
FileSearch      filesearch       file magnifying glass, search, document
FileMinus       fileminus        remove, document
FilePdf         filepdf          pdf, document
FileVideo       filevideo        movie, document
FileX           filex            delete, document
FolderLock      folderlock       secure, folder
FolderMinus     folderminus      remove, folder
FolderUser      folderuser       shared, folder
Folders         folders          directory, files
FunnelX         funnelx          clear, filter
ListNumbers     listnumbers      ordered, list
ListPlus        listplus         add, list
Note            note             memo, sticky
Paragraph       paragraph        text, format
PushPin         pushpin          pin, attach
PushPinOff      pushpinoff       push pin slash, unpin, remove
TextAa          textaa           font, case
TextAlignCenter textaligncenter  center, paragraph
TextAlignLeft   textalignleft    left, paragraph
TextAlignRight  textalignright   right, paragraph
TextB           textb            bold, font
TextHOne        texthone         heading, title
TextHThree      texththree       heading, title
TextHTwo        texthtwo         heading, title
TextIndent      textindent       paragraph, indent
TextItalic      textitalic       italic, font
TextOutdent     textoutdent      paragraph, outdent
Strikethrough   strikethrough    text strikethrough, strike, font
TextT           textt            type, font
TextUnderline   textunderline    underline, font
```

## Verify the result

Verify that selected icons stay filled and inactive icons stay outlined after click returns to idle. Check both directions of a toggle, inherited color, pointer and keyboard interactions, reduced motion and hydration. Run the app’s type check, lint, tests and production build where available. Report changed files and any unverified behavior. Keep unrelated icons and dependencies intact.

## Project architecture

Modern Icon is an animated icon library and a Next.js documentation and preview site. The same icon definitions drive web components, SVG exports and native renderers.

- src/lib/icons.ts contains the icon catalog, names, keywords, geometry and motion definitions. src/lib/icon-model.ts defines the shared types.
- src/components/ contains the gallery, interaction controls and motion.css. src/lib/interaction.ts contains interaction logic.
- src/app/ contains the Next.js pages, layouts and text endpoints. src/lib/guide.ts supplies the shared documentation and integration reference.
- library/ is the React package. packages/vue/, packages/svelte/ and packages/web/ contain the other web packages.
- scripts/build-icons.mjs generates web exports, SVGs and the browser component. scripts/build-adapters.mjs builds framework adapters.
- scripts/build-native.mjs samples web motion in Chrome and generates native icon data. native/ contains React Native, Swift, Compose and Flutter implementations.
- scripts/assets.mjs prepares downloadable assets. Generated outputs should be refreshed through the relevant build scripts.

## Working on this repository

Use Node 24 and install dependencies with npm ci --legacy-peer-deps. Run npm run dev for the site. Read the installed Next.js guides before changing Next.js code. Run npm run assets to refresh the generated reference in AGENTS.md.

To add an icon, define a unique PascalCase name and lowercase slug in src/lib/icons.ts. Follow neighboring geometry, tags, fill and motion conventions. Update generated outputs with npm run assets. Use npm run build:native when changing native renderer data. Native regeneration requires Chrome and the project dependencies.

Run npm run lint, npm run test:icons and npm run test:packages for web changes. With the site running, npm run test:web checks the gallery in Chrome. Run npm run size to check bundle budgets. Review intentional size changes before running npm run size:update.

For native changes, run the platform tests described below. The release.yml workflow checks affected platforms. Use npm run changeset for affected web packages and .native-releases JSON notes for native alpha changes. Merging the version PR publishes changed web versions after checks. Native packages require separate tags or signing.

## Web interaction and result states

The default appearance is the resting state. Hover and press are temporary feedback. Click runs the icon motion sequence and is not a persistent result state. Touch input skips hover. Active is app-owned selection and can persist independently.

Loading, success, error and disabled are opt-in web icon props. The icon never starts requests or infers outcomes. Set status="loading" while an app operation is pending, then "success" or "error" from its result. Clear status when appropriate. Loading shows a spinner and sets aria-busy. Success and error recolor the icon using --mi-success and --mi-error. Disabled dims the icon and blocks hover, press and click. Pair color feedback with visible text or an accessible live region. Flutter 0.3.0-alpha.1 supports ModernIconStatus and disabled. React Native supports disabled. For React Native, SwiftUI and Compose, render request feedback in the host app.

```tsx
const [status, setStatus] = useState<"loading" | "success" | "error">("loading");

<Bookmark status={status} />
```

For a complete request lifecycle, see the “Web interaction and result states” section in /documentation.

## Native renderer behavior

Native renderers use a 24-unit drawing grid, a default 1.25-unit stroke, outline and filled variants, and sampled tap animation. The app owns active selection. Repeated taps replay motion. Native implementations switch between outline and filled geometry and respect reduced motion. Web hover and liquid-fill transitions do not apply to these native renderers. Native packages include the full catalog.

## Native integration examples


### React Native and Expo

Animated icons for React Native and Expo apps.

In an Expo app, install the SVG dependency with the Expo CLI. For bare React Native, install a compatible react-native-svg 15.x and rebuild the native app.

```
npx expo install react-native-svg
```

Install the Modern Icon alpha in your app directory.

```
npm install modern-icon-native@alpha
```

Resource: https://www.npmjs.com/package/modern-icon-native

```
import { useState } from "react";
import { Heart } from "modern-icon-native";

export function LikeButton() {
  const [liked, setLiked] = useState(false);
  return (
    <Heart size={28} color="#da3460" accessibilityLabel="Like"
      active={liked} onPress={() => setLiked(value => !value)} />
  );
}
```

### Android Compose

Animated icons for Jetpack Compose on Android API 23 and later.

Make sure mavenCentral() is in dependencyResolutionManagement.repositories in settings.gradle.kts.

Add this line to dependencies in your app’s build.gradle.kts, then sync Gradle.

```
implementation("io.github.soshubh:modern-icon-compose:0.3.0-alpha.2")
```

Resource: https://central.sonatype.com/artifact/io.github.soshubh/modern-icon-compose

```
import androidx.compose.runtime.*
import androidx.compose.ui.unit.dp
import app.modernicon.ModernIcon

@Composable
fun SaveButton() {
    var saved by remember { mutableStateOf(false) }
    ModernIcon("bookmark", size = 48.dp, active = saved, label = "Save") {
        saved = !saved
    }
}
```

### Flutter

Animated icons for Flutter apps.

Run this command in your Flutter app directory.

```
flutter pub add modern_icon:0.3.0-alpha.4
```

Resource: https://pub.dev/packages/modern_icon

```
import 'package:flutter/widgets.dart';
import 'package:modern_icon/modern_icon.dart';

class SaveButton extends StatefulWidget {
  const SaveButton({super.key, required this.persist});
  final Future<void> Function(bool) persist;
  @override
  State<SaveButton> createState() => _SaveButtonState();
}

class _SaveButtonState extends State<SaveButton> {
  bool saved = false;
  ModernIconStatus? status;

  Future<void> save() async {
    if (status == ModernIconStatus.loading) return;
    final next = !saved;
    setState(() => status = ModernIconStatus.loading);
    try {
      await widget.persist(next);
    } catch (_) {
      if (mounted) setState(() => status = ModernIconStatus.error);
      return;
    }
    if (!mounted) return;
    setState(() {
      saved = next;
      status = ModernIconStatus.success;
    });
  }

  @override
  Widget build(BuildContext context) => ModernIcon(
    'bookmark', size: 48, active: saved, label: 'Save',
    status: status, onTap: save,
  );
}
```

### SwiftUI

Add https://github.com/soshubh/Modern-Icon.git in Xcode using exact version 0.3.0-alpha.1 and link ModernIcon. Supports iOS 15+ and macOS 12+.

```swift
import SwiftUI
import ModernIcon

struct SaveButton: View {
    @State private var saved = false
    var body: some View {
        ModernIcon("bookmark", size: 44, color: .blue, active: saved, label: "Save") {
            saved.toggle()
        }
    }
}
```

## Native verification

- React Native: run npm test in native/react-native after installing its dependencies.
- Swift: run swift test from the repository root with Xcode installed.
- Android: run gradle -p native/compose assembleDebug with JDK 17 and Android SDK 35.
- Flutter: run flutter test in native/flutter.
- Verify accessibility labels, reduced motion, rapid taps and selection on devices.

## Licensing

Code and original artwork are MIT licensed. Brand marks belong to their respective owners. Consult LICENSE and THIRD-PARTY-MARKS.md before distribution.

Latest source changes (check registry availability):
Universal Planned release · 2026-12-24 · React 0.5.1 · Vue 0.5.1 · Svelte 0.5.1 · JavaScript 0.5.1 · Flutter 0.3.0-alpha.5 · React Native 0.3.0-alpha.7 · SwiftUI 0.3.0-alpha.4 · Android Compose 0.3.0-alpha.4 · MCP 0.3.1 · Figma plugin update — Refine 17 icons. Film now scrolls upward without squeezing. Align Shuffle’s arrows, round Recycle’s turns and clarify the filled details in Planet, CloudLightning, Store, PieChart and Student. Improve small-size legibility in CloudSnow, SunDim, Divide, FolderOpen, UserCog, Handshake, Vibrate, Motorcycle and Slack.
Website Unreleased · 2026-12-24 — Refine 17 icons. Film now scrolls upward without squeezing. Align Shuffle’s arrows, round Recycle’s turns and clarify the filled details in Planet, CloudLightning, Store, PieChart and Student. Improve small-size legibility in CloudSnow, SunDim, Divide, FolderOpen, UserCog, Handshake, Vibrate, Motorcycle and Slack.
MCP 0.3.1 (planned) · Updated 2026-12-24 — Refine 17 icons. Film now scrolls upward without squeezing. Align Shuffle’s arrows, round Recycle’s turns and clarify the filled details in Planet, CloudLightning, Store, PieChart and Student. Improve small-size legibility in CloudSnow, SunDim, Divide, FolderOpen, UserCog, Handshake, Vibrate, Motorcycle and Slack.
Figma Unreleased plugin update · 2026-12-24 — Updated the 526-icon catalog with 17 refinements, including solid dots, clearer filled artwork and aligned Shuffle arrows. Film scrolls upward in the preview. Inserted vectors remain static.
React 0.5.1 (planned) · Updated 2026-12-24 — Refine 17 icons. Film now scrolls upward without squeezing. Align Shuffle’s arrows, round Recycle’s turns and clarify the filled details in Planet, CloudLightning, Store, PieChart and Student. Improve small-size legibility in CloudSnow, SunDim, Divide, FolderOpen, UserCog, Handshake, Vibrate, Motorcycle and Slack.
Vue 0.5.1 (planned) · Updated 2026-12-24 — Refine 17 icons. Film now scrolls upward without squeezing. Align Shuffle’s arrows, round Recycle’s turns and clarify the filled details in Planet, CloudLightning, Store, PieChart and Student. Improve small-size legibility in CloudSnow, SunDim, Divide, FolderOpen, UserCog, Handshake, Vibrate, Motorcycle and Slack.
Svelte 0.5.1 (planned) · Updated 2026-12-24 — Refine 17 icons. Film now scrolls upward without squeezing. Align Shuffle’s arrows, round Recycle’s turns and clarify the filled details in Planet, CloudLightning, Store, PieChart and Student. Improve small-size legibility in CloudSnow, SunDim, Divide, FolderOpen, UserCog, Handshake, Vibrate, Motorcycle and Slack.
JavaScript 0.5.1 (planned) · Updated 2026-12-24 — Refine 17 icons. Film now scrolls upward without squeezing. Align Shuffle’s arrows, round Recycle’s turns and clarify the filled details in Planet, CloudLightning, Store, PieChart and Student. Improve small-size legibility in CloudSnow, SunDim, Divide, FolderOpen, UserCog, Handshake, Vibrate, Motorcycle and Slack.
Flutter 0.3.0-alpha.5 (planned) · Updated 2026-12-24 — Refine 17 icons. Film now scrolls upward without squeezing. Align Shuffle’s arrows, round Recycle’s turns and clarify the filled details in Planet, CloudLightning, Store, PieChart and Student. Improve small-size legibility in CloudSnow, SunDim, Divide, FolderOpen, UserCog, Handshake, Vibrate, Motorcycle and Slack.
React Native 0.3.0-alpha.7 (planned) · Updated 2026-12-24 — Refine 17 icons. Film now scrolls upward without squeezing. Align Shuffle’s arrows, round Recycle’s turns and clarify the filled details in Planet, CloudLightning, Store, PieChart and Student. Improve small-size legibility in CloudSnow, SunDim, Divide, FolderOpen, UserCog, Handshake, Vibrate, Motorcycle and Slack.
SwiftUI 0.3.0-alpha.4 (planned) · Updated 2026-12-24 — Refine 17 icons. Film now scrolls upward without squeezing. Align Shuffle’s arrows, round Recycle’s turns and clarify the filled details in Planet, CloudLightning, Store, PieChart and Student. Improve small-size legibility in CloudSnow, SunDim, Divide, FolderOpen, UserCog, Handshake, Vibrate, Motorcycle and Slack.
Android Compose 0.3.0-alpha.4 (planned) · Updated 2026-12-24 — Refine 17 icons. Film now scrolls upward without squeezing. Align Shuffle’s arrows, round Recycle’s turns and clarify the filled details in Planet, CloudLightning, Store, PieChart and Student. Improve small-size legibility in CloudSnow, SunDim, Divide, FolderOpen, UserCog, Handshake, Vibrate, Motorcycle and Slack.
Icon guides: https://icon.whimsaas.online/guides
Topic and icon index: https://icon.whimsaas.online/llms.txt
Figma plugin guide: https://icon.whimsaas.online/figma
Platform changelog: https://icon.whimsaas.online/changelog
<!-- END:modern-icon-reference -->

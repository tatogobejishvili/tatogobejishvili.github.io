"use strict";
{
  const BASE = document.currentScript.src.replace(/[^/]*$/, "");
  const host = document.getElementById("inbox");
  const root = host ? host.attachShadow({ mode: "open" }) : document;
  if (host) root.append(host.querySelector("template").content);
  const $ = (id) => root.getElementById(id);
  const day = (add, opts) => { const d = new Date(); d.setDate(d.getDate() + add); return d.toLocaleDateString("en-GB", opts); };
  const works = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return d.getDay() % 6 && !["25.12", "26.12", "1.1"].includes(`${d.getDate()}.${d.getMonth() + 1}`); };
  const next = [2, 3, 4, 5, 6, 7, 8].filter(works);
  const thursday = day((4 - new Date().getDay() + 7) % 7 || 7, { weekday: "long", day: "numeric", month: "long" });
  const slots = next.slice(0, 2).map((n) => day(n, { weekday: "short", day: "numeric", month: "short" }));

  const [arrives, later] = next.map((n) => day(n, { weekday: "long", day: "numeric", month: "long" }));

  const P = {
    ask: "M12 20.500a8.500 8.500 0 1 0 0-17 8.500 8.500 0 0 0 0 17M9.600 9.500a2.500 2.500 0 1 1 3.500 2.300c-.8.4-1.100.8-1.100 1.700M12 16.300v.01",
    inbox: "M3 13v5a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5l-3-8H6zM3 13h5l1.500 3h5l1.500-3h5", tick: "m4 12.500 5.500 5.500L20 6.500", bag: "M5 8h14l-1 12H6zM9 8V6.500a3 3 0 0 1 6 0V8",
    truck: "M3 6h11v11H3zM14 10h4l3 3.500V17h-7M7 19.500a2 2 0 1 0 0-4 2 2 0 0 0 0 4M17.500 19.500a2 2 0 1 0 0-4 2 2 0 0 0 0 4", chat: "M4 5h16v11H11l-5 4v-4H4zM12 8v3.500M12 13.800v.01",
    user: "M12 11.500a3.800 3.800 0 1 0 0-7.600 3.800 3.800 0 0 0 0 7.600M4.500 20.500c.6-4 3.700-6 7.500-6s6.900 2 7.500 6", warn: "M12 4 2.500 20h19zM12 10v4.500M12 17.200v.01", clip: "m20 11-8.500 8.500a5 5 0 0 1-7-7L13 4a3.300 3.300 0 0 1 4.700 4.700l-8.400 8.300a1.600 1.600 0 0 1-2.300-2.300l7.500-7.500",
    spark: "M12 3.500 14 10l6.500 2-6.500 2-2 6.500L10 14l-6.500-2L10 10z", back: "m14 6-6 6 6 6", pen: "M4 20l1-4L16 5l3 3L8 19z", next: "M5 12h14M13 6l6 6-6 6",
  };
  const icon = (k) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[k]}"/></svg>`;
  const m = (n, t) => `<mark style="--n:${n}">${t}</mark>`;
  const box = (n, d) => `<path style="--n:${n}" d="${d}Z"/>`;
  const file = (w, name, view, src, iw, ih, alt, boxes) => `<figure class="att" style="--w:${w}px"><svg class="doc" viewBox="${view}" role="img" aria-label="${alt}"><image href="${BASE}samples/${src}" width="${iw}" height="${ih}"/>${boxes}</svg><figcaption>${icon("clip")}${name}</figcaption></figure>`;

  const reply = (to, text, back) => ({ to, text, back }); // back: the answer that comes in, then the work goes on
  const card = (title, ...rows) => ({ title, rows });
  // A call to make: after it, the person picks what was said, and the email is written with that answer.
  // [what was said, the email, what is booked in the ERP, status]
  const call = (title, rows, q, name, called, ...list) => ({ title, rows, q, list: list.map(([said, text, booked, done = called]) => ({ said, booked, act: [0, done, 0, reply(name, text), `${done}, ${name.split(" ")[0]} informed`] })) });

  // An action is [button, status when done, what it makes]. "draft" sends the reply that is already on the page.
  // After a card, an action can also offer an email: [..., email, status when it is sent].
  // All people, companies and numbers are invented. The answers were recorded from a real AI.
  const MAIL = [
    {
      kind: "Order", dir: "Orders", who: "Mara", org: "Café Lindenhof", mail: "mara@cafe-lindenhof.example", av: "M", c: "#a8563d", at: "09:41",
      sub: "more please :)", pre: "20 boxes of the red ones, like last time.",
      body: `<p>Hi,</p><p>${m(0, "20 boxes")} of ${m(1, "the red ones")}, like last time. Need them ${m(2, "Thursday")}.</p><p>Thanks!<br>Mara<br>${m(3, "Café Lindenhof")}</p>`,
      facts: [["Customer", "Café Lindenhof"], ["Product", "“the red ones”"], ["Quantity", "20 boxes"], ["Delivery", "“Thursday”"]],
      ask: {
        q: "Which customer is Café Lindenhof?", why: "This name is not in the ERP. These three are similar:",
        list: [["Lindenhof Gastro GmbH", "Customer 1047, Berlin. Ordered Red Label before.", "Best match"], ["Lindenhof Catering", "Customer 2210, Potsdam. Only buys tea."], ["Hotel Lindenhof", "Customer 1893, Leipzig. No orders since 2024."]],
        wrong: "This customer never ordered a red product. Please choose again or ask Mara.",
        none: ["None, ask Mara", "Question sent to Mara", reply("Mara", "Hello Mara,\n\nthank you for your order. I can't find Café Lindenhof in our system yet. Could you please send me the company name on your last invoice, or your customer number?\n\nThen I can prepare your 20 boxes right away.\n\nKind regards", "Oh sorry! Our company name is Lindenhof Gastro GmbH, customer number 1047.\n\nMara")],
      },
      check: [["Café Lindenhof is Lindenhof Gastro GmbH, customer 1047", "Saved. Next time the tool knows mara@cafe-lindenhof.example."], ["“the red ones” is Red Label coffee, box of 6", "Two products fit. The last order was this one."], [`“Thursday” is ${thursday}`]],
      acts: [["Create order", "Order 7802 created", card("Order 7802 is in the ERP", ["Customer", "Lindenhof Gastro GmbH, 1047"], ["Product", "Red Label coffee, box of 6"], ["Quantity", "20 boxes"], ["Delivery", thursday]),
        reply("Mara", `Hello Mara,\n\nthank you, your order is confirmed.\n\n- Order 7802\n- 20 boxes of Red Label coffee, box of 6\n- Delivery on ${thursday}\n\nIf something is wrong, just reply to this email.\n\nKind regards`), "Order created, Mara informed", "Send confirmation"],
        ["Ask customer", "Question sent to Mara", reply("Mara", `Hello Mara,\n\nthank you for your order. Did I understand it correctly?\n\n- 20 boxes of Red Label coffee, box of 6\n- Delivery on ${thursday}\n\nA short yes is enough.\n\nKind regards`, "Yes, all correct. Thanks!\n\nMara")]],
    },
    {
      kind: "Delivery note", dir: "Suppliers", who: "Warehouse", org: "", mail: "warehouse@our-company.example", av: "W", c: "#3f6f63", at: "09:12",
      sub: "Photo of a delivery note", pre: "1 photo attached",
      body: file(560, "delivery-note.jpg", "0 0 1240 1120", "delivery-photo.jpg", 1240, 1120, "Photo of a delivery note from Brava Packaging", box(0, "M162 194 456 172 459 244 162 265") + box(1, "M653 362 885 344 889 385 656 403") + box(2, "M371 584 549 572 551 606 372 618M917 546 956 543 960 577 921 580") + box(3, "M372 659 490 651 491 686 372 693M926 621 965 619 970 654 930 656")),
      facts: [["Supplier", "Brava Packaging"], ["Our order", "PO-1042"], ["Paper cups 250 ml", "18 boxes"], ["Lids 80 mm", "20 boxes"]],
      check: [["2 boxes of paper cups are missing", "Ordered 20, delivered 18", 1], ["Lids are complete", "Ordered 20, delivered 20"], ["Belongs to our order PO-1042"]],
      to: "Brava Packaging", draft: "Hello,\n\nwe checked your delivery for our order PO-1042 and found a difference:\n\n- Paper cups 250 ml, box: ordered 20, delivered 18\n\nCould you please tell us how you want to solve this?\n\nThank you and best regards",
      acts: [["Send email", "Email sent to Brava Packaging", "draft"], ["Accept as it is", "Delivery accepted", card("Delivery is booked in the ERP", ["Our order", "PO-1042"], ["Paper cups 250 ml", "18 boxes, 2 still open"], ["Lids 80 mm", "20 boxes"]),
        reply("Brava Packaging", "Hello,\n\nwe received your delivery for our order PO-1042:\n\n- Paper cups 250 ml: 18 boxes instead of 20\n- Lids 80 mm: 20 boxes\n\nWe keep the 18 boxes. Please invoice only these and send the other 2 with the next delivery.\n\nKind regards"), "Accepted, supplier informed"]],
    },
    {
      kind: "Order status", dir: "Orders", who: "Sofia Brandt", org: "Kantine Nordlicht", mail: "sofia@kantine-nordlicht.example", av: "SB", c: "#8a6a2f", at: "09:03",
      sub: "Where is my order?", pre: "I ordered 12 boxes of Blue Label last week. It should have been here by now.",
      body: `<p>Hello,</p><p>I ordered ${m(0, "12 boxes of Blue Label")} last week (${m(1, "order 7764")}). It should have been here by now. When does it arrive? We only have coffee ${m(2, "until the weekend")}.</p><p>Thanks<br>Sofia Brandt<br>${m(3, "Kantine Nordlicht")}</p>`,
      facts: [["Customer", "Kantine Nordlicht"], ["Question", "When does the order arrive?"], ["Order", "7764, 12 boxes of Blue Label"], ["Urgent", "Yes, needs it before the weekend"]],
      check: [["Order 7764 belongs to Kantine Nordlicht"], ["The parcel is late", "It left our warehouse, but the carrier has a delay.", 1], [`New delivery day: ${arrives}`]],
      to: "Sofia Brandt", draft: `Hello Sofia,\n\nyour order 7764 has left our warehouse, but the carrier has a delay. The new delivery day is ${arrives}.\n\nI am sorry for the wait. If you run out of coffee before that, please tell us.\n\nKind regards`,
      acts: [["Send reply", "Reply sent to Sofia", "draft"], ["Call the carrier", "Call added to your tasks", call("Your task: call the carrier", [["Phone", "+49 30 23125 021"], ["Ask", "Where is order 7764?"]], "What did the carrier say?", "Sofia Brandt", "Carrier called",
        [`It arrives on ${arrives}`, `Hello Sofia,\n\nI just talked to the carrier. Your order 7764 arrives on ${arrives}.\n\nI am sorry for the wait.\n\nKind regards`],
        [`It arrives on ${later}`, `Hello Sofia,\n\nI just talked to the carrier. Your order 7764 arrives on ${later}, one day later than planned.\n\nI am sorry for the wait. If you run out of coffee before that, please tell us.\n\nKind regards`],
        ["The parcel is lost", `Hello Sofia,\n\nI just talked to the carrier. Unfortunately, your order 7764 got lost.\n\nWe are sending you 12 new boxes of Blue Label, free of charge. They arrive on ${later}.\n\nI am very sorry.\n\nKind regards`,
          card("Replacement order 7803 is in the ERP", ["Customer", "Kantine Nordlicht"], ["Product", "12 boxes of Blue Label"], ["Price", "Free of charge"], ["Delivery", later]), "Order 7803 created"])]],
    },
    {
      kind: "Complaint", dir: "Complaints", who: "Jonas Reuter", org: "Hotel Seeblick", mail: "einkauf@hotel-seeblick.example", av: "JR", c: "#4a5fa8", at: "08:55",
      sub: "THIRD TIME!!!", pre: "I am honestly speechless. This is the third time this month that something is wrong.",
      body: `<p>Hello,</p><p>I am honestly speechless. This is the ${m(0, "third time this month")} that something is wrong. We ordered Blue Label for our breakfast room (${m(1, "order 7731")}) and what did we get this morning? ${m(2, "Half of the boxes were open")} and the coffee was all over the pallet. I had 80 guests at breakfast and had to send someone to the supermarket. The supermarket!</p><p>I called you twice, ${m(3, "nobody picked up")}. My colleague also wrote on Monday, no answer.</p><p>We have been your customer for six years. I really like your coffee, but I can't work like this. Somebody needs to ${m(4, "call me TODAY")}.</p><p>Jonas Reuter<br>Hotel Seeblick</p>`,
      facts: [["Urgent", "Yes, wants a call today"], ["Order", "7731"], ["Problem", "Half of the boxes were open"], ["History", "Third delivery issue this month"]],
      to: "Jonas Reuter", draft: "Dear Jonas,\n\nWe are truly sorry to hear about the damaged delivery and the frustration this has caused. We take this very seriously and will look into it right away. We will be in touch with you shortly.\n\nKind regards,\nCustomer Service",
      acts: [["Send reply", "Reply sent to Jonas", "draft"], ["I will call", "Call added to your tasks", call("Your task: call Jonas Reuter today", [["Phone", "+49 30 23125 047"], ["About", "Order 7731, half of the boxes were open"], ["Good to know", "Third problem this month, customer for six years"]], "What did you agree with Jonas?", "Jonas Reuter", "Jonas called",
        ["We send 5 new boxes", `Dear Jonas,\n\nthank you for the call. As agreed, we send you 5 new boxes of Blue Label for the open ones from order 7731, free of charge. They arrive on ${arrives}.\n\nI am sorry for the trouble this month.\n\nKind regards`,
          card("Replacement order 7804 is in the ERP", ["Customer", "Hotel Seeblick"], ["Product", "5 boxes of Blue Label"], ["Price", "Free of charge"], ["Delivery", arrives]), "Order 7804 created"],
        ["We refund 5 boxes", "Dear Jonas,\n\nthank you for the call. As agreed, we refund the 5 open boxes from order 7731. You will get the credit note this week.\n\nI am sorry for the trouble this month.\n\nKind regards",
          card("Credit note is prepared in the ERP", ["Customer", "Hotel Seeblick"], ["For", "5 boxes of Blue Label, order 7731"], ["Next", "Accounting checks it and sends it"]), "Credit note prepared"],
        ["Jonas didn't answer", "Dear Jonas,\n\nI tried to call you today about order 7731, but I couldn't reach you.\n\nI am very sorry about the open boxes. When is a good time to call you?\n\nKind regards"])]],
    },
    {
      kind: "Payment reminder", dir: "Suppliers", who: "Papierhaus Linde", org: "", mail: "accounting@papierhaus-linde.example", av: "PL", c: "#4f6b7a", at: "08:31",
      sub: "Payment reminder, invoice RE-5518", pre: "Our invoice RE-5518 over 348.50 euros is still open.",
      body: `<p>Dear Sir or Madam,</p><p>our ${m(0, "invoice RE-5518")} over ${m(1, "348.50 euros")} is still open. It was ${m(2, "due on 10 December")}. Please pay ${m(3, "within 7 days")}.</p><p>Kind regards<br>Accounting, Papierhaus Linde</p>`,
      facts: [["Supplier", "Papierhaus Linde"], ["Invoice", "RE-5518"], ["Amount", "€348.50"], ["Due", "10 December"]],
      check: [["Already paid on 8 December", "Please don't pay it twice.", 1], ["The amount is the same", "Invoice €348.50, paid €348.50"], ["Papierhaus Linde is a known supplier"]],
      clip: "payment-RE-5518.pdf", to: "Papierhaus Linde", draft: "Hello,\n\nwe paid your invoice RE-5518 on 8 December, €348.50. The proof of payment is attached.\n\nCould you please check this on your side?\n\nKind regards",
      acts: [["Send proof", "Proof sent to Papierhaus Linde", "draft"], ["Ask accounting", "Question sent to accounting", reply("Accounting", "Hello,\n\nPapierhaus Linde says invoice RE-5518 over €348.50 is still open. Our system shows that we paid it on 8 December.\n\nCould you please check if the money arrived?\n\nThank you")]],
    },
    {
      kind: "Application", dir: "Applications", who: "Lena Vogt", org: "", mail: "lena.vogt@mail.example", av: "LV", c: "#85557d", at: "08:20",
      sub: "Application as warehouse coordinator", pre: "1 PDF attached",
      body: file(470, "application.pdf", "70 90 940 710", "application.jpg", 1112, 1120, "Job application of Lena Vogt", box(0, "M434 296H672V332H434") + box(1, "M232 382H358V416H232") + box(2, "M98 578H592V648H98") + box(3, "M98 727H280V762H98")),
      facts: [["Job", "Warehouse coordinator"], ["Can start", "1 February"], ["Experience", "Shipping lead, warehouse assistant"], ["Languages", "German, English"]],
      check: [["No score and no ranking", "The AI never judges a person."], ["Two interview times prepared", slots.join(" and ") + ", 10:00"]],
      acts: [...slots.map((t) => [`Invite ${t}`, "Invitation sent to Lena", reply("Lena Vogt", `Dear Lena,\n\nthank you for your application as warehouse coordinator. We would like to meet you.\n\nDoes ${t} at 10:00 work for you?\n\nKind regards`)]), ["Decide later", "Kept for later", card("Lena's application is kept", ["Reminder", day(next[2], { weekday: "long", day: "numeric", month: "long" })], ["Job", "Warehouse coordinator"]),
        reply("Lena Vogt", "Dear Lena,\n\nthank you for your application as warehouse coordinator. We have received it and will answer you soon.\n\nKind regards"), "Kept for later, Lena informed"]],
    },
    {
      kind: "Not sure", dir: "Other", who: "Ben", org: "", mail: "ben.k@mail.example", av: "B", c: "#5c5f68", at: "08:02",
      sub: "quick question", pre: "about what we discussed, is it still ok?",
      body: `<p>Hi,</p><p>about ${m(0, "what we discussed")}, is it still ok? And can you send me ${m(1, "the thing")}?</p><p>Ben</p>`,
      facts: [["Type", "Not clear"], ["From", "Ben, no company"], ["Wants", "An answer and “the thing”"]],
      check: [["The AI is not sure, so it doesn't guess", "Please choose a folder or ask Ben.", 1], ["Ben is not in the customer or supplier list", "", 1]],
      move: 1,
      acts: [["Ask Ben", "Question sent to Ben", reply("Ben", "Hi Ben,\n\nI am not sure what you mean. Which topic did we discuss, and what should I send you?\n\nKind regards")]],
    },
  ];
  const DIRS = { Orders: "bag", Suppliers: "truck", Complaints: "chat", Applications: "user", Other: "ask" };
  MAIL.forEach((x) => { x.level = 0; x.home = x.dir; x.first = x.draft && reply(x.to, x.draft); }); // 0 new, 1 read, 2 checked, 3 drafted and waiting for a decision

  const NOTES = { cloud: "Fast to set up, runs on any computer.", local: "Runs on your own computer or server. Messages never leave your company." };
  const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const wait = (ms) => new Promise((r) => setTimeout(r, still ? 0 : ms));
  let at = 0, run = 0, tab = "All", dir = "Inbox", busy = -1;

  const fits = (x) => (dir === "Inbox" || (dir === "Done" ? x.done : x.dir === dir)) && (tab === "All" || (tab === "Done") === !!x.done)
    && `${x.who} ${x.org} ${x.sub} ${x.pre} ${x.kind}`.toLowerCase().includes($("q").value.trim().toLowerCase());

  function side() {
    const open = (f) => MAIL.filter((x) => !x.done && f(x)).length || "";
    const item = (name, ic, n) => `<button type="button" data-dir="${name}" aria-current="${dir === name}" ${MAIL[at].dir === name ? 'class="here" title="The open email is in this folder"' : ""}>${icon(ic)}<span>${name}</span><em>${n}</em></button>`;
    $("nav").innerHTML = item("Inbox", "inbox", open(() => 1)) + item("Done", "tick", MAIL.filter((x) => x.done).length || "") + "<h2>Sorted by AI</h2>" + Object.entries(DIRS).map(([d, ic]) => item(d, ic, open((x) => x.dir === d))).join("");
    $("tabs").innerHTML = ["All", "To do", "Done"].map((t) => `<button type="button" data-tab="${t}" aria-pressed="${t === tab}">${t}</button>`).join("");
    const chip = (x, i) => x.done ? `<span class="chip fin">${icon("tick")}${x.done}</span>` : i === busy ? `<span class="chip">${icon("spark")}Reading…</span>` : x.level === 3 || x.out || x.asked || asks(x) ? `<span class="chip">${x.kind}</span><span class="chip wait">${calls(x) ? "Call to make" : x.out ? x.made ? "Email not sent yet" : "Not sent yet" : x.asked ? x.asked.got ? `${x.asked.d.to} answered` : `Waiting for ${x.asked.d.to}` : x.level === 3 ? "Waiting for you" : "Question for you"}</span>` : `<span class="chip">${x.kind}</span>`;
    const rows = MAIL.map((x, i) => fits(x) ? `<li data-i="${i}" class="${i === at ? "at" : ""} ${x.done ? "did" : x.level ? "" : "new"}"><i class="av" style="--c:${x.c};grid-row:1/4">${x.av}</i><span class="who">${x.who}${x.org ? `, ${x.org}` : ""}</span><time>${x.at}</time><button type="button" class="sub" ${i === at ? 'aria-current="true"' : ""}>${x.sub}</button><p class="pre">${x.pre}</p><div class="row">${chip(x, i)}</div></li>` : "").join("");
    const y = $("list").scrollTop;
    $("list").innerHTML = rows || `<li class="none" style="display:block;cursor:default">Nothing here.</li>`;
    $("list").scrollTop = y;
    MAIL.forEach((x, i) => {
      const li = $("list").querySelector(`[data-i="${i}"]`), c = li && [...li.querySelectorAll(".chip")].pop();
      if (!c || i === busy) return;
      const t = c.textContent;
      if (x.chip?.t !== t) x.chip = { t, at: x.chip ? Date.now() : 0 };
      light(c, x.chip.at);
    });
  }

  const asks = (x) => x.ask && !x.done && x.level === 1 && !x.known && !x.out && !x.asked && busy !== MAIL.indexOf(x);
  const calls = (x) => x.made?.list && !x.said;
  const waits = (x) => x.asked && !x.asked.got;
  const letter = (x, d, sent = x.done) => `<section class="card ai draft ${sent ? "sent" : ""}"><header>${icon(sent ? "tick" : "pen")}<b>${sent ? "Email" : "Draft"} to ${d.to}</b>${sent ? `<em class="chip fin">${icon("tick")}Sent</em>` : `<em class="chip wait">Draft, not sent</em>`}</header><textarea aria-label="Email to ${d.to}" spellcheck="false" rows="${d.text.split("\n").length + 1}" ${sent ? "readonly" : ""}>${(d.now ?? d.text).replace(/&/g, "&amp;").replace(/</g, "&lt;")}</textarea>${d === x.first && x.clip ? `<p class="clip">${icon("clip")}${x.clip}</p>` : ""}</section>`;
  const talk = (x) => letter(x, x.asked.d, true) + (x.asked.got ? `<section class="card ai"><header>${icon("chat")}<b>${x.asked.d.to} answered</b><span>Just now</span></header><p class="answer">${x.asked.d.back.replace(/\n/g, "<br>")}</p></section>` : "");
  const results = (x) => {
    const last = x.level;
    const stop = asks(x), miss = x.miss;
    return (last >= 1 ? `<section class="card ai"><header>${icon("spark")}<b>AI read this message</b></header><dl>${x.facts.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join("")}</dl></section>` : "")
      + (stop ? `<section class="card ai ask"><header>${icon("ask")}<b>${x.ask.q}</b><span>1 question</span></header><p>${x.ask.why}</p><ul>${x.ask.list.map(([n, s, tag], i) => `<li><button type="button" data-pick="${i}" class="${i === miss ? "miss" : ""}"><span><b>${n}</b><small>${s}</small></span>${tag ? `<em class="chip fin">${tag}</em>` : ""}${icon("next")}</button></li>`).join("")}</ul>${miss === undefined ? "" : `<p class="warn" role="alert">${icon("warn")}${x.ask.wrong}</p>`}</section>` : "")
      + (x.asked?.early ? talk(x) : "")
      + (last >= 2 && x.check ? `<section class="card ai"><header>${icon("tick")}<b>Rules check</b><span>Without AI</span></header><ul class="chk" style="border:0">${x.check.map(([b, s, bad]) => `<li class="${bad ? "bad" : ""}">${icon(bad ? "warn" : "tick")}<div>${b}${s ? ` <span><br>${s}</span>` : ""}</div></li>`).join("")}</ul></section>` : "")
      + (x.asked && !x.asked.early ? talk(x) : "")
      + (x.made ? `<section class="card ai"><header>${icon("tick")}<b>${x.made.title}</b></header><dl>${[...x.made.rows, ...(x.said ? [["Answer", x.said.said]] : [])].map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join("")}</dl></section>` : "")
      + (x.said?.booked ? `<section class="card ai"><header>${icon("tick")}<b>${x.said.booked.title}</b></header><dl>${x.said.booked.rows.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join("")}</dl></section>` : "")
      + (calls(x) ? `<section class="card ai ask"><header>${icon("ask")}<b>${x.made.q}</b><span>After the call</span></header><ul>${x.made.list.map((c, i) => `<li><button type="button" data-said="${i}"><span><b>${c.said}</b></span>${icon("next")}</button></li>`).join("")}</ul></section>` : "")
      + (x.out ? letter(x, x.out) : last >= 3 && x.first && !x.done && !x.made ? letter(x, x.first) : "");
  };

  // A new card or a new status lights up once and then fades to its normal color.
  const LIGHT = 2600;
  const light = (el, since) => { const t = Date.now() - since; el.classList.toggle("lit", t < LIGHT); el.style.setProperty("--t", `${-t}ms`); };
  function glow(x) {
    const was = x.born || {}, now = {};
    for (const c of $("res").querySelectorAll(".card")) {
      let k = c.querySelector("b").textContent;
      while (k in now) k += "+";
      light(c, now[k] = was[k] || Date.now());
    }
    x.born = now;
  }

  function foot() {
    const x = MAIL[at], left = MAIL.some((y) => !y.done);
    return x.done ? `<p>${icon("tick")}<b>${x.done}</b></p><button type="button" class="btn" data-undo>Undo</button><button type="button" class="btn go" data-next>${left ? `Next message${icon("next")}` : "Start again"}</button>`
      : busy === at ? `<p>Reading…</p><button type="button" class="btn go" disabled>${icon("spark")}Read with AI</button>`
      : x.out && x.made ? `<p>${icon("tick")}<b>${x.act[1]}</b></p><button type="button" class="btn" data-undo>Undo</button><button type="button" class="btn" data-skip>No email</button><button type="button" class="btn go" data-send>${x.act[5] || "Send email"}</button>`
      : calls(x) ? `<p>${icon("tick")}<b>${x.act[1]}</b></p><button type="button" class="btn" data-undo>Undo</button><button type="button" class="btn" data-next>Call later</button>`
      : x.out ? `<p>Read it, change it, then send it.</p><button type="button" class="btn" data-cancel>Cancel</button><button type="button" class="btn go" data-send>Send${icon("next")}</button>`
      : waits(x) ? `<p>Waiting for ${x.asked.d.to}'s answer</p><button type="button" class="btn" data-undo>Undo</button><button type="button" class="btn go" data-next>Next message${icon("next")}</button>`
      : asks(x) ? `<p>Which customer is it?</p><button type="button" class="btn" data-none>${x.ask.none[0]}</button>`
      : x.level < 3 ? `<p>Nothing happens without your click.</p><button type="button" class="btn go" data-read>${icon("spark")}Read with AI</button>`
      : `<p>You decide</p>${x.acts.map(([a, , d], i) => x.asked && d.back ? "" : `<button type="button" class="btn ${i ? "" : "go"}" data-act="${i}">${a}</button>`).join("")}${x.move ? `<select class="btn" id="move" aria-label="Move to a folder"><option value="">Move to…</option>${Object.keys(DIRS).filter((d) => d !== "Other").map((d) => `<option>${d}</option>`).join("")}</select>` : ""}`;
  }

  function pane() {
    const x = MAIL[at];
    $("pane").innerHTML = `<div class="bar"><button type="button" class="btn back" data-back>${icon("back")}Inbox</button><h2>${x.sub}</h2><span class="chip">${x.kind}</span></div>
      <div id="scroll"><article class="card ${x.level || x.done ? "read" : ""}" id="mail"><header><i class="av" style="--c:${x.c}">${x.av}</i><div><b>${x.who}</b><small>${x.mail}</small></div><time>${x.at}</time></header><div class="body">${x.body}</div></article><div id="res" style="margin-top:12px" aria-live="polite">${results(x)}</div></div>
      <div class="foot" id="foot">${foot()}</div>`;
    glow(x);
  }
  const end = () => $("scroll").scrollTo({ top: 9999, behavior: still ? "auto" : "smooth" });
  const fresh = (x) => { x.level = 0; x.dir = x.home; for (const k of ["done", "known", "miss", "out", "made", "act", "asked", "said", "born", "chip"]) delete x[k]; for (const a of [...x.acts, ...x.acts.flatMap((a) => a[2].list?.map((c) => c.act) || []), x.ask?.none, [0, 0, x.first]]) for (const d of a || []) if (d?.text) delete d.now; };
  function act(x, a) {
    x.act = a;
    if (a[2] === "draft") { x.out = x.first; x.done = a[1]; }
    else if (a[2].text) x.out = a[2];
    else { x.made = a[2]; if (a[3]) x.out = a[3]; else if (!a[2].list) x.done = a[1]; }
    update(); end();
  }
  // Undo always brings the message back to the inbox, open and not done.
  function undo(x) {
    if (x.said) { delete x.said; delete x.out; delete x.done; x.act = x.acts.find((a) => a[2] === x.made); dir = "Inbox"; tab = "All"; $("q").value = ""; open(at); return end(); }
    if (x.made || x.out === x.first) delete x.out;
    if (waits(x)) { x.out = x.asked.d; delete x.asked; }
    delete x.done; delete x.made;
    x.dir = x.home; dir = "Inbox"; tab = "All"; $("q").value = "";
    open(at); end();
  }
  // The demo plays the customer's answer, then the message goes on where it stopped.
  async function ask(x) {
    const q = x.asked = { d: x.out, early: x.level === 1 };
    delete x.out; update(); end();
    await new Promise((r) => setTimeout(r, 2200));
    if (x.asked !== q) return;
    q.got = true;
    const here = MAIL[at] === x;
    if (q.early) { x.known = true; delete x.miss; if (here) return read(2); x.level = 3; }
    if (here) { update(); end(); } else side();
  }
  const update = () => { $("res").innerHTML = results(MAIL[at]); $("foot").innerHTML = foot(); glow(MAIL[at]); side(); };

  function open(i, show = true) {
    if (busy >= 0) { MAIL[busy].level = 0; delete MAIL[busy].known; busy = -1; }
    run++; at = i;
    $("app").classList.toggle("open", show);
    side(); pane();
    const row = root.querySelector("#list .at");
    if (row) { const l = $("list"), top = row.offsetTop - l.offsetTop; if (top < l.scrollTop) l.scrollTop = top; else if (top + row.offsetHeight > l.scrollTop + l.clientHeight) l.scrollTop = top + row.offsetHeight - l.clientHeight; }
  }

  async function read(from = 1) {
    const mine = ++run, x = MAIL[at];
    busy = at;
    $("mail").classList.add("read");
    $("foot").innerHTML = foot(); side();
    if (from === 1) await wait(1200);
    for (const n of [1, 2, 3].slice(from - 1)) {
      if (mine !== run) return;
      x.level = n;
      const stop = n === 1 && x.ask && !x.known;
      if (n === 3 || stop) busy = -1;
      update();
      $("scroll").scrollTo({ top: n === 1 && !stop ? $("res").offsetTop - $("scroll").offsetTop - 90 : 9999, behavior: still ? "auto" : "smooth" });
      if (stop) return;
      if ((n === 1 && x.check) || (n === 2 && x.draft)) await wait(900);
    }
  }

  $("app").onclick = (e) => {
    const b = e.target.closest("button"), li = e.target.closest("#list li[data-i]"), x = MAIL[at];
    if (li) return open(+li.dataset.i);
    if (!b) return;
    const d = b.dataset;
    if (d.dir) { dir = d.dir; tab = "All"; side(); const i = MAIL.findIndex(fits); if (i >= 0 && !fits(x)) open(i, false); }
    else if (d.tab) { tab = d.tab; side(); }
    else if ("back" in d) $("app").classList.remove("open");
    else if ("read" in d) read();
    else if (d.pick) { if (d.pick === "0") { x.known = true; delete x.miss; read(2); } else { x.miss = +d.pick; update(); $("scroll").scrollTo({ top: 9999 }); } }
    else if ("none" in d) act(x, x.ask.none);
    else if ("send" in d) { if (x.out.back) return ask(x); x.done = x.act[4] || x.act[1]; update(); end(); }
    else if ("skip" in d) { delete x.out; x.done = x.act[1]; update(); end(); }
    else if (d.said) { x.said = x.made.list[d.said]; x.act = x.said.act; x.out = x.act[3]; update(); end(); }
    else if ("cancel" in d) { delete x.out; update(); end(); }
    else if (d.act) act(x, x.acts[d.act]);
    else if ("undo" in d) undo(x);
    else if ("next" in d) {
      let i = MAIL.findIndex((y, n) => !y.done && n !== at);
      if (i < 0) i = MAIL.findIndex((y) => !y.done);
      if (i < 0) { MAIL.forEach(fresh); i = 0; }
      dir = "Inbox"; tab = "All"; $("q").value = "";
      open(i);
    }
  };
  $("pane").oninput = (e) => { if (e.target.matches("textarea")) (MAIL[at].out || MAIL[at].first).now = e.target.value; };
  $("pane").onchange = (e) => { if (e.target.id === "move" && e.target.value) { const x = MAIL[at]; x.dir = e.target.value; x.done = `Moved to ${x.dir}`; update(); } };
  $("q").oninput = side;
  const note = () => ($("note").textContent = `${NOTES[root.querySelector("[name=mode]:checked").value]} Demo with recorded AI answers.`);
  $("modes").onchange = note;
  note();
  open(0, false);
}

const { useState, useEffect, useRef } = React, LOGO_PATH = "mylegacylogo.png", IC = {
  teal: "#1a6b62",
  tealMid: "#2a9d8f",
  tealLight: "#e0f2ee",
  coral: "#e8784a",
  coralLight: "#fde8dc",
  gold: "#c4933a",
  goldLight: "#fdf3dc",
  white: "#ffffff"
}, Ic = {
  CreateWill: ({ size: t = 24 }) => /* @__PURE__ */ React.createElement("svg", { width: t, height: t, viewBox: "0 0 40 40", fill: "none" }, /* @__PURE__ */ React.createElement("rect", { x: "6", y: "4", width: "22", height: "28", rx: "3", fill: IC.tealLight }), /* @__PURE__ */ React.createElement("rect", { x: "8", y: "6", width: "22", height: "28", rx: "3", fill: IC.white, stroke: IC.teal, strokeWidth: "1.5" }), /* @__PURE__ */ React.createElement("line", { x1: "13", y1: "13", x2: "27", y2: "13", stroke: IC.teal, strokeWidth: "1.5", strokeLinecap: "round" }), /* @__PURE__ */ React.createElement("line", { x1: "13", y1: "18", x2: "27", y2: "18", stroke: IC.teal, strokeWidth: "1.5", strokeLinecap: "round" }), /* @__PURE__ */ React.createElement("line", { x1: "13", y1: "23", x2: "21", y2: "23", stroke: IC.teal, strokeWidth: "1.5", strokeLinecap: "round" }), /* @__PURE__ */ React.createElement("circle", { cx: "30", cy: "30", r: "8", fill: IC.coral }), /* @__PURE__ */ React.createElement("line", { x1: "30", y1: "26", x2: "30", y2: "34", stroke: IC.white, strokeWidth: "2", strokeLinecap: "round" }), /* @__PURE__ */ React.createElement("line", { x1: "26", y1: "30", x2: "34", y2: "30", stroke: IC.white, strokeWidth: "2", strokeLinecap: "round" })),
  EditWill: ({ size: t = 24 }) => /* @__PURE__ */ React.createElement("svg", { width: t, height: t, viewBox: "0 0 40 40", fill: "none" }, /* @__PURE__ */ React.createElement("rect", { x: "6", y: "4", width: "22", height: "28", rx: "3", fill: IC.tealLight }), /* @__PURE__ */ React.createElement("rect", { x: "8", y: "6", width: "22", height: "28", rx: "3", fill: IC.white, stroke: IC.teal, strokeWidth: "1.5" }), /* @__PURE__ */ React.createElement("line", { x1: "13", y1: "13", x2: "27", y2: "13", stroke: IC.teal, strokeWidth: "1.5", strokeLinecap: "round" }), /* @__PURE__ */ React.createElement("line", { x1: "13", y1: "18", x2: "27", y2: "18", stroke: IC.teal, strokeWidth: "1.5", strokeLinecap: "round" }), /* @__PURE__ */ React.createElement("line", { x1: "13", y1: "23", x2: "20", y2: "23", stroke: IC.teal, strokeWidth: "1.5", strokeLinecap: "round" }), /* @__PURE__ */ React.createElement("circle", { cx: "30", cy: "30", r: "8", fill: IC.coral }), /* @__PURE__ */ React.createElement("path", { d: "M27 32l1.5-1.5 3-3 1.5 1.5-3 3L28.5 33.5 27 34l0-2z", fill: IC.white }), /* @__PURE__ */ React.createElement("path", { d: "M31.5 27.5l1.5-1.5 1 1-1.5 1.5-1-1z", fill: IC.white })),
  Calculate: ({ size: t = 24 }) => /* @__PURE__ */ React.createElement("svg", { width: t, height: t, viewBox: "0 0 40 40", fill: "none" }, /* @__PURE__ */ React.createElement("rect", { x: "6", y: "6", width: "28", height: "28", rx: "4", fill: IC.tealLight }), /* @__PURE__ */ React.createElement("rect", { x: "8", y: "8", width: "24", height: "24", rx: "3", fill: IC.white, stroke: IC.teal, strokeWidth: "1.5" }), /* @__PURE__ */ React.createElement("rect", { x: "12", y: "12", width: "16", height: "6", rx: "1.5", fill: IC.tealLight, stroke: IC.teal, strokeWidth: "1" }), /* @__PURE__ */ React.createElement("circle", { cx: "14.5", cy: "24.5", r: "2", fill: IC.coral }), /* @__PURE__ */ React.createElement("circle", { cx: "20", cy: "24.5", r: "2", fill: IC.teal }), /* @__PURE__ */ React.createElement("circle", { cx: "25.5", cy: "24.5", r: "2", fill: IC.teal }), /* @__PURE__ */ React.createElement("circle", { cx: "14.5", cy: "29.5", r: "2", fill: IC.teal }), /* @__PURE__ */ React.createElement("circle", { cx: "20", cy: "29.5", r: "2", fill: IC.teal }), /* @__PURE__ */ React.createElement("circle", { cx: "25.5", cy: "29.5", r: "2", fill: IC.coral })),
  Edit: ({ size: t = 24 }) => /* @__PURE__ */ React.createElement("svg", { width: t, height: t, viewBox: "0 0 40 40", fill: "none" }, /* @__PURE__ */ React.createElement("circle", { cx: "20", cy: "20", r: "16", fill: IC.tealLight }), /* @__PURE__ */ React.createElement("path", { d: "M13 27l2-2 8-8 2 2-8 8-2.5 1-.5-1z", fill: IC.teal }), /* @__PURE__ */ React.createElement("path", { d: "M23 17l2-2 3 3-2 2-3-3z", fill: IC.coral }), /* @__PURE__ */ React.createElement("path", { d: "M25 15l1.5-1.5a1.5 1.5 0 012 2L27 17l-2-2z", fill: IC.coral }), /* @__PURE__ */ React.createElement("line", { x1: "13", y1: "27", x2: "27", y2: "27", stroke: IC.teal, strokeWidth: "1.5", strokeLinecap: "round" })),
  Delete: ({ size: t = 24 }) => /* @__PURE__ */ React.createElement("svg", { width: t, height: t, viewBox: "0 0 40 40", fill: "none" }, /* @__PURE__ */ React.createElement("circle", { cx: "20", cy: "20", r: "16", fill: IC.coralLight }), /* @__PURE__ */ React.createElement("rect", { x: "13", y: "17", width: "14", height: "13", rx: "2", fill: IC.coralLight, stroke: IC.coral, strokeWidth: "1.5" }), /* @__PURE__ */ React.createElement("line", { x1: "11", y1: "14", x2: "29", y2: "14", stroke: IC.coral, strokeWidth: "1.5", strokeLinecap: "round" }), /* @__PURE__ */ React.createElement("path", { d: "M17 14v-2a1 1 0 011-1h4a1 1 0 011 1v2", stroke: IC.coral, strokeWidth: "1.5", fill: "none" }), /* @__PURE__ */ React.createElement("line", { x1: "17", y1: "20", x2: "17", y2: "26", stroke: IC.coral, strokeWidth: "1.5", strokeLinecap: "round" }), /* @__PURE__ */ React.createElement("line", { x1: "23", y1: "20", x2: "23", y2: "26", stroke: IC.coral, strokeWidth: "1.5", strokeLinecap: "round" })),
  Print: ({ size: t = 24 }) => /* @__PURE__ */ React.createElement("svg", { width: t, height: t, viewBox: "0 0 40 40", fill: "none" }, /* @__PURE__ */ React.createElement("rect", { x: "10", y: "16", width: "20", height: "14", rx: "2", fill: IC.tealLight, stroke: IC.teal, strokeWidth: "1.5" }), /* @__PURE__ */ React.createElement("rect", { x: "13", y: "10", width: "14", height: "9", rx: "1", fill: IC.white, stroke: IC.teal, strokeWidth: "1.5" }), /* @__PURE__ */ React.createElement("rect", { x: "13", y: "24", width: "14", height: "8", rx: "1", fill: IC.white, stroke: IC.teal, strokeWidth: "1.5" }), /* @__PURE__ */ React.createElement("line", { x1: "16", y1: "26.5", x2: "24", y2: "26.5", stroke: IC.teal, strokeWidth: "1", strokeLinecap: "round" }), /* @__PURE__ */ React.createElement("line", { x1: "16", y1: "28.5", x2: "24", y2: "28.5", stroke: IC.teal, strokeWidth: "1", strokeLinecap: "round" }), /* @__PURE__ */ React.createElement("circle", { cx: "27", cy: "20", r: "2", fill: IC.coral })),
  Save: ({ size: t = 24 }) => /* @__PURE__ */ React.createElement("svg", { width: t, height: t, viewBox: "0 0 40 40", fill: "none" }, /* @__PURE__ */ React.createElement("circle", { cx: "20", cy: "20", r: "16", fill: IC.tealLight }), /* @__PURE__ */ React.createElement("path", { d: "M12 28v-2a2 2 0 012-2h12a2 2 0 012 2v2", stroke: IC.teal, strokeWidth: "1.5", strokeLinecap: "round", fill: "none" }), /* @__PURE__ */ React.createElement("line", { x1: "20", y1: "12", x2: "20", y2: "24", stroke: IC.teal, strokeWidth: "1.5", strokeLinecap: "round" }), /* @__PURE__ */ React.createElement("path", { d: "M15 20l5 5 5-5", stroke: IC.coral, strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })),
  Export: ({ size: t = 24 }) => /* @__PURE__ */ React.createElement("svg", { width: t, height: t, viewBox: "0 0 40 40", fill: "none" }, /* @__PURE__ */ React.createElement("circle", { cx: "20", cy: "20", r: "16", fill: IC.tealLight }), /* @__PURE__ */ React.createElement("rect", { x: "12", y: "22", width: "16", height: "8", rx: "2", fill: IC.white, stroke: IC.teal, strokeWidth: "1.5" }), /* @__PURE__ */ React.createElement("line", { x1: "20", y1: "10", x2: "20", y2: "22", stroke: IC.teal, strokeWidth: "1.5", strokeLinecap: "round" }), /* @__PURE__ */ React.createElement("path", { d: "M15 15l5-5 5 5", stroke: IC.coral, strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" }), /* @__PURE__ */ React.createElement("line", { x1: "16", y1: "26", x2: "24", y2: "26", stroke: IC.teal, strokeWidth: "1", strokeLinecap: "round" })),
  Import: ({ size: t = 24 }) => /* @__PURE__ */ React.createElement("svg", { width: t, height: t, viewBox: "0 0 40 40", fill: "none" }, /* @__PURE__ */ React.createElement("circle", { cx: "20", cy: "20", r: "16", fill: IC.coralLight }), /* @__PURE__ */ React.createElement("rect", { x: "12", y: "22", width: "16", height: "8", rx: "2", fill: IC.white, stroke: IC.coral, strokeWidth: "1.5" }), /* @__PURE__ */ React.createElement("line", { x1: "20", y1: "10", x2: "20", y2: "22", stroke: IC.coral, strokeWidth: "1.5", strokeLinecap: "round" }), /* @__PURE__ */ React.createElement("path", { d: "M15 17l5 5 5-5", stroke: IC.coral, strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" }), /* @__PURE__ */ React.createElement("line", { x1: "16", y1: "26", x2: "24", y2: "26", stroke: IC.coral, strokeWidth: "1", strokeLinecap: "round" })),
  Lock: ({ size: t = 24 }) => /* @__PURE__ */ React.createElement("svg", { width: t, height: t, viewBox: "0 0 40 40", fill: "none" }, /* @__PURE__ */ React.createElement("circle", { cx: "20", cy: "20", r: "16", fill: IC.tealLight }), /* @__PURE__ */ React.createElement("rect", { x: "13", y: "19", width: "14", height: "11", rx: "2", fill: IC.teal }), /* @__PURE__ */ React.createElement("path", { d: "M15 19v-4a5 5 0 0110 0v4", stroke: IC.teal, strokeWidth: "2", fill: "none", strokeLinecap: "round" }), /* @__PURE__ */ React.createElement("circle", { cx: "20", cy: "24", r: "2", fill: IC.coral }), /* @__PURE__ */ React.createElement("line", { x1: "20", y1: "26", x2: "20", y2: "28", stroke: IC.coral, strokeWidth: "1.5", strokeLinecap: "round" })),
  Unlock: ({ size: t = 24 }) => /* @__PURE__ */ React.createElement("svg", { width: t, height: t, viewBox: "0 0 40 40", fill: "none" }, /* @__PURE__ */ React.createElement("circle", { cx: "20", cy: "20", r: "16", fill: IC.coralLight }), /* @__PURE__ */ React.createElement("rect", { x: "13", y: "19", width: "14", height: "11", rx: "2", fill: IC.coral }), /* @__PURE__ */ React.createElement("path", { d: "M15 19v-4a5 5 0 0110 0", stroke: IC.teal, strokeWidth: "2", fill: "none", strokeLinecap: "round" }), /* @__PURE__ */ React.createElement("circle", { cx: "20", cy: "24", r: "2", fill: IC.white }), /* @__PURE__ */ React.createElement("line", { x1: "20", y1: "26", x2: "20", y2: "28", stroke: IC.white, strokeWidth: "1.5", strokeLinecap: "round" })),
  Settings: ({ size: t = 24 }) => {
    const e = [0, 45, 90, 135, 180, 225, 270, 315].map((l) => {
      const A = l * Math.PI / 180;
      return { x1: 20 + Math.cos(A) * 7, y1: 20 + Math.sin(A) * 7, x2: 20 + Math.cos(A) * 10, y2: 20 + Math.sin(A) * 10 };
    });
    return /* @__PURE__ */ React.createElement("svg", { width: t, height: t, viewBox: "0 0 40 40", fill: "none" }, /* @__PURE__ */ React.createElement("circle", { cx: "20", cy: "20", r: "16", fill: IC.tealLight }), e.map((l, A) => /* @__PURE__ */ React.createElement("line", { key: A, x1: l.x1, y1: l.y1, x2: l.x2, y2: l.y2, stroke: IC.teal, strokeWidth: "2.5", strokeLinecap: "round" })), /* @__PURE__ */ React.createElement("circle", { cx: "20", cy: "20", r: "4", fill: IC.teal }), /* @__PURE__ */ React.createElement("circle", { cx: "20", cy: "20", r: "2", fill: IC.coral }));
  },
  Warning: ({ size: t = 24 }) => /* @__PURE__ */ React.createElement("svg", { width: t, height: t, viewBox: "0 0 40 40", fill: "none" }, /* @__PURE__ */ React.createElement("path", { d: "M20 6L36 32H4L20 6z", fill: IC.goldLight }), /* @__PURE__ */ React.createElement("path", { d: "M20 8L34 31H6L20 8z", stroke: IC.gold, strokeWidth: "1.5", fill: "none", strokeLinejoin: "round" }), /* @__PURE__ */ React.createElement("line", { x1: "20", y1: "17", x2: "20", y2: "24", stroke: IC.gold, strokeWidth: "2", strokeLinecap: "round" }), /* @__PURE__ */ React.createElement("circle", { cx: "20", cy: "27.5", r: "1.5", fill: IC.gold })),
  Sun: ({ size: t = 24 }) => {
    const e = [0, 45, 90, 135, 180, 225, 270, 315].map((l) => {
      const A = l * Math.PI / 180;
      return { x1: 20 + Math.cos(A) * 9, y1: 20 + Math.sin(A) * 9, x2: 20 + Math.cos(A) * 13, y2: 20 + Math.sin(A) * 13 };
    });
    return /* @__PURE__ */ React.createElement("svg", { width: t, height: t, viewBox: "0 0 40 40", fill: "none" }, e.map((l, A) => /* @__PURE__ */ React.createElement("line", { key: A, x1: l.x1, y1: l.y1, x2: l.x2, y2: l.y2, stroke: IC.gold, strokeWidth: "2", strokeLinecap: "round" })), /* @__PURE__ */ React.createElement("circle", { cx: "20", cy: "20", r: "6", fill: IC.gold }), /* @__PURE__ */ React.createElement("circle", { cx: "20", cy: "20", r: "4", fill: IC.goldLight }));
  },
  Moon: ({ size: t = 24 }) => /* @__PURE__ */ React.createElement("svg", { width: t, height: t, viewBox: "0 0 40 40", fill: "none" }, /* @__PURE__ */ React.createElement("circle", { cx: "20", cy: "20", r: "16", fill: "#1a2535" }), /* @__PURE__ */ React.createElement("path", { d: "M24 10a10 10 0 100 20 8 8 0 010-20z", fill: IC.goldLight, stroke: IC.gold, strokeWidth: "1" })),
  Bank: ({ size: t = 24 }) => /* @__PURE__ */ React.createElement("svg", { width: t, height: t, viewBox: "0 0 40 40", fill: "none" }, /* @__PURE__ */ React.createElement("circle", { cx: "20", cy: "20", r: "16", fill: IC.tealLight }), /* @__PURE__ */ React.createElement("polygon", { points: "20,10 30,16 10,16", fill: IC.teal }), /* @__PURE__ */ React.createElement("rect", { x: "13", y: "16", width: "3", height: "9", fill: IC.teal }), /* @__PURE__ */ React.createElement("rect", { x: "18.5", y: "16", width: "3", height: "9", fill: IC.teal }), /* @__PURE__ */ React.createElement("rect", { x: "24", y: "16", width: "3", height: "9", fill: IC.teal }), /* @__PURE__ */ React.createElement("rect", { x: "11", y: "25", width: "18", height: "2.5", rx: "1", fill: IC.coral })),
  Deductions: ({ size: t = 24 }) => /* @__PURE__ */ React.createElement("svg", { width: t, height: t, viewBox: "0 0 40 40", fill: "none" }, /* @__PURE__ */ React.createElement("circle", { cx: "20", cy: "20", r: "16", fill: IC.coralLight }), /* @__PURE__ */ React.createElement("path", { d: "M12 28l16-16", stroke: IC.coral, strokeWidth: "1.5", strokeLinecap: "round" }), /* @__PURE__ */ React.createElement("polyline", { points: "12,18 12,28 22,28", stroke: IC.coral, strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" }), /* @__PURE__ */ React.createElement("circle", { cx: "28", cy: "14", r: "3", fill: IC.coralLight, stroke: IC.coral, strokeWidth: "1.5" })),
  Scale: ({ size: t = 24 }) => /* @__PURE__ */ React.createElement("svg", { width: t, height: t, viewBox: "0 0 40 40", fill: "none" }, /* @__PURE__ */ React.createElement("circle", { cx: "20", cy: "20", r: "16", fill: IC.tealLight }), /* @__PURE__ */ React.createElement("line", { x1: "20", y1: "11", x2: "20", y2: "30", stroke: IC.teal, strokeWidth: "1.5", strokeLinecap: "round" }), /* @__PURE__ */ React.createElement("line", { x1: "14", y1: "30", x2: "26", y2: "30", stroke: IC.teal, strokeWidth: "1.5", strokeLinecap: "round" }), /* @__PURE__ */ React.createElement("line", { x1: "20", y1: "14", x2: "12", y2: "18", stroke: IC.teal, strokeWidth: "1.5", strokeLinecap: "round" }), /* @__PURE__ */ React.createElement("line", { x1: "20", y1: "14", x2: "28", y2: "18", stroke: IC.teal, strokeWidth: "1.5", strokeLinecap: "round" }), /* @__PURE__ */ React.createElement("path", { d: "M9 18 Q12 22 15 18", stroke: IC.coral, strokeWidth: "1.5", fill: IC.coralLight, strokeLinecap: "round" }), /* @__PURE__ */ React.createElement("path", { d: "M25 18 Q28 22 31 18", stroke: IC.teal, strokeWidth: "1.5", fill: IC.tealLight, strokeLinecap: "round" })),
  CheckCircle: ({ size: t = 24 }) => /* @__PURE__ */ React.createElement("svg", { width: t, height: t, viewBox: "0 0 40 40", fill: "none" }, /* @__PURE__ */ React.createElement("circle", { cx: "20", cy: "20", r: "16", fill: IC.tealLight }), /* @__PURE__ */ React.createElement("circle", { cx: "20", cy: "20", r: "10", fill: IC.teal }), /* @__PURE__ */ React.createElement("polyline", { points: "14,20 18,24 26,16", stroke: IC.white, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })),
  Mosque: ({ size: t = 24 }) => /* @__PURE__ */ React.createElement("svg", { width: t, height: t, viewBox: "0 0 40 40", fill: "none" }, /* @__PURE__ */ React.createElement("rect", { x: "10", y: "20", width: "20", height: "14", rx: "1", fill: IC.tealLight, stroke: IC.teal, strokeWidth: "1.5" }), /* @__PURE__ */ React.createElement("path", { d: "M14 20v-4a6 6 0 0112 0v4", fill: IC.teal, stroke: IC.teal, strokeWidth: "1" }), /* @__PURE__ */ React.createElement("path", { d: "M18 16 Q20 12 22 16", fill: IC.coralLight, stroke: IC.coral, strokeWidth: "1" }), /* @__PURE__ */ React.createElement("rect", { x: "17", y: "26", width: "6", height: "8", rx: "3", fill: IC.teal }), /* @__PURE__ */ React.createElement("circle", { cx: "20", cy: "11", r: "1.5", fill: IC.coral }), /* @__PURE__ */ React.createElement("line", { x1: "10", y1: "20", x2: "10", y2: "34", stroke: IC.teal, strokeWidth: "1.5" }), /* @__PURE__ */ React.createElement("line", { x1: "30", y1: "20", x2: "30", y2: "34", stroke: IC.teal, strokeWidth: "1.5" })),
  Scroll: ({ size: t = 24 }) => /* @__PURE__ */ React.createElement("svg", { width: t, height: t, viewBox: "0 0 40 40", fill: "none" }, /* @__PURE__ */ React.createElement("path", { d: "M10 8 Q10 5 13 5h18q3 0 3 3v22q0 3-3 3H11q-3 0-3-3", fill: IC.white, stroke: IC.teal, strokeWidth: "1.5" }), /* @__PURE__ */ React.createElement("path", { d: "M7 10 Q7 7 10 7", stroke: IC.teal, strokeWidth: "1.5", fill: "none" }), /* @__PURE__ */ React.createElement("path", { d: "M7 30 Q7 33 10 33", stroke: IC.teal, strokeWidth: "1.5", fill: "none" }), /* @__PURE__ */ React.createElement("line", { x1: "14", y1: "14", x2: "26", y2: "14", stroke: IC.teal, strokeWidth: "1.2", strokeLinecap: "round" }), /* @__PURE__ */ React.createElement("line", { x1: "14", y1: "18", x2: "26", y2: "18", stroke: IC.teal, strokeWidth: "1.2", strokeLinecap: "round" }), /* @__PURE__ */ React.createElement("line", { x1: "14", y1: "22", x2: "22", y2: "22", stroke: IC.teal, strokeWidth: "1.2", strokeLinecap: "round" }), /* @__PURE__ */ React.createElement("path", { d: "M22 27 Q24 25 26 27 Q28 29 26 31 L22 31 Q20 29 22 27z", fill: IC.coral })),
  Book: ({ size: t = 24 }) => /* @__PURE__ */ React.createElement("svg", { width: t, height: t, viewBox: "0 0 40 40", fill: "none" }, /* @__PURE__ */ React.createElement("path", { d: "M10 10 Q10 8 12 8h8v24h-8 Q10 32 10 30z", fill: IC.teal }), /* @__PURE__ */ React.createElement("path", { d: "M20 8h8 Q30 8 30 10v20 Q30 32 28 32H20z", fill: IC.tealLight, stroke: IC.teal, strokeWidth: "1" }), /* @__PURE__ */ React.createElement("line", { x1: "20", y1: "8", x2: "20", y2: "32", stroke: IC.teal, strokeWidth: "1.5" }), /* @__PURE__ */ React.createElement("line", { x1: "22", y1: "14", x2: "28", y2: "14", stroke: IC.teal, strokeWidth: "1", strokeLinecap: "round" }), /* @__PURE__ */ React.createElement("line", { x1: "22", y1: "18", x2: "28", y2: "18", stroke: IC.teal, strokeWidth: "1", strokeLinecap: "round" }), /* @__PURE__ */ React.createElement("line", { x1: "22", y1: "22", x2: "28", y2: "22", stroke: IC.teal, strokeWidth: "1", strokeLinecap: "round" }), /* @__PURE__ */ React.createElement("path", { d: "M16 24 Q20 22 20 32 Q16 30 12 32z", fill: IC.coral })),
  Debt: ({ size: t = 24 }) => /* @__PURE__ */ React.createElement("svg", { width: t, height: t, viewBox: "0 0 40 40", fill: "none" }, /* @__PURE__ */ React.createElement("circle", { cx: "20", cy: "20", r: "16", fill: IC.coralLight }), /* @__PURE__ */ React.createElement("rect", { x: "11", y: "13", width: "18", height: "12", rx: "2", fill: IC.white, stroke: IC.coral, strokeWidth: "1.5" }), /* @__PURE__ */ React.createElement("line", { x1: "11", y1: "17", x2: "29", y2: "17", stroke: IC.coral, strokeWidth: "1" }), /* @__PURE__ */ React.createElement("circle", { cx: "20", cy: "22", r: "2.5", fill: IC.coralLight, stroke: IC.coral, strokeWidth: "1" }), /* @__PURE__ */ React.createElement("path", { d: "M17 28 Q20 26 23 28", stroke: IC.coral, strokeWidth: "1.5", fill: "none", strokeLinecap: "round" }), /* @__PURE__ */ React.createElement("line", { x1: "20", y1: "25", x2: "20", y2: "28", stroke: IC.coral, strokeWidth: "1.5", strokeLinecap: "round" }))
}, CURRENCIES = {
  GBP: { symbol: "\xA3", name: "British Pound", flag: "\u{1F1EC}\u{1F1E7}", enabled: !0 },
  USD: { symbol: "$", name: "US Dollar (Coming Soon)", flag: "\u{1F1FA}\u{1F1F8}", enabled: !1 },
  EUR: { symbol: "\u20AC", name: "Euro (Coming Soon)", flag: "\u{1F1EA}\u{1F1FA}", enabled: !1 },
  SAR: { symbol: "SR", name: "Saudi Riyal (Coming Soon)", flag: "\u{1F1F8}\u{1F1E6}", enabled: !1 },
  AED: { symbol: "AED", name: "UAE Dirham (Coming Soon)", flag: "\u{1F1E6}\u{1F1EA}", enabled: !1 }
}, MADHABS = [{ value: "hanafi", name: "Hanafi", description: "Most widespread" }, { value: "maliki", name: "Maliki", description: "North Africa" }, { value: "shafii", name: "Shafi'i", description: "Southeast Asia" }, { value: "hanbali", name: "Hanbali", description: "Arabian Peninsula" }], JURISDICTIONS = [
  { value: "england-wales", name: "England & Wales", country: "\u{1F1EC}\u{1F1E7}", enabled: !0 },
  { value: "scotland", name: "Scotland (Coming Soon)", country: "\u{1F1EC}\u{1F1E7}", enabled: !1 },
  { value: "usa", name: "United States (Coming Soon)", country: "\u{1F1FA}\u{1F1F8}", enabled: !1 },
  { value: "canada", name: "Canada (Coming Soon)", country: "\u{1F1E8}\u{1F1E6}", enabled: !1 },
  { value: "australia", name: "Australia (Coming Soon)", country: "\u{1F1E6}\u{1F1FA}", enabled: !1 }
], MARITAL_STATUS = [{ value: "", label: "Select..." }, { value: "single", label: "Single" }, { value: "married", label: "Married" }, { value: "divorced", label: "Divorced" }, { value: "widowed", label: "Widowed" }], BURIAL_PREFS = [{ value: "muslim-cemetery", label: "Muslim Cemetery" }, { value: "islamic-section", label: "Islamic Section of Cemetery" }, { value: "family-plot", label: "Family Plot" }, { value: "specific", label: "Specific Location" }], RELATIONSHIPS = [{ value: "self", label: "Self" }, { value: "spouse", label: "Spouse" }, { value: "child", label: "Child" }, { value: "mother", label: "Mother" }, { value: "father", label: "Father" }, { value: "sibling", label: "Sibling" }, { value: "other", label: "Other Family" }], ML_SALT_KEY = "ml_salt", ML_DATA_KEY = "ml_enc", ML_READY_KEY = "ml_ready", buf2b64 = (t) => btoa(String.fromCharCode(...new Uint8Array(t))), b642buf = (t) => Uint8Array.from(atob(t), (e) => e.charCodeAt(0));
async function deriveCryptoKey(t, e) {
  const l = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(t),
    "PBKDF2",
    !1,
    ["deriveKey"]
  );
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", salt: e, iterations: 1e5, hash: "SHA-256" },
    l,
    { name: "AES-GCM", length: 256 },
    !1,
    ["encrypt", "decrypt"]
  );
}
async function encryptBlob(t, e) {
  const l = crypto.getRandomValues(new Uint8Array(12)), A = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv: l },
    t,
    new TextEncoder().encode(JSON.stringify(e))
  );
  return { iv: buf2b64(l.buffer), ct: buf2b64(A) };
}
async function decryptBlob(t, e) {
  const l = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: b642buf(e.iv) },
    t,
    b642buf(e.ct)
  );
  return JSON.parse(new TextDecoder().decode(l));
}
async function saveEncrypted(t, e) {
  const l = await encryptBlob(t, e);
  localStorage.setItem(ML_DATA_KEY, JSON.stringify(l));
}
const EMPTY_DATA = {
  profiles: [],
  settings: { madhab: "hanafi", currency: "GBP", jurisdiction: "england-wales" },
  darkMode: !1,
  willsData: {},
  calcData: {}
};
function PinGate({ onAuth: t }) {
  const [e, l] = useState("loading"), [A, j] = useState(""), [a, Q] = useState(""), [ee, M] = useState(""), [s, f] = useState(!1), [Z, H] = useState(!1), $ = useRef(null);
  useEffect(() => {
    const x = localStorage.getItem(ML_READY_KEY);
    l(x ? "login" : "setup"), setTimeout(() => $.current && $.current.focus(), 150);
  }, []);
  const u = async () => {
    if (A.length < 4) return M("Password must be at least 4 characters");
    if (A !== a) return M("Passwords do not match");
    f(!0), M("");
    try {
      const x = crypto.getRandomValues(new Uint8Array(16));
      localStorage.setItem(ML_SALT_KEY, buf2b64(x.buffer));
      const o = await deriveCryptoKey(A, x);
      await saveEncrypted(o, EMPTY_DATA), localStorage.setItem(ML_READY_KEY, "1"), t(o, EMPTY_DATA);
    } catch {
      M("Setup failed. Please try again."), f(!1);
    }
  }, T = async () => {
    if (!A) return M("Please enter your password");
    f(!0), M("");
    try {
      const x = b642buf(localStorage.getItem(ML_SALT_KEY)), o = await deriveCryptoKey(A, x), r = JSON.parse(localStorage.getItem(ML_DATA_KEY)), b = await decryptBlob(o, r);
      t(o, { ...EMPTY_DATA, ...b });
    } catch {
      M("Incorrect password. Please try again."), f(!1), j("");
    }
  }, z = () => {
    confirm(`\u26A0\uFE0F This will PERMANENTLY DELETE all your My Legacy data. This cannot be undone.

Are you absolutely sure?`) && confirm("Last chance \u2014 delete everything and start over?") && (localStorage.clear(), window.location.reload());
  }, D = (x) => {
    x.key === "Enter" && (e === "setup" ? u() : T());
  }, L = { width: "100%", height: "54px", padding: "0 18px", border: "1.5px solid " + (ee ? "#F2A68D" : "#2E6B61"), borderRadius: "16px", fontSize: "17px", fontFamily: "inherit", fontWeight: 600, background: "#0E342E", color: "#FAF7F0", outline: "none" }, k = { display: "block", fontWeight: 600, fontSize: "13px", color: "#BFD3CD", marginBottom: "8px" };
  return e === "loading" ? /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh", background: "#123F38" } }, /* @__PURE__ */ React.createElement("div", { className: "spinner", style: { borderColor: "#2E6B61", borderTopColor: "#E9C98F" } })) : /* @__PURE__ */ React.createElement("div", { style: { minHeight: "100vh", background: "#123F38", color: "#FAF7F0", position: "relative", overflow: "hidden", display: "flex", justifyContent: "center" } }, /* @__PURE__ */ React.createElement("svg", { "aria-hidden": "true", width: "390", height: "420", viewBox: "0 0 390 420", style: { position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", pointerEvents: "none" } }, /* @__PURE__ */ React.createElement("g", { fill: "none", stroke: "#1E5A50", strokeWidth: "1" }, /* @__PURE__ */ React.createElement("path", { d: "M195 20 L235 60 L291 60 L291 116 L331 156 L291 196 L291 252 L235 252 L195 292 L155 252 L99 252 L99 196 L59 156 L99 116 L99 60 L155 60 Z" }), /* @__PURE__ */ React.createElement("path", { d: "M195 60 L223 88 L263 88 L263 128 L291 156 L263 184 L263 224 L223 224 L195 252 L167 224 L127 224 L127 184 L99 156 L127 128 L127 88 L167 88 Z" }))), /* @__PURE__ */ React.createElement("main", { style: { position: "relative", width: "100%", maxWidth: "420px", minHeight: "100vh", padding: "64px 24px calc(28px + env(safe-area-inset-bottom))", display: "flex", flexDirection: "column" } }, /* @__PURE__ */ React.createElement("div", { style: { textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" } }, /* @__PURE__ */ React.createElement("p", { lang: "ar", style: { margin: 0, fontFamily: "'Amiri', serif", fontSize: "22px", color: "#E9C98F", direction: "rtl" } }, "\u0628\u0650\u0633\u0652\u0645\u0650 \u0671\u0644\u0644\u064E\u0651\u0670\u0647\u0650 \u0671\u0644\u0631\u064E\u0651\u062D\u0652\u0645\u064E\u0670\u0646\u0650 \u0671\u0644\u0631\u064E\u0651\u062D\u0650\u064A\u0645\u0650"), /* @__PURE__ */ React.createElement("img", { src: "icons/icon-192.png", alt: "", width: "84", height: "84", style: { marginTop: "32px", width: "84px", height: "84px", borderRadius: "24px" }, onError: (x) => {
    x.target.style.display = "none";
  } }), /* @__PURE__ */ React.createElement("h1", { style: { margin: "22px 0 0", fontSize: "30px", fontWeight: 800, letterSpacing: "-0.02em", display: "flex", alignItems: "center", gap: "10px" } }, "My Legacy", /* @__PURE__ */ React.createElement("span", { style: { fontSize: "12px", fontWeight: 700, color: "#E9C98F", border: "1px solid rgba(233,201,143,0.55)", borderRadius: "6px", padding: "2px 7px", letterSpacing: 0 } }, "Beta")), /* @__PURE__ */ React.createElement("p", { style: { margin: "8px 0 0", fontSize: "15px", color: "#BFD3CD" } }, "Islamic Wills and inheritance")), /* @__PURE__ */ React.createElement("div", { style: { marginTop: "auto", paddingTop: "40px", display: "flex", flexDirection: "column", gap: "12px" } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h2", { style: { margin: 0, fontSize: "20px", fontWeight: 800 } }, e === "setup" ? "Create your password" : "Welcome back"), /* @__PURE__ */ React.createElement("p", { style: { margin: "6px 0 4px", fontSize: "14px", lineHeight: 1.55, color: "#BFD3CD" } }, e === "setup" ? "It encrypts everything you enter. If you forget it, your data cannot be recovered." : "Enter your password to unlock your plans.")), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("label", { htmlFor: "ml-pw", style: k }, e === "setup" ? "New password" : "Password"), /* @__PURE__ */ React.createElement(
    "input",
    {
      id: "ml-pw",
      ref: $,
      type: "password",
      value: A,
      onChange: (x) => j(x.target.value),
      onKeyDown: D,
      placeholder: e === "setup" ? "At least 4 characters" : "",
      style: L,
      autoComplete: e === "setup" ? "new-password" : "current-password"
    }
  )), e === "setup" && /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("label", { htmlFor: "ml-pw2", style: k }, "Confirm password"), /* @__PURE__ */ React.createElement("input", { id: "ml-pw2", type: "password", value: a, onChange: (x) => Q(x.target.value), onKeyDown: D, style: L, autoComplete: "new-password" })), ee && /* @__PURE__ */ React.createElement("p", { role: "alert", style: { margin: 0, padding: "10px 14px", borderRadius: "12px", background: "rgba(224,120,90,0.16)", color: "#F8C9B9", fontSize: "14px", fontWeight: 600 } }, ee), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: e === "setup" ? u : T,
      disabled: s,
      style: { height: "54px", borderRadius: "16px", border: "none", background: s ? "#7E8F89" : "#E9C98F", color: "#123F38", fontWeight: 800, fontSize: "16px", cursor: s ? "wait" : "pointer" }
    },
    s ? "Working\u2026" : e === "setup" ? "Create password and start" : "Unlock"
  ), e === "login" && (Z ? /* @__PURE__ */ React.createElement("div", { style: { padding: "14px", borderRadius: "16px", background: "rgba(224,120,90,0.14)" } }, /* @__PURE__ */ React.createElement("p", { style: { margin: "0 0 12px", fontSize: "13.5px", lineHeight: 1.55, color: "#F8C9B9" } }, "There is no way to recover a lost password. Resetting deletes everything stored on this device."), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: "8px" } }, /* @__PURE__ */ React.createElement("button", { onClick: z, style: { flex: 1, height: "44px", borderRadius: "12px", border: "none", background: "#E0785A", color: "#1A0E08", fontWeight: 800, cursor: "pointer" } }, "Delete everything"), /* @__PURE__ */ React.createElement("button", { onClick: () => H(!1), style: { flex: 1, height: "44px", borderRadius: "12px", border: "1px solid #2E6B61", background: "transparent", color: "#FAF7F0", fontWeight: 700, cursor: "pointer" } }, "Cancel"))) : /* @__PURE__ */ React.createElement("button", { onClick: () => H(!0), style: { height: "44px", background: "none", border: "none", color: "#BFD3CD", fontSize: "14px", cursor: "pointer", textDecoration: "underline" } }, "Forgotten your password?")), /* @__PURE__ */ React.createElement("div", { style: { marginTop: "8px", display: "flex", gap: "10px", alignItems: "flex-start", padding: "14px", borderRadius: "16px", background: "rgba(250,247,240,0.06)" } }, /* @__PURE__ */ React.createElement("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "#E9C98F", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", style: { flexShrink: 0, marginTop: "1px" }, "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("path", { d: "M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" }), /* @__PURE__ */ React.createElement("path", { d: "M9 12l2 2 4-4" })), /* @__PURE__ */ React.createElement("p", { style: { margin: 0, fontSize: "12.5px", lineHeight: 1.55, color: "#BFD3CD" } }, "Encrypted with AES-256 on this device. No account, no server: only your password can open it.")))));
}
function App() {
  const [t, e] = useState(null);
  return t ? /* @__PURE__ */ React.createElement(
    MyLegacy,
    {
      cryptoKey: t.key,
      initialData: t.data,
      onNewKey: (l) => e((A) => ({ ...A, key: l })),
      onLock: () => e(null)
    }
  ) : /* @__PURE__ */ React.createElement(PinGate, { onAuth: (l, A) => e({ key: l, data: A }) });
}
function generateWillHTML(t, e) {
  const l = (u) => String(u).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"), A = (u) => Array.isArray(u) ? u.map(A) : u && typeof u == "object" ? Object.fromEntries(Object.entries(u).map(([T, z]) => [T, typeof z == "string" && z.startsWith("data:image/") ? z : A(z)])) : typeof u == "string" ? l(u) : u, j = t && t.signatures || {}, a = A({ ...t, signatures: { witness1: { name: "", address: "", ...j.witness1 || {}, sig: null }, witness2: { name: "", address: "", ...j.witness2 || {}, sig: null } } }), Q = /* @__PURE__ */ new Date(), M = Q.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) + ", " + Q.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }), s = (u) => {
    let T = 2166136261;
    for (let z = 0; z < u.length; z++)
      T ^= u.charCodeAt(z), T = Math.imul(T, 16777619);
    return (T >>> 0).toString(16).toUpperCase().padStart(8, "0");
  }, f = "ML-" + Q.toISOString().slice(0, 10).replace(/-/g, "") + "-" + s(JSON.stringify({ ...t, signatures: null, _progress: null, _printed: null })), Z = a.personal.fullName || "", H = (MADHABS.find((u) => u.value === e.madhab) || {}).name || "", $ = (u) => '"' + String(u).replace(/\\/g, "\\\\").replace(/"/g, '\\"') + '"';
  return `
            <html lang="ar-001">
            <head>
                <meta charset="UTF-8">
                <link rel="preconnect" href="https://fonts.googleapis.com">
                <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
                <link href="https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet">
                <title>Islamic Will - ${a.personal.fullName}</title>
                <style>
                    body { font-family: 'Times New Roman', serif; max-width: 800px; margin: 0 auto; padding: 40px 20px; line-height: 1.6; color: #000; }
                    h1 { text-align: center; font-size: 24px; margin-bottom: 10px; border-bottom: 3px solid #0d9488; padding-bottom: 10px; }
                    h2 { color: #0d9488; font-size: 18px; margin-top: 30px; margin-bottom: 15px; border-bottom: 2px solid #0d9488; padding-bottom: 5px; }
                    h3 { color: #000; font-size: 14px; margin-top: 20px; margin-bottom: 10px; }
                    p { margin: 8px 0; font-size: 12px; }
                    .declaration { background: #f0fdf4; padding: 15px; border-left: 4px solid #0d9488; margin: 20px 0; }
                    .arabic { font-family: 'Amiri', 'Traditional Arabic', 'Arial Unicode MS', serif; font-size: 18px; line-height: 2; direction: rtl; text-align: right; margin: 12px 0; color: #1a1a1a; }
                    .sig-box { border: 2px solid #000; padding: 15px; margin: 20px 0; min-height: 120px; page-break-inside: avoid; }
                    .sig-line { border-bottom: 1px solid #000; display: inline-block; min-width: 200px; margin: 5px 0; }
                    .section { margin-bottom: 25px; page-break-inside: avoid; }
                    .list-item { margin-left: 20px; margin-bottom: 8px; }
                    .footer { margin-top: 40px; padding-top: 20px; border-top: 2px solid #000; text-align: center; font-size: 11px; color: #555; }
                    .page-break { page-break-after: always; }
                    .attest { font-size: 12px; font-style: italic; margin: 10px 0 14px; }
                    /* \u2500\u2500 Cover sheet \u2500\u2500 */
                    .cover { height: 255mm; box-sizing: border-box; display: flex; flex-direction: column; align-items: center; justify-content: space-between; text-align: center; border: 5px double #c4933a; box-shadow: inset 0 0 0 7px #fff, inset 0 0 0 8.5px #0d9488; -webkit-print-color-adjust: exact; print-color-adjust: exact; padding: 26mm 18mm 16mm; page-break-after: always; break-after: page; margin: 0 0 40px; }
                    .cover .bism { font-family: 'Amiri', 'Traditional Arabic', serif; font-size: 30px; color: #0d9488; direction: rtl; margin: 0; line-height: 1.8; }
                    .cover .bism-en { font-size: 11px; font-style: italic; color: #555; margin: 4px 0 0; }
                    .cover .kicker { font-size: 12px; letter-spacing: 0.35em; text-transform: uppercase; color: #c4933a; margin: 0 0 18px; }
                    .cover .title { font-size: 40px; font-weight: 400; letter-spacing: 0.04em; margin: 0; line-height: 1.15; border: none; padding: 0; color: #111; }
                    .cover .of { font-size: 16px; font-style: italic; color: #555; margin: 14px 0; }
                    .cover .name { font-size: 28px; font-weight: 700; margin: 0; color: #0d9488; letter-spacing: 0.02em; }
                    .cover .rule { width: 120px; height: 1px; background: #c4933a; margin: 26px auto; position: relative; }
                    .cover .rule::after { content: '\u25C6'; position: absolute; left: 50%; top: 50%; transform: translate(-50%, -52%); background: #fff; color: #c4933a; font-size: 11px; padding: 0 8px; }
                    .cover .sub { font-size: 13px; color: #333; margin: 4px 0; }
                    .cover table { margin: 0 auto; border-collapse: collapse; font-size: 11.5px; text-align: left; }
                    .cover td { padding: 5px 12px; border-bottom: 1px solid #e5e5e5; vertical-align: top; }
                    .cover td:first-child { color: #777; white-space: nowrap; }
                    .cover .keep { font-size: 10.5px; color: #666; max-width: 120mm; margin: 0 auto; line-height: 1.5; }
                    @page { size: A4; margin: 16mm 16mm 20mm;
                        @bottom-left { content: ${$("Will of " + t.personal.fullName + "  \xB7  Ref " + f)}; font: 8pt 'Times New Roman', serif; color: #666; }
                        @bottom-center { content: ${$("Generated " + M)}; font: 8pt 'Times New Roman', serif; color: #666; }
                        @bottom-right { content: "Page " counter(page) " of " counter(pages) "    Initials ______"; font: 8pt 'Times New Roman', serif; color: #666; }
                    }
                    @page :first { @bottom-left { content: none; } @bottom-center { content: none; } @bottom-right { content: none; } }
                    @media print { body { padding: 0; max-width: none; } .cover { margin: 0; } }
                </style>
            </head>
            <body>
                <section class="cover">
                    <div>
                        <p class="bism">\u0628\u0650\u0633\u0652\u0645\u0650 \u0671\u0644\u0644\u064E\u0651\u0670\u0647\u0650 \u0671\u0644\u0631\u064E\u0651\u062D\u0652\u0645\u064E\u0670\u0646\u0650 \u0671\u0644\u0631\u064E\u0651\u062D\u0650\u064A\u0645\u0650</p>
                        <p class="bism-en">In the Name of Allah, the Most Gracious, the Most Merciful</p>
                    </div>
                    <div>
                        <p class="kicker">Islamic Will</p>
                        <h1 class="title">Last Will &amp; Testament</h1>
                        <p class="of">of</p>
                        <p class="name">${Z || "____________________"}</p>
                        <div class="rule"></div>
                        ${H ? `<p class="sub">Made in accordance with the Shariah and the ${H} school of jurisprudence</p>` : ""}
                        ${a.personal.address ? `<p class="sub">${a.personal.address}${a.personal.postcode ? ", " + a.personal.postcode : ""}</p>` : ""}
                    </div>
                    <div>
                        <table>
                            ${a.executors.length ? `<tr><td>Executor${a.executors.length > 1 ? "s" : ""}</td><td>${a.executors.map((u) => u.name).filter(Boolean).join("<br>")}</td></tr>` : ""}
                            <tr><td>Document reference</td><td>${f}</td></tr>
                            <tr><td>Generated</td><td>${M}</td></tr>
                            <tr><td>Date signed</td><td>______________________</td></tr>
                            <tr><td>Original kept at</td><td>______________________</td></tr>
                        </table>
                        <p class="keep" style="margin-top:18px">Keep the signed original in a safe place and tell your executors where it is. Do not staple, unstaple or attach anything to the signed original.</p>
                    </div>
                </section>

                <h1>LAST WILL AND TESTAMENT</h1>
                <p style="text-align: center; font-style: italic; margin-bottom: 30px;">In the Name of Allah, the Most Gracious, the Most Merciful</p>
                
                <div class="section">
                    <h2>REVOCATION OF PREVIOUS WILLS</h2>
                    <p>I, <strong>${a.personal.fullName}</strong>, hereby revoke all former Wills, Codicils and testamentary dispositions made by me and declare this to be my Last Will and Testament.</p>
                </div>

                <div class="section">
                    <h2>PERSONAL DETAILS</h2>
                    <p><strong>Full Name:</strong> ${a.personal.fullName}</p>
                    <p><strong>Date of Birth:</strong> ${a.personal.dob}</p>
                    <p><strong>Address:</strong> ${a.personal.address}, ${a.personal.postcode}</p>
                    ${a.personal.nationalId ? `<p><strong>National ID/Passport:</strong> ${a.personal.nationalId}</p>` : ""}
                    <p><strong>Marital Status:</strong> ${a.personal.maritalStatus}</p>
                </div>

                <div class="section">
                    <h2>DECLARATION OF FAITH (SHAHADA)</h2>
                    <div class="declaration">
                        <p>${a.islamic.shahada}</p>
                        <p class="arabic">\u0623\u064E\u0634\u0652\u0647\u064E\u062F\u064F \u0623\u064E\u0646\u0652 \u0644\u064E\u0627 \u0625\u0650\u0644\u064E\u0670\u0647\u064E \u0625\u0650\u0644\u064E\u0651\u0627 \u0671\u0644\u0644\u064E\u0651\u0670\u0647\u064F \u0648\u064E\u0623\u064E\u0634\u0652\u0647\u064E\u062F\u064F \u0623\u064E\u0646\u064E\u0651 \u0645\u064F\u062D\u064E\u0645\u064E\u0651\u062F\u064B\u0627 \u0631\u064E\u0633\u064F\u0648\u0644\u064F \u0671\u0644\u0644\u064E\u0651\u0670\u0647\u0650</p>
                    </div>
                </div>

                <div class="section">
                    <h2>ISLAMIC COMPLIANCE DECLARATION</h2>
                    <p>I declare that I am of sound mind and make this Will in full accordance with Islamic law (Shariah) and the principles of the <strong>${MADHABS.find((u) => u.value === e.madhab)?.name} madhab</strong>.</p>
                    <p>I request and direct that my estate be distributed according to the Islamic law of inheritance (Faraid) after:</p>
                    <div class="list-item">1. Payment of my funeral expenses</div>
                    <div class="list-item">2. Settlement of all lawful debts</div>
                    <div class="list-item">3. Distribution of any lawful bequests (Wasiyyah) not exceeding one-third of my estate</div>
                    <div class="list-item">4. Any Waqf (charitable endowment) as specified below</div>
                </div>

                ${Object.values(a.islamic.obligations).some((u) => u) ? `
                <div class="section">
                    <h2>OUTSTANDING ISLAMIC OBLIGATIONS</h2>
                    ${a.islamic.obligations.hajj ? `<p><strong>Hajj:</strong> ${a.islamic.obligations.hajjDetails || "To be performed on my behalf"}</p>` : ""}
                    ${a.islamic.obligations.zakah ? `<p><strong>Zakah:</strong> ${a.islamic.obligations.zakahDetails || "To be calculated and paid from my estate"}</p>` : ""}
                    ${a.islamic.obligations.qard ? `<p><strong>Qard (Debts):</strong> ${a.islamic.obligations.qardDetails}</p>` : ""}
                    ${a.islamic.obligations.kaffarah ? `<p><strong>Kaffarah (Expiations):</strong> ${a.islamic.obligations.kaffarahDetails}</p>` : ""}
                    ${a.islamic.obligations.other ? `<p><strong>Other Obligations:</strong> ${a.islamic.obligations.other}</p>` : ""}
                    <p><em>I direct my executors to ensure these obligations are fulfilled from my estate before distribution.</em></p>
                </div>
                ` : ""}

                <div class="section">
                    <h2>FUNERAL AND BURIAL WISHES</h2>
                    <p><strong>Burial Preference:</strong> ${BURIAL_PREFS.find((u) => u.value === a.islamic.burial)?.label}</p>
                    ${a.islamic.burialLocation ? `<p><strong>Specific Location:</strong> ${a.islamic.burialLocation}</p>` : ""}
                    <p><strong>Shroud (Kafan):</strong> ${a.islamic.shroud}</p>
                    <p><strong>Timeline:</strong> ${a.islamic.timeline}</p>
                    <p><strong>Janazah Prayer:</strong> ${a.islamic.janazah}</p>
                    ${a.islamic.notes ? `<p><strong>Additional Instructions:</strong> ${a.islamic.notes}</p>` : ""}
                    <p><em>I request that my burial be conducted in accordance with Islamic tradition, avoiding cremation and excessive expenditure.</em></p>
                </div>

                <div class="section">
                    <h2>APPOINTMENT OF EXECUTORS</h2>
                    <p>I appoint the following person(s) as Executor(s) and Trustee(s) of this Will:</p>
                    ${a.executors.map((u, T) => `
                        <div class="list-item">
                            <p><strong>Executor ${T + 1}:</strong> ${u.name}</p>
                            <p><strong>Relationship:</strong> ${u.relationship}</p>
                            <p><strong>Contact:</strong> ${u.contact}</p>
                        </div>
                    `).join("")}
                    ${a.executors.length === 0 ? "<p><em>No executors appointed</em></p>" : ""}
                </div>

                ${a.guardians.length > 0 ? `
                <div class="section">
                    <h2>APPOINTMENT OF GUARDIANS</h2>
                    <p>In the event of my death while my children are minors, I appoint the following as Guardian(s):</p>
                    ${a.guardians.map((u, T) => `
                        <div class="list-item">
                            <p><strong>Guardian ${T + 1}:</strong> ${u.name}</p>
                            <p><strong>Relationship:</strong> ${u.relationship}</p>
                        </div>
                    `).join("")}
                </div>
                ` : ""}

                ${a.arbiters.length > 0 ? `
                <div class="section">
                    <h2>APPOINTMENT OF ARBITERS (ISLAMIC SCHOLARS)</h2>
                    <p>In the event of any dispute regarding the interpretation of Islamic law or the distribution of my estate according to Faraid, I appoint the following Islamic scholar(s) as Arbiter(s):</p>
                    ${a.arbiters.map((u, T) => `
                        <div class="list-item">
                            <p><strong>Arbiter ${T + 1}:</strong> ${u.name}</p>
                            <p><strong>Qualification:</strong> ${u.qualification}</p>
                            <p><strong>Institution:</strong> ${u.institution}</p>
                            <p><strong>Contact:</strong> ${u.contact}</p>
                        </div>
                    `).join("")}
                    <p><em>The decision of the appointed Arbiter(s) shall be final in matters of Islamic law and Faraid calculation.</em></p>
                </div>
                ` : ""}

                ${a.wasiyyah.enabled ? `
                <div class="section">
                    <h2>BEQUESTS (WASIYYAH)</h2>
                    <p>In accordance with Islamic law, I make the following bequest(s) not exceeding one-third of my estate:</p>
                    <p><strong>Amount/Percentage:</strong> ${a.wasiyyah.amount}</p>
                    <p><strong>Beneficiary:</strong> ${a.wasiyyah.beneficiary}</p>
                    <p><strong>Purpose:</strong> ${a.wasiyyah.purpose}</p>
                    <p><em>If any bequest exceeds one-third of my estate after debts and funeral expenses, or is made to one of my Islamic heirs, it shall take effect only with the consent of my other heirs given after my death, as required by Shariah.</em></p>
                </div>
                ` : ""}

                ${a.waqf.enabled ? `
                <div class="section">
                    <h2>WAQF (CHARITABLE ENDOWMENT)</h2>
                    <p>I establish the following Waqf as a perpetual charitable endowment:</p>
                    <p><strong>Amount/Asset:</strong> ${a.waqf.amount}</p>
                    <p><strong>Purpose:</strong> ${a.waqf.purpose}</p>
                    <p><strong>Beneficiaries:</strong> ${a.waqf.beneficiaries}</p>
                    <p><em>This Waqf shall be administered in perpetuity for the stated purpose, with income distributed to the named beneficiaries.</em></p>
                </div>
                ` : ""}

                ${a.otherInstructions ? `
                <div class="section">
                    <h2>OTHER INSTRUCTIONS &amp; WISHES</h2>
                    <p style="white-space: pre-wrap; line-height: 1.8;">${a.otherInstructions}</p>
                </div>
                ` : ""}

                <div class="section">
                    <h2>DISTRIBUTION OF RESIDUAL ESTATE</h2>
                    <p>Subject to the payment of debts, funeral expenses, and any lawful bequests, I direct that the remainder of my estate be distributed among my lawful Islamic inheritors in accordance with the rules of Faraid as prescribed in the Quran and Sunnah, following the <strong>${MADHABS.find((u) => u.value === e.madhab)?.name} madhab</strong>.</p>
                    <p><em>The exact distribution shall be calculated by my Executors in consultation with qualified Islamic scholars, taking into account all living heirs at the time of my death.</em></p>
                </div>

                <div class="page-break"></div>

                <div class="section">
                    <h2>SIGNATURES AND WITNESSES</h2>
                    
                    <div class="sig-box">
                        <h3>TESTATOR</h3>
                        <p>I, <strong>${a.personal.fullName}</strong>, declare this to be my Last Will and Testament, made freely and voluntarily.</p>
                        <div style="height: 70px;"></div>
                        <p>Signature: <span class="sig-line"></span></p>
                        <p>Date: <span class="sig-line"></span></p>
                    </div>

                    <p class="attest">Signed by the above-named testator as their last Will in our joint presence, and then signed by us in the presence of the testator and of each other. Neither witness is a beneficiary under this Will, nor the spouse or civil partner of a beneficiary.</p>

                    <div class="sig-box">
                        <h3>WITNESS 1</h3>
                        <p><strong>Name:</strong> ${a.signatures.witness1.name || "_________________________"}</p>
                        <p><strong>Address:</strong> ${a.signatures.witness1.address || "_________________________"}</p>
                        <div style="height: 70px;"></div>
                        <p>Signature: <span class="sig-line"></span></p>
                        <p>Date: <span class="sig-line"></span></p>
                    </div>

                    <div class="sig-box">
                        <h3>WITNESS 2</h3>
                        <p><strong>Name:</strong> ${a.signatures.witness2.name || "_________________________"}</p>
                        <p><strong>Address:</strong> ${a.signatures.witness2.address || "_________________________"}</p>
                        <div style="height: 70px;"></div>
                        <p>Signature: <span class="sig-line"></span></p>
                        <p>Date: <span class="sig-line"></span></p>
                    </div>
                </div>

                <div class="footer">
                    <p>This Islamic Will was prepared using My Legacy \u2014 Islamic Estate Planner</p>
                    <p>Document reference ${f} &nbsp;\xB7&nbsp; Generated ${M}</p>
                    <p>It becomes valid only when signed in ink by the testator in the presence of two independent adult witnesses who are present at the same time and then sign themselves.</p>
                    <p><em>This is a legal document. Keep it in a safe place and inform your executors of its location.</em></p>
                </div>
            </body>
            </html>
            `;
}
const UIcon = ({ size: t = 20, sw: e = 1.8, children: l }) => /* @__PURE__ */ React.createElement("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: e, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", style: { flexShrink: 0 } }, l), UI = {
  Home: (t) => /* @__PURE__ */ React.createElement(UIcon, { ...t }, /* @__PURE__ */ React.createElement("path", { d: "M4 11l8-6 8 6v9H4z" })),
  Doc: (t) => /* @__PURE__ */ React.createElement(UIcon, { ...t }, /* @__PURE__ */ React.createElement("path", { d: "M7 3h7l4 4v14H7z" }), /* @__PURE__ */ React.createElement("path", { d: "M14 3v4h4M10 12h5M10 16h5" })),
  Scale: (t) => /* @__PURE__ */ React.createElement(UIcon, { ...t }, /* @__PURE__ */ React.createElement("path", { d: "M12 3v18M7 21h10M5 7h14" }), /* @__PURE__ */ React.createElement("path", { d: "M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z" })),
  Gear: (t) => /* @__PURE__ */ React.createElement(UIcon, { ...t }, /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "3" }), /* @__PURE__ */ React.createElement("path", { d: "M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" })),
  Lock: (t) => /* @__PURE__ */ React.createElement(UIcon, { ...t }, /* @__PURE__ */ React.createElement("rect", { x: "5", y: "11", width: "14", height: "10", rx: "2.5" }), /* @__PURE__ */ React.createElement("path", { d: "M8 11V8a4 4 0 0 1 8 0v3" })),
  Back: (t) => /* @__PURE__ */ React.createElement(UIcon, { ...t }, /* @__PURE__ */ React.createElement("path", { d: "M15 5l-7 7 7 7" })),
  Next: (t) => /* @__PURE__ */ React.createElement(UIcon, { ...t }, /* @__PURE__ */ React.createElement("path", { d: "M5 12h14M13 6l6 6-6 6" })),
  Plus: (t) => /* @__PURE__ */ React.createElement(UIcon, { ...t }, /* @__PURE__ */ React.createElement("path", { d: "M12 5v14M5 12h14" })),
  Print: (t) => /* @__PURE__ */ React.createElement(UIcon, { ...t }, /* @__PURE__ */ React.createElement("path", { d: "M7 9V3h10v6" }), /* @__PURE__ */ React.createElement("rect", { x: "3", y: "9", width: "18", height: "8", rx: "2" }), /* @__PURE__ */ React.createElement("path", { d: "M7 14h10v7H7z" })),
  Edit: (t) => /* @__PURE__ */ React.createElement(UIcon, { ...t }, /* @__PURE__ */ React.createElement("path", { d: "M4 20h4L19 9l-4-4L4 16z" })),
  Trash: (t) => /* @__PURE__ */ React.createElement(UIcon, { ...t }, /* @__PURE__ */ React.createElement("path", { d: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" })),
  Chevron: (t) => /* @__PURE__ */ React.createElement(UIcon, { ...t }, /* @__PURE__ */ React.createElement("path", { d: "M9 6l6 6-6 6" })),
  Info: (t) => /* @__PURE__ */ React.createElement(UIcon, { ...t }, /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "9" }), /* @__PURE__ */ React.createElement("path", { d: "M12 11v5M12 8h.01" })),
  Alert: (t) => /* @__PURE__ */ React.createElement(UIcon, { ...t }, /* @__PURE__ */ React.createElement("path", { d: "M12 4l9 16H3z" }), /* @__PURE__ */ React.createElement("path", { d: "M12 10v4M12 17h.01" })),
  Check: (t) => /* @__PURE__ */ React.createElement(UIcon, { ...t }, /* @__PURE__ */ React.createElement("path", { d: "M5 12l5 5 9-10" })),
  Sun: (t) => /* @__PURE__ */ React.createElement(UIcon, { ...t }, /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "4" }), /* @__PURE__ */ React.createElement("path", { d: "M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" })),
  Moon: (t) => /* @__PURE__ */ React.createElement(UIcon, { ...t }, /* @__PURE__ */ React.createElement("path", { d: "M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" })),
  House: (t) => /* @__PURE__ */ React.createElement(UIcon, { ...t }, /* @__PURE__ */ React.createElement("path", { d: "M4 20V10l8-6 8 6v10" }), /* @__PURE__ */ React.createElement("path", { d: "M9 20v-6h6v6" })),
  Download: (t) => /* @__PURE__ */ React.createElement(UIcon, { ...t }, /* @__PURE__ */ React.createElement("path", { d: "M12 4v11M7 10l5 5 5-5M5 20h14" })),
  Upload: (t) => /* @__PURE__ */ React.createElement(UIcon, { ...t }, /* @__PURE__ */ React.createElement("path", { d: "M12 15V4M7 9l5-5 5 5M5 20h14" })),
  Shield: (t) => /* @__PURE__ */ React.createElement(UIcon, { ...t }, /* @__PURE__ */ React.createElement("path", { d: "M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" }), /* @__PURE__ */ React.createElement("path", { d: "M9 12l2 2 4-4" })),
  Users: (t) => /* @__PURE__ */ React.createElement(UIcon, { ...t }, /* @__PURE__ */ React.createElement("circle", { cx: "9", cy: "8", r: "3.5" }), /* @__PURE__ */ React.createElement("path", { d: "M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" }), /* @__PURE__ */ React.createElement("path", { d: "M16 4.5a3.5 3.5 0 0 1 0 7M18 14c2 .8 3 3 3 6" }))
}, ui = (t) => ({
  card: { background: t.surface, border: `1px solid ${t.border}`, borderRadius: "20px", overflow: "hidden" },
  btn: { minHeight: "52px", borderRadius: "16px", border: "none", background: t.primary, color: t.onPrimary, fontWeight: 800, fontSize: "16px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", padding: "0 20px" },
  btn2: { minHeight: "52px", borderRadius: "16px", border: `1px solid ${t.borderStrong}`, background: "transparent", color: t.text, fontWeight: 700, fontSize: "15px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", padding: "0 18px" },
  small: { minHeight: "44px", borderRadius: "12px", border: `1px solid ${t.border}`, background: t.surface, color: t.primaryText, fontWeight: 700, fontSize: "14px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", padding: "0 14px" },
  dashed: { width: "100%", minHeight: "56px", borderRadius: "18px", border: `1.5px dashed ${t.borderStrong}`, background: "transparent", color: t.primaryText, fontWeight: 700, fontSize: "15px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" },
  iconBtn: { width: "44px", height: "44px", borderRadius: "22px", border: `1px solid ${t.border}`, background: t.surface, color: t.text, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 },
  ghostIcon: { width: "44px", height: "44px", borderRadius: "12px", border: "none", background: "transparent", color: t.textSec, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 },
  danger: { minHeight: "44px", borderRadius: "12px", border: "none", background: t.warnBg, color: t.warnText, fontWeight: 700, fontSize: "14px", cursor: "pointer", padding: "0 14px", display: "flex", alignItems: "center", gap: "6px" },
  group: { margin: 0, padding: "14px 16px 6px", fontSize: "13px", fontWeight: 700, color: t.textSec },
  note: (e) => ({ display: "flex", gap: "10px", alignItems: "flex-start", padding: "12px 14px", borderRadius: "16px", background: e === "warn" ? t.warnBg : t.infoBg, color: e === "warn" ? t.warnText : t.infoText, fontSize: "13.5px", lineHeight: 1.55 }),
  bottomBar: { position: "fixed", left: 0, right: 0, bottom: 0, zIndex: 30, background: t.bg, borderTop: `1px solid ${t.border}`, padding: "12px 16px calc(14px + env(safe-area-inset-bottom))" },
  bottomIn: { maxWidth: "42rem", margin: "0 auto", display: "flex", gap: "10px" },
  flowHead: { position: "sticky", top: 0, zIndex: 25, background: t.bg, borderBottom: `1px solid ${t.border}` },
  flowHeadIn: { maxWidth: "42rem", margin: "0 auto", height: "60px", padding: "0 8px", display: "flex", alignItems: "center", justifyContent: "space-between" },
  h1: { margin: 0, fontSize: "26px", lineHeight: 1.2, fontWeight: 800, letterSpacing: "-0.02em", color: t.text },
  sub: { margin: "6px 0 0", fontSize: "14.5px", lineHeight: 1.55, color: t.textSec }
}), FlowHeader = ({ t, title: e, subtitle: l, onBack: A }) => {
  const j = ui(t);
  return /* @__PURE__ */ React.createElement("header", { style: j.flowHead }, /* @__PURE__ */ React.createElement("div", { style: j.flowHeadIn }, /* @__PURE__ */ React.createElement("button", { onClick: A, "aria-label": "Back to home", style: { ...j.ghostIcon, color: t.text } }, /* @__PURE__ */ React.createElement(UI.Back, { size: 22, sw: 2 })), /* @__PURE__ */ React.createElement("div", { style: { textAlign: "center", minWidth: 0 } }, /* @__PURE__ */ React.createElement("p", { style: { margin: 0, fontSize: "15px", fontWeight: 800, color: t.text } }, e), l && /* @__PURE__ */ React.createElement("p", { style: { margin: 0, fontSize: "12px", color: t.textSec, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" } }, l)), /* @__PURE__ */ React.createElement("span", { style: { width: "44px" } })));
}, FormField = ({ label: t, value: e, onChange: l, type: A = "text", required: j, options: a, placeholder: Q, helpText: ee, t: M }) => {
  const s = M || { text: "#16211F", textSec: "#5B6763", surface: "#fff", border: "#E3DDD2" }, f = React.useMemo(() => "f" + Math.random().toString(36).slice(2, 9), []), Z = { background: s.surface, color: s.text, borderColor: s.borderStrong || s.border };
  return /* @__PURE__ */ React.createElement("div", { style: { marginBottom: "1.1rem" } }, /* @__PURE__ */ React.createElement("label", { htmlFor: f, style: { color: s.text } }, t, j && /* @__PURE__ */ React.createElement("span", { style: { color: s.textSec, fontWeight: 500 } }, " (required)")), ee && /* @__PURE__ */ React.createElement("p", { style: { color: s.textSec, fontSize: "0.8rem", margin: "-0.2rem 0 0.45rem" } }, ee), A === "select" ? /* @__PURE__ */ React.createElement("select", { id: f, value: e, onChange: l, style: Z }, a && a.map((H) => /* @__PURE__ */ React.createElement("option", { key: H.value, value: H.value }, H.label))) : A === "textarea" ? /* @__PURE__ */ React.createElement("textarea", { id: f, value: e, onChange: l, rows: 4, placeholder: Q, style: Z }) : /* @__PURE__ */ React.createElement("input", { id: f, type: A, value: e, onChange: l, placeholder: Q, style: Z }));
};
function WillCreator({ willData: t, setWillData: e, willStep: l, setWillStep: A, selectedProfile: j, theme: a, settings: Q, saveWillForProfile: ee, onBack: M }) {
  const s = { text: a.text, textSec: a.textSec, surface: a.surface, border: a.border, borderStrong: a.borderStrong }, f = ui(a), Z = ["Your details", "Faith and funeral", "Executors", "Wasiyyah and waqf", "Other wishes", "Review", "Print and sign"], H = t.signatures || {}, $ = H.witness1 || { name: "", address: "" }, u = H.witness2 || { name: "", address: "" }, T = (o, r, b) => e((C) => {
    const S = C.signatures || {}, w = S[o] || { name: "", address: "" };
    return { ...C, signatures: { ...S, [o]: { ...w, [r]: b } } };
  });
  useEffect(() => {
    (!t._progress || t._progress < l) && e((o) => ({ ...o, _progress: Math.max(o._progress || 1, l) })), window.scrollTo(0, 0);
  }, [l]), useEffect(() => {
    j && ee && ee(j.id, t);
  }, [JSON.stringify(t)]);
  const [z, D] = useState("");
  useEffect(() => {
    z && D("");
  }, [JSON.stringify(t.personal), t.executors.length]);
  const L = (o) => {
    if (o === 1) {
      if (!t.personal.fullName.trim()) return "Full Legal Name is required.";
      if (!t.personal.dob) return "Date of Birth is required.";
      if (!t.personal.address.trim()) return "Full Address is required.";
      if (!t.personal.postcode.trim()) return "Postcode is required.";
    }
    return o === 3 && t.executors.length === 0 ? "Please add at least one Executor before continuing." : null;
  }, k = () => {
    const o = (/* @__PURE__ */ new Date()).toLocaleDateString("en-GB"), r = generateWillHTML(t, Q);
    e((d) => d._printed ? d : { ...d, _printed: !0 });
    const b = new Blob(["\uFEFF" + r], { type: "text/html; charset=utf-8" }), C = URL.createObjectURL(b), S = window.open(C, "_blank");
    if (!S) {
      alert("Pop-up blocked. Please allow pop-ups for this site and try again."), URL.revokeObjectURL(C);
      return;
    }
    const w = () => {
      const d = () => {
        S.print(), setTimeout(() => URL.revokeObjectURL(C), 2e3);
      };
      S.document && S.document.fonts ? S.document.fonts.ready.then(d).catch(d) : setTimeout(d, 800);
    };
    S.document.readyState === "complete" ? setTimeout(w, 100) : (S.addEventListener("load", w), setTimeout(w, 2e3));
  }, x = Math.max(t._progress || 1, l);
  return /* @__PURE__ */ React.createElement("div", { style: { minHeight: "100vh", background: a.bg, paddingBottom: "120px" } }, /* @__PURE__ */ React.createElement(FlowHeader, { t: a, title: "Islamic Will", subtitle: j ? j.name : "", onBack: M }), /* @__PURE__ */ React.createElement("div", { style: { maxWidth: "42rem", margin: "0 auto", padding: "12px 20px 0" } }, /* @__PURE__ */ React.createElement("nav", { "aria-label": "Will sections", style: { display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))", gap: "5px" } }, [1, 2, 3, 4, 5, 6, 7].map((o) => /* @__PURE__ */ React.createElement(
    "button",
    {
      key: o,
      onClick: () => o <= x && (D(""), A(o)),
      disabled: o > x,
      "aria-label": `Section ${o}: ${Z[o - 1]}`,
      "aria-current": o === l ? "step" : void 0,
      style: { height: "20px", padding: "7px 0", border: "none", background: "transparent", cursor: o <= x ? "pointer" : "default" }
    },
    /* @__PURE__ */ React.createElement("span", { style: { display: "block", height: "6px", borderRadius: "3px", background: o === l ? a.gold : o < x || o < l ? a.primary : a.borderStrong } })
  ))), /* @__PURE__ */ React.createElement("p", { style: { margin: "10px 0 14px", fontSize: "13px", fontWeight: 700, color: a.goldText } }, "Step ", l, " of 7: ", Z[l - 1]), /* @__PURE__ */ React.createElement("div", { className: "ml-step", style: { background: a.surface, border: `1px solid ${a.border}`, borderRadius: "20px", padding: "20px" } }, l === 1 && /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h2", { style: { ...f.h1, fontSize: "22px", marginBottom: "16px" } }, "Your details"), /* @__PURE__ */ React.createElement(FormField, { label: "Full Legal Name", value: t.personal.fullName, onChange: (o) => e((r) => ({ ...r, personal: { ...r.personal, fullName: o.target.value } })), required: !0, t: s }), /* @__PURE__ */ React.createElement(FormField, { label: "Date of Birth", type: "date", value: t.personal.dob, onChange: (o) => e((r) => ({ ...r, personal: { ...r.personal, dob: o.target.value } })), required: !0, t: s }), /* @__PURE__ */ React.createElement(FormField, { label: "Full Address", value: t.personal.address, onChange: (o) => e((r) => ({ ...r, personal: { ...r.personal, address: o.target.value } })), required: !0, t: s }), /* @__PURE__ */ React.createElement(FormField, { label: "Postcode", value: t.personal.postcode, onChange: (o) => e((r) => ({ ...r, personal: { ...r.personal, postcode: o.target.value } })), required: !0, t: s }), /* @__PURE__ */ React.createElement(FormField, { label: "National ID / Passport Number", value: t.personal.nationalId, onChange: (o) => e((r) => ({ ...r, personal: { ...r.personal, nationalId: o.target.value } })), helpText: "Optional but recommended for identification", t: s }), /* @__PURE__ */ React.createElement(FormField, { label: "Marital Status", type: "select", value: t.personal.maritalStatus, onChange: (o) => e((r) => ({ ...r, personal: { ...r.personal, maritalStatus: o.target.value } })), options: MARITAL_STATUS, required: !0, t: s })), l === 2 && /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h2", { style: { ...f.h1, fontSize: "22px", marginBottom: "16px" } }, "Faith, obligations and funeral"), /* @__PURE__ */ React.createElement("div", { style: { background: a.bg, padding: "1rem", borderRadius: "0.5rem", marginBottom: "1.5rem" } }, /* @__PURE__ */ React.createElement("h3", { style: { color: a.text, fontSize: "0.875rem", fontWeight: 600, marginBottom: "0.5rem" } }, "Declaration of Faith (Shahada)"), /* @__PURE__ */ React.createElement("p", { style: { color: a.text, fontSize: "0.875rem", lineHeight: 1.6, fontStyle: "italic" } }, t.islamic.shahada), /* @__PURE__ */ React.createElement("p", { style: { color: a.text, fontSize: "1rem", lineHeight: 1.6, marginTop: "0.5rem", direction: "rtl" } }, "\u0623\u064E\u0634\u0652\u0647\u064E\u062F\u064F \u0623\u064E\u0646\u0652 \u0644\u064E\u0627 \u0625\u0650\u0644\u064E\u0670\u0647\u064E \u0625\u0650\u0644\u064E\u0651\u0627 \u0671\u0644\u0644\u064E\u0651\u0670\u0647\u064F \u0648\u064E\u0623\u064E\u0634\u0652\u0647\u064E\u062F\u064F \u0623\u064E\u0646\u064E\u0651 \u0645\u064F\u062D\u064E\u0645\u064E\u0651\u062F\u064B\u0627 \u0631\u064E\u0633\u064F\u0648\u0644\u064F \u0671\u0644\u0644\u064E\u0651\u0670\u0647\u0650")), /* @__PURE__ */ React.createElement("div", { style: { background: a.bg, padding: "1rem", borderRadius: "0.5rem", marginBottom: "1.5rem" } }, /* @__PURE__ */ React.createElement("p", { style: { color: a.text, fontSize: "0.875rem", lineHeight: 1.6 } }, "I declare that I am of sound mind and make this will in accordance with Islamic law and Shariah principles. I request that my estate be distributed according to Faraid after settling debts and obligations, and up to one-third for wasiyyah if specified.")), /* @__PURE__ */ React.createElement("h3", { style: { color: a.text, fontSize: "1rem", marginBottom: "1rem" } }, "Outstanding Islamic Obligations"), /* @__PURE__ */ React.createElement("p", { style: { color: a.textSec, fontSize: "0.875rem", marginBottom: "1rem" } }, "Select any outstanding obligations that should be fulfilled from your estate:"), /* @__PURE__ */ React.createElement("div", { style: { background: a.bg, padding: "1rem", borderRadius: "0.5rem", marginBottom: "1rem" } }, /* @__PURE__ */ React.createElement("label", { style: { display: "flex", alignItems: "center", gap: "0.5rem", cursor: "pointer", marginBottom: "0.75rem" } }, /* @__PURE__ */ React.createElement("input", { type: "checkbox", checked: t.islamic.obligations.hajj, onChange: (o) => e((r) => ({ ...r, islamic: { ...r.islamic, obligations: { ...r.islamic.obligations, hajj: o.target.checked } } })), style: { width: "auto" } }), /* @__PURE__ */ React.createElement("span", { style: { color: a.text, fontWeight: 600 } }, "Outstanding Hajj")), t.islamic.obligations.hajj && /* @__PURE__ */ React.createElement(FormField, { label: "Details", value: t.islamic.obligations.hajjDetails, onChange: (o) => e((r) => ({ ...r, islamic: { ...r.islamic, obligations: { ...r.islamic.obligations, hajjDetails: o.target.value } } })), placeholder: "e.g., To be performed on my behalf by a trustworthy person", t: s })), /* @__PURE__ */ React.createElement("div", { style: { background: a.bg, padding: "1rem", borderRadius: "0.5rem", marginBottom: "1rem" } }, /* @__PURE__ */ React.createElement("label", { style: { display: "flex", alignItems: "center", gap: "0.5rem", cursor: "pointer", marginBottom: "0.75rem" } }, /* @__PURE__ */ React.createElement("input", { type: "checkbox", checked: t.islamic.obligations.zakah, onChange: (o) => e((r) => ({ ...r, islamic: { ...r.islamic, obligations: { ...r.islamic.obligations, zakah: o.target.checked } } })), style: { width: "auto" } }), /* @__PURE__ */ React.createElement("span", { style: { color: a.text, fontWeight: 600 } }, "Outstanding Zakah")), t.islamic.obligations.zakah && /* @__PURE__ */ React.createElement(FormField, { label: "Details", value: t.islamic.obligations.zakahDetails, onChange: (o) => e((r) => ({ ...r, islamic: { ...r.islamic, obligations: { ...r.islamic.obligations, zakahDetails: o.target.value } } })), placeholder: "e.g., Calculate and pay from estate for past 2 years", t: s })), /* @__PURE__ */ React.createElement("div", { style: { background: a.bg, padding: "1rem", borderRadius: "0.5rem", marginBottom: "1rem" } }, /* @__PURE__ */ React.createElement("label", { style: { display: "flex", alignItems: "center", gap: "0.5rem", cursor: "pointer", marginBottom: "0.75rem" } }, /* @__PURE__ */ React.createElement("input", { type: "checkbox", checked: t.islamic.obligations.qard, onChange: (o) => e((r) => ({ ...r, islamic: { ...r.islamic, obligations: { ...r.islamic.obligations, qard: o.target.checked } } })), style: { width: "auto" } }), /* @__PURE__ */ React.createElement("span", { style: { color: a.text, fontWeight: 600 } }, "Qard (Debts Owed)")), t.islamic.obligations.qard && /* @__PURE__ */ React.createElement(FormField, { label: "Details", value: t.islamic.obligations.qardDetails, onChange: (o) => e((r) => ({ ...r, islamic: { ...r.islamic, obligations: { ...r.islamic.obligations, qardDetails: o.target.value } } })), placeholder: "e.g., \xA35000 owed to [Name], to be repaid from estate", t: s })), /* @__PURE__ */ React.createElement("div", { style: { background: a.bg, padding: "1rem", borderRadius: "0.5rem", marginBottom: "1rem" } }, /* @__PURE__ */ React.createElement("label", { style: { display: "flex", alignItems: "center", gap: "0.5rem", cursor: "pointer", marginBottom: "0.75rem" } }, /* @__PURE__ */ React.createElement("input", { type: "checkbox", checked: t.islamic.obligations.kaffarah, onChange: (o) => e((r) => ({ ...r, islamic: { ...r.islamic, obligations: { ...r.islamic.obligations, kaffarah: o.target.checked } } })), style: { width: "auto" } }), /* @__PURE__ */ React.createElement("span", { style: { color: a.text, fontWeight: 600 } }, "Kaffarah (Expiations)")), t.islamic.obligations.kaffarah && /* @__PURE__ */ React.createElement(FormField, { label: "Details", value: t.islamic.obligations.kaffarahDetails, onChange: (o) => e((r) => ({ ...r, islamic: { ...r.islamic, obligations: { ...r.islamic.obligations, kaffarahDetails: o.target.value } } })), placeholder: "e.g., Feed 60 poor people for broken oath", t: s })), /* @__PURE__ */ React.createElement(FormField, { label: "Other Obligations", type: "textarea", value: t.islamic.obligations.other, onChange: (o) => e((r) => ({ ...r, islamic: { ...r.islamic, obligations: { ...r.islamic.obligations, other: o.target.value } } })), placeholder: "Any other Islamic obligations to be fulfilled from your estate", t: s }), /* @__PURE__ */ React.createElement("h3", { style: { color: a.text, fontSize: "1rem", marginBottom: "1rem", marginTop: "2rem" } }, "Funeral & Burial Wishes"), /* @__PURE__ */ React.createElement(FormField, { label: "Burial Preference", type: "select", value: t.islamic.burial, onChange: (o) => e((r) => ({ ...r, islamic: { ...r.islamic, burial: o.target.value } })), options: BURIAL_PREFS, required: !0, t: s }), t.islamic.burial === "specific" && /* @__PURE__ */ React.createElement(FormField, { label: "Specific Burial Location", value: t.islamic.burialLocation, onChange: (o) => e((r) => ({ ...r, islamic: { ...r.islamic, burialLocation: o.target.value } })), placeholder: "Enter specific cemetery or location", t: s }), /* @__PURE__ */ React.createElement(FormField, { label: "Additional Funeral Instructions", type: "textarea", value: t.islamic.notes, onChange: (o) => e((r) => ({ ...r, islamic: { ...r.islamic, notes: o.target.value } })), placeholder: "Any specific burial, funeral, or janazah instructions...", t: s })), l === 3 && /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h2", { style: { ...f.h1, fontSize: "22px", marginBottom: "16px" } }, "Executors, guardians and arbiters"), /* @__PURE__ */ React.createElement("h3", { style: { color: a.text, fontSize: "1rem", marginBottom: "1rem" } }, "Executors"), /* @__PURE__ */ React.createElement("p", { style: { color: a.textSec, fontSize: "0.875rem", marginBottom: "1rem" } }, "Choose trustworthy individuals to manage your estate. Recommended: 2-4 executors."), t.executors.map((o, r) => /* @__PURE__ */ React.createElement("div", { key: r, style: { background: a.bg, padding: "1rem", borderRadius: "0.5rem", marginBottom: "1rem" } }, /* @__PURE__ */ React.createElement(FormField, { label: "Name", value: o.name, onChange: (b) => {
    const C = b.target.value;
    e((S) => {
      const w = S.executors.map((d, O) => O === r ? { ...d, name: C } : d);
      return { ...S, executors: w };
    });
  }, t: s }), /* @__PURE__ */ React.createElement(FormField, { label: "Relationship", value: o.relationship, onChange: (b) => {
    const C = b.target.value;
    e((S) => {
      const w = S.executors.map((d, O) => O === r ? { ...d, relationship: C } : d);
      return { ...S, executors: w };
    });
  }, t: s }), /* @__PURE__ */ React.createElement(FormField, { label: "Contact Details", value: o.contact, onChange: (b) => {
    const C = b.target.value;
    e((S) => {
      const w = S.executors.map((d, O) => O === r ? { ...d, contact: C } : d);
      return { ...S, executors: w };
    });
  }, placeholder: "Phone and/or email", t: s }), /* @__PURE__ */ React.createElement("button", { onClick: () => e((b) => ({ ...b, executors: b.executors.filter((C, S) => S !== r) })), style: f.danger }, /* @__PURE__ */ React.createElement(UI.Trash, { size: 16 }), " Remove"))), /* @__PURE__ */ React.createElement("button", { onClick: () => e((o) => ({ ...o, executors: [...o.executors, { name: "", relationship: "", contact: "" }] })), style: { ...f.dashed, marginBottom: "28px" } }, /* @__PURE__ */ React.createElement(UI.Plus, { size: 18 }), " Add executor"), /* @__PURE__ */ React.createElement("h3", { style: { color: a.text, fontSize: "1rem", marginBottom: "1rem" } }, "Guardians (for minor children)"), /* @__PURE__ */ React.createElement("p", { style: { color: a.textSec, fontSize: "0.875rem", marginBottom: "1rem" } }, "Only needed if you have children under 18. Skip if not applicable."), t.guardians.map((o, r) => /* @__PURE__ */ React.createElement("div", { key: r, style: { background: a.bg, padding: "1rem", borderRadius: "0.5rem", marginBottom: "1rem" } }, /* @__PURE__ */ React.createElement(FormField, { label: "Name", value: o.name, onChange: (b) => {
    const C = b.target.value;
    e((S) => {
      const w = S.guardians.map((d, O) => O === r ? { ...d, name: C } : d);
      return { ...S, guardians: w };
    });
  }, t: s }), /* @__PURE__ */ React.createElement(FormField, { label: "Relationship", value: o.relationship, onChange: (b) => {
    const C = b.target.value;
    e((S) => {
      const w = S.guardians.map((d, O) => O === r ? { ...d, relationship: C } : d);
      return { ...S, guardians: w };
    });
  }, t: s }), /* @__PURE__ */ React.createElement("button", { onClick: () => e((b) => ({ ...b, guardians: b.guardians.filter((C, S) => S !== r) })), style: f.danger }, /* @__PURE__ */ React.createElement(UI.Trash, { size: 16 }), " Remove"))), /* @__PURE__ */ React.createElement("button", { onClick: () => e((o) => ({ ...o, guardians: [...o.guardians, { name: "", relationship: "" }] })), style: { ...f.dashed, marginBottom: "28px" } }, /* @__PURE__ */ React.createElement(UI.Plus, { size: 18 }), " Add guardian"), /* @__PURE__ */ React.createElement("h3", { style: { color: a.text, fontSize: "1rem", marginBottom: "1rem" } }, "Arbiters (Islamic Scholars)"), /* @__PURE__ */ React.createElement("p", { style: { color: a.textSec, fontSize: "0.875rem", marginBottom: "1rem" } }, "Appoint 1-2 Islamic scholars to resolve any disputes about Faraid distribution or Islamic law interpretation."), t.arbiters.map((o, r) => /* @__PURE__ */ React.createElement("div", { key: r, style: { background: a.bg, padding: "1rem", borderRadius: "0.5rem", marginBottom: "1rem" } }, /* @__PURE__ */ React.createElement(FormField, { label: "Scholar Name", value: o.name, onChange: (b) => {
    const C = b.target.value;
    e((S) => {
      const w = S.arbiters.map((d, O) => O === r ? { ...d, name: C } : d);
      return { ...S, arbiters: w };
    });
  }, t: s }), /* @__PURE__ */ React.createElement(FormField, { label: "Qualification", value: o.qualification, onChange: (b) => {
    const C = b.target.value;
    e((S) => {
      const w = S.arbiters.map((d, O) => O === r ? { ...d, qualification: C } : d);
      return { ...S, arbiters: w };
    });
  }, placeholder: "e.g., Mufti, Alim, Sheikh", t: s }), /* @__PURE__ */ React.createElement(FormField, { label: "Institution/Mosque", value: o.institution, onChange: (b) => {
    const C = b.target.value;
    e((S) => {
      const w = S.arbiters.map((d, O) => O === r ? { ...d, institution: C } : d);
      return { ...S, arbiters: w };
    });
  }, placeholder: "e.g., Al-Azhar, Local Islamic Center", t: s }), /* @__PURE__ */ React.createElement(FormField, { label: "Contact Details", value: o.contact, onChange: (b) => {
    const C = b.target.value;
    e((S) => {
      const w = S.arbiters.map((d, O) => O === r ? { ...d, contact: C } : d);
      return { ...S, arbiters: w };
    });
  }, placeholder: "Phone and/or email", t: s }), /* @__PURE__ */ React.createElement("button", { onClick: () => e((b) => ({ ...b, arbiters: b.arbiters.filter((C, S) => S !== r) })), style: f.danger }, /* @__PURE__ */ React.createElement(UI.Trash, { size: 16 }), " Remove"))), /* @__PURE__ */ React.createElement("button", { onClick: () => e((o) => ({ ...o, arbiters: [...o.arbiters, { name: "", qualification: "", institution: "", contact: "" }] })), style: f.dashed }, /* @__PURE__ */ React.createElement(UI.Plus, { size: 18 }), " Add arbiter")), l === 4 && /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h2", { style: { ...f.h1, fontSize: "22px", marginBottom: "16px" } }, "Wasiyyah and waqf"), /* @__PURE__ */ React.createElement("div", { style: { background: a.bg, padding: "1rem", borderRadius: "0.5rem", marginBottom: "1.5rem" } }, /* @__PURE__ */ React.createElement("p", { style: { color: a.text, fontSize: "0.875rem", lineHeight: 1.6 } }, "Islamic law permits bequests (wasiyyah) of up to one-third of your estate to non-heirs or charitable causes. You may also establish a Waqf (charitable endowment).")), /* @__PURE__ */ React.createElement("h3", { style: { color: a.text, fontSize: "1rem", marginBottom: "1rem" } }, "Wasiyyah (Bequest)"), /* @__PURE__ */ React.createElement("div", { style: { marginBottom: "1.5rem" } }, /* @__PURE__ */ React.createElement("label", { style: { display: "flex", alignItems: "center", gap: "0.5rem", cursor: "pointer" } }, /* @__PURE__ */ React.createElement("input", { type: "checkbox", checked: t.wasiyyah.enabled, onChange: (o) => e((r) => ({ ...r, wasiyyah: { ...r.wasiyyah, enabled: o.target.checked } })), style: { width: "auto" } }), /* @__PURE__ */ React.createElement("span", { style: { color: a.text, fontWeight: 600 } }, "I want to make a wasiyyah bequest"))), t.wasiyyah.enabled && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(FormField, { label: "Amount or Percentage", value: t.wasiyyah.amount, onChange: (o) => e((r) => ({ ...r, wasiyyah: { ...r.wasiyyah, amount: o.target.value } })), placeholder: "e.g., \xA35000 or 10% or one-third", helpText: "Maximum: one-third of your estate", t: s }), /* @__PURE__ */ React.createElement(FormField, { label: "Beneficiary", value: t.wasiyyah.beneficiary, onChange: (o) => e((r) => ({ ...r, wasiyyah: { ...r.wasiyyah, beneficiary: o.target.value } })), placeholder: "Name of person or charity", t: s }), /* @__PURE__ */ React.createElement(FormField, { label: "Purpose", type: "textarea", value: t.wasiyyah.purpose, onChange: (o) => e((r) => ({ ...r, wasiyyah: { ...r.wasiyyah, purpose: o.target.value } })), placeholder: "Purpose of this bequest...", t: s })), /* @__PURE__ */ React.createElement("h3", { style: { color: a.text, fontSize: "1rem", marginBottom: "1rem", marginTop: "2rem" } }, "Waqf (Charitable Endowment)"), /* @__PURE__ */ React.createElement("div", { style: { marginBottom: "1.5rem" } }, /* @__PURE__ */ React.createElement("label", { style: { display: "flex", alignItems: "center", gap: "0.5rem", cursor: "pointer" } }, /* @__PURE__ */ React.createElement("input", { type: "checkbox", checked: t.waqf.enabled, onChange: (o) => e((r) => ({ ...r, waqf: { ...r.waqf, enabled: o.target.checked } })), style: { width: "auto" } }), /* @__PURE__ */ React.createElement("span", { style: { color: a.text, fontWeight: 600 } }, "I want to establish a Waqf"))), t.waqf.enabled && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(FormField, { label: "Amount or Asset", value: t.waqf.amount, onChange: (o) => e((r) => ({ ...r, waqf: { ...r.waqf, amount: o.target.value } })), placeholder: "e.g., \xA310,000 or property address", helpText: "Assets held in perpetuity for charitable purposes", t: s }), /* @__PURE__ */ React.createElement(FormField, { label: "Purpose", type: "textarea", value: t.waqf.purpose, onChange: (o) => e((r) => ({ ...r, waqf: { ...r.waqf, purpose: o.target.value } })), placeholder: "e.g., Support orphans, build mosque, fund Islamic education", t: s }), /* @__PURE__ */ React.createElement(FormField, { label: "Beneficiaries", type: "textarea", value: t.waqf.beneficiaries, onChange: (o) => e((r) => ({ ...r, waqf: { ...r.waqf, beneficiaries: o.target.value } })), placeholder: "Who should benefit from the income generated by this Waqf", t: s }))), l === 5 && /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h2", { style: { ...f.h1, fontSize: "22px", marginBottom: "16px" } }, "Other wishes"), /* @__PURE__ */ React.createElement("p", { style: { color: a.textSec, fontSize: "0.875rem", marginBottom: "1.5rem", lineHeight: 1.6 } }, "Record any additional wishes, instructions, or matters not covered elsewhere in your Will. This may include funeral preferences, messages to loved ones, guidance on specific items, or any other lawful instructions you wish to leave."), /* @__PURE__ */ React.createElement("div", { style: { marginBottom: "1.25rem" } }, /* @__PURE__ */ React.createElement("label", { style: { color: a.text } }, "Additional Instructions & Wishes"), /* @__PURE__ */ React.createElement(
    "textarea",
    {
      value: t.otherInstructions || "",
      onChange: (o) => e((r) => ({ ...r, otherInstructions: o.target.value })),
      placeholder: "e.g. I wish my personal library to be donated to my local mosque...",
      rows: 8,
      style: { background: a.surface, color: a.text, borderColor: a.border, resize: "vertical", lineHeight: 1.7 }
    }
  ), /* @__PURE__ */ React.createElement("p", { style: { color: a.textSec, fontSize: "0.75rem", marginTop: "0.4rem" } }, (t.otherInstructions || "").length, " characters \u2014 optional")), /* @__PURE__ */ React.createElement("div", { style: { background: "#fdf8ef", border: "1px solid #e8c87a", borderRadius: "0.875rem", padding: "0.875rem", fontSize: "0.8rem", color: "#7a5a20", lineHeight: 1.6, display: "flex", gap: "0.5rem", alignItems: "flex-start" } }, /* @__PURE__ */ React.createElement(Ic.Warning, { size: 14 }), /* @__PURE__ */ React.createElement("span", null, "Ensure any instructions are lawful and do not contradict your Faraid obligations or the rest of this Will. Consult a qualified Islamic scholar or solicitor if unsure."))), l === 6 && /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h2", { style: { ...f.h1, fontSize: "22px", marginBottom: "16px" } }, "Review your Will"), /* @__PURE__ */ React.createElement("div", { style: { background: a.bg, padding: "1rem", borderRadius: "0.5rem", marginBottom: "1rem" } }, /* @__PURE__ */ React.createElement("h3", { style: { color: a.text, fontSize: "0.875rem", fontWeight: 600, marginBottom: "0.5rem" } }, "Personal Details"), /* @__PURE__ */ React.createElement("p", { style: { color: a.textSec, fontSize: "0.875rem" } }, t.personal.fullName), /* @__PURE__ */ React.createElement("p", { style: { color: a.textSec, fontSize: "0.875rem" } }, "DOB: ", t.personal.dob), /* @__PURE__ */ React.createElement("p", { style: { color: a.textSec, fontSize: "0.875rem" } }, t.personal.address)), /* @__PURE__ */ React.createElement("div", { style: { background: a.bg, padding: "1rem", borderRadius: "0.5rem", marginBottom: "1rem" } }, /* @__PURE__ */ React.createElement("h3", { style: { color: a.text, fontSize: "0.875rem", fontWeight: 600, marginBottom: "0.5rem" } }, "Islamic Obligations"), t.islamic.obligations.hajj && /* @__PURE__ */ React.createElement("p", { style: { color: a.textSec, fontSize: "0.875rem" } }, "\u2713 Outstanding Hajj"), t.islamic.obligations.zakah && /* @__PURE__ */ React.createElement("p", { style: { color: a.textSec, fontSize: "0.875rem" } }, "\u2713 Outstanding Zakah"), t.islamic.obligations.qard && /* @__PURE__ */ React.createElement("p", { style: { color: a.textSec, fontSize: "0.875rem" } }, "\u2713 Qard (Debts)"), t.islamic.obligations.kaffarah && /* @__PURE__ */ React.createElement("p", { style: { color: a.textSec, fontSize: "0.875rem" } }, "\u2713 Kaffarah"), !Object.values(t.islamic.obligations).some((o) => o) && /* @__PURE__ */ React.createElement("p", { style: { color: a.textSec, fontSize: "0.875rem" } }, "None specified")), /* @__PURE__ */ React.createElement("div", { style: { background: a.bg, padding: "1rem", borderRadius: "0.5rem", marginBottom: "1rem" } }, /* @__PURE__ */ React.createElement("h3", { style: { color: a.text, fontSize: "0.875rem", fontWeight: 600, marginBottom: "0.5rem" } }, "Executors (", t.executors.length, ")"), t.executors.map((o, r) => /* @__PURE__ */ React.createElement("p", { key: r, style: { color: a.textSec, fontSize: "0.875rem" } }, o.name, " (", o.relationship, ")")), t.executors.length === 0 && /* @__PURE__ */ React.createElement("p", { style: { color: a.textSec, fontSize: "0.875rem" } }, "None appointed")), /* @__PURE__ */ React.createElement("div", { style: { background: a.bg, padding: "1rem", borderRadius: "0.5rem", marginBottom: "1rem" } }, /* @__PURE__ */ React.createElement("h3", { style: { color: a.text, fontSize: "0.875rem", fontWeight: 600, marginBottom: "0.5rem" } }, "Guardians (", t.guardians.length, ")"), t.guardians.map((o, r) => /* @__PURE__ */ React.createElement("p", { key: r, style: { color: a.textSec, fontSize: "0.875rem" } }, o.name, " (", o.relationship, ")")), t.guardians.length === 0 && /* @__PURE__ */ React.createElement("p", { style: { color: a.textSec, fontSize: "0.875rem" } }, "None appointed")), /* @__PURE__ */ React.createElement("div", { style: { background: a.bg, padding: "1rem", borderRadius: "0.5rem", marginBottom: "1rem" } }, /* @__PURE__ */ React.createElement("h3", { style: { color: a.text, fontSize: "0.875rem", fontWeight: 600, marginBottom: "0.5rem" } }, "Arbiters (", t.arbiters.length, ")"), t.arbiters.map((o, r) => /* @__PURE__ */ React.createElement("p", { key: r, style: { color: a.textSec, fontSize: "0.875rem" } }, o.name, " (", o.qualification, ")")), t.arbiters.length === 0 && /* @__PURE__ */ React.createElement("p", { style: { color: a.textSec, fontSize: "0.875rem" } }, "None appointed")), /* @__PURE__ */ React.createElement("div", { style: { background: a.bg, padding: "1rem", borderRadius: "0.5rem", marginBottom: "1rem" } }, /* @__PURE__ */ React.createElement("h3", { style: { color: a.text, fontSize: "0.875rem", fontWeight: 600, marginBottom: "0.5rem" } }, "Wasiyyah"), /* @__PURE__ */ React.createElement("p", { style: { color: a.textSec, fontSize: "0.875rem" } }, t.wasiyyah.enabled ? `${t.wasiyyah.amount} to ${t.wasiyyah.beneficiary}` : "None specified")), /* @__PURE__ */ React.createElement("div", { style: { background: a.bg, padding: "1rem", borderRadius: "0.5rem", marginBottom: "1rem" } }, /* @__PURE__ */ React.createElement("h3", { style: { color: a.text, fontSize: "0.875rem", fontWeight: 600, marginBottom: "0.5rem" } }, "Waqf"), /* @__PURE__ */ React.createElement("p", { style: { color: a.textSec, fontSize: "0.875rem" } }, t.waqf.enabled ? `${t.waqf.amount} for ${t.waqf.purpose}` : "None established")), t.otherInstructions ? /* @__PURE__ */ React.createElement("div", { style: { background: a.bg, padding: "1rem", borderRadius: "0.75rem", marginBottom: "0.75rem" } }, /* @__PURE__ */ React.createElement("h3", { style: { color: a.text, fontSize: "0.875rem", fontWeight: 700, marginBottom: "0.5rem" } }, "Other Instructions"), /* @__PURE__ */ React.createElement("p", { style: { color: a.textSec, fontSize: "0.875rem", whiteSpace: "pre-wrap", lineHeight: 1.6 } }, t.otherInstructions)) : null, /* @__PURE__ */ React.createElement("div", { style: { background: "#fef3c7", padding: "1rem", borderRadius: "0.5rem", marginBottom: "1rem", border: "1px solid #fbbf24" } }, /* @__PURE__ */ React.createElement("p", { style: { color: "#92400e", fontSize: "0.875rem", fontWeight: 700, marginBottom: "0.35rem" } }, "Before you print"), /* @__PURE__ */ React.createElement("p", { style: { color: "#92400e", fontSize: "0.8rem", lineHeight: 1.6 } }, "Please check everything carefully. Once you sign it with two witnesses it becomes a legal document. Consider having a solicitor and a qualified scholar review it first."))), l === 7 && /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h2", { style: { ...f.h1, fontSize: "22px", marginBottom: "8px" } }, "Print and sign"), /* @__PURE__ */ React.createElement("p", { style: { color: a.textSec, fontSize: "14.5px", lineHeight: 1.55, marginBottom: "16px" } }, "Your Will isn't valid until it's signed on paper. Here's how to make it legally binding in England and Wales."), /* @__PURE__ */ React.createElement("ol", { style: { listStyle: "none", margin: "0 0 16px", padding: 0, display: "flex", flexDirection: "column", gap: "10px" } }, [
    ["Print it", "Print the Will on A4 paper. Don't sign anything on screen."],
    ["Sign in front of two witnesses", "Sign in ink while both witnesses are present at the same time."],
    ["Your witnesses sign", "Each witness signs in front of you and each other."],
    ["Date it and keep it safe", "Write the date by hand. Keep the original somewhere safe and tell your executors where it is."]
  ].map(([o, r], b) => /* @__PURE__ */ React.createElement("li", { key: b, style: { display: "flex", gap: "12px", padding: "12px 14px", borderRadius: "16px", background: a.bg } }, /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true", style: { width: "28px", height: "28px", borderRadius: "14px", background: a.soft, color: a.primaryText, fontWeight: 800, fontSize: "14px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 } }, b + 1), /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement("strong", { style: { display: "block", fontSize: "15px", color: a.text } }, o), /* @__PURE__ */ React.createElement("span", { style: { fontSize: "13.5px", lineHeight: 1.5, color: a.textSec } }, r))))), /* @__PURE__ */ React.createElement("div", { style: { ...f.note("warn"), marginBottom: "20px" } }, /* @__PURE__ */ React.createElement(UI.Alert, { size: 18 }), /* @__PURE__ */ React.createElement("span", null, "Witnesses must be adults and must not inherit under the Will, or be married to someone who does. A typed, drawn or on-screen signature does not make a Will valid.")), /* @__PURE__ */ React.createElement("h3", { style: { color: a.text, fontSize: "16px", fontWeight: 800, margin: "0 0 4px" } }, "Witness details (optional)"), /* @__PURE__ */ React.createElement("p", { style: { color: a.textSec, fontSize: "13.5px", lineHeight: 1.5, margin: "0 0 12px" } }, "Type their names and addresses to have them printed, or leave these blank for your witnesses to fill in by hand."), [["witness1", "First witness", $], ["witness2", "Second witness", u]].map(([o, r, b]) => /* @__PURE__ */ React.createElement("div", { key: o, style: { background: a.bg, padding: "14px", borderRadius: "16px", marginBottom: "10px" } }, /* @__PURE__ */ React.createElement("p", { style: { margin: "0 0 10px", fontWeight: 700, fontSize: "14px", color: a.text } }, r), /* @__PURE__ */ React.createElement(FormField, { label: "Full name", value: b.name || "", onChange: (C) => T(o, "name", C.target.value), t: s }), /* @__PURE__ */ React.createElement(FormField, { label: "Address", value: b.address || "", onChange: (C) => T(o, "address", C.target.value), t: s }))), /* @__PURE__ */ React.createElement("button", { onClick: k, style: { ...f.btn, width: "100%", marginTop: "8px" } }, /* @__PURE__ */ React.createElement(UI.Print, { size: 20 }), " Print your Will")), z && /* @__PURE__ */ React.createElement("p", { role: "alert", style: { ...f.note("warn"), margin: "16px 0 0" } }, /* @__PURE__ */ React.createElement(UI.Alert, { size: 18 }), z))), /* @__PURE__ */ React.createElement("div", { style: f.bottomBar }, /* @__PURE__ */ React.createElement("div", { style: f.bottomIn }, l > 1 && /* @__PURE__ */ React.createElement("button", { onClick: () => {
    D(""), A(l - 1);
  }, style: f.btn2 }, /* @__PURE__ */ React.createElement(UI.Back, { size: 18 }), " Back"), l < 7 ? /* @__PURE__ */ React.createElement("button", { onClick: () => {
    const o = L(l);
    if (o) {
      D(o);
      return;
    }
    D(""), A(l + 1);
  }, style: { ...f.btn, flex: 1 } }, l === 6 ? "Continue to print" : "Continue", " ", /* @__PURE__ */ React.createElement(UI.Next, { size: 18 })) : /* @__PURE__ */ React.createElement("button", { onClick: k, style: { ...f.btn, flex: 1 } }, /* @__PURE__ */ React.createElement(UI.Print, { size: 18 }), " Print Will"))));
}
const _gcd = (t, e) => {
  for (t = Math.abs(t), e = Math.abs(e); e; )
    [t, e] = [e, t % e];
  return t || 1;
}, Fr = (t, e = 1) => {
  e < 0 && (t = -t, e = -e);
  const l = _gcd(t, e);
  return { n: t / l, d: e / l };
}, fAdd = (t, e) => Fr(t.n * e.d + e.n * t.d, t.d * e.d), fSub = (t, e) => Fr(t.n * e.d - e.n * t.d, t.d * e.d), fMul = (t, e) => Fr(t.n * e.n, t.d * e.d), fDiv = (t, e) => Fr(t.n * e.d, t.d * e.n), fCmp = (t, e) => t.n * e.d - e.n * t.d, fMax = (...t) => t.reduce((e, l) => fCmp(l, e) > 0 ? l : e), fMin = (t, e) => fCmp(t, e) < 0 ? t : e, fNum = (t) => t.n / t.d, fStr = (t) => t.d === 1 ? String(t.n) : t.n + "/" + t.d, ZERO = Fr(0), ONE = Fr(1), calculateFaraid = (t, e, l) => {
  if (!(e > 0)) return null;
  const A = l || "hanafi", j = A === "hanafi", a = A === "maliki", Q = A === "shafii", ee = A === "hanbali", M = (m) => Math.max(0, parseInt(m || 0, 10) || 0), s = t || {}, f = !!s.spouseExists && s.spouseType === "husband", Z = s.spouseExists && s.spouseType !== "husband" ? Math.min(4, Math.max(1, M(s.wives) || 1)) : 0, H = M(s.sons), $ = M(s.daughters);
  let u = M(s.sonsSons), T = M(s.sonsDaughters);
  const z = !!s.fatherAlive, D = !!s.motherAlive;
  let L = M(s.fullBrothers), k = M(s.fullSisters), x = M(s.paternalBrothers), o = M(s.paternalSisters), r = M(s.maternalBrothers), b = M(s.maternalSisters);
  const C = [], S = [], w = (m, q) => S.push({ label: m, by: q }), d = (m, q, ne) => ne === 1 ? m : q + " (" + ne + ")";
  H > 0 && (u && w(d("Son's son", "Son's sons", u), "son"), T && w(d("Son's daughter", "Son's daughters", T), "son"), u = 0, T = 0), T > 0 && u === 0 && $ >= 2 && (w(d("Son's daughter", "Son's daughters", T), "two or more daughters take the full 2/3"), T = 0);
  const O = H > 0 || u > 0, se = $ > 0 || T > 0, re = O || se, Be = M(s.fullBrothers) + M(s.fullSisters) + M(s.paternalBrothers) + M(s.paternalSisters) + M(s.maternalBrothers) + M(s.maternalSisters);
  let Fe = !!s.grandfatherAlive && !z;
  s.grandfatherAlive && z && w("Paternal grandfather", "father");
  let ke = !!s.grandmotherAlive && !D;
  s.grandmotherAlive && D && w("Maternal grandmother", "mother");
  let we = !!s.paternalGrandmotherAlive && !D && (ee || !z);
  s.paternalGrandmotherAlive && D ? w("Paternal grandmother", "mother") : s.paternalGrandmotherAlive && z && !ee && w("Paternal grandmother", "father (Hanafi, Maliki and Shafi\u02BFi view)"), s.paternalGrandmotherAlive && z && ee && !D && C.push("Hanbali view: the father does not exclude his own mother, so the paternal grandmother inherits 1/6 alongside him.");
  const Ae = r + b;
  Ae > 0 && (re || z || Fe) && (w(d("Maternal half-sibling", "Maternal half-siblings", Ae), re ? "descendants" : z ? "father" : "grandfather"), r = 0, b = 0);
  const Ie = (m) => {
    L && w(d("Full brother", "Full brothers", L), m), k && w(d("Full sister", "Full sisters", k), m), x && w(d("Paternal half-brother", "Paternal half-brothers", x), m), o && w(d("Paternal half-sister", "Paternal half-sisters", o), m), L = k = x = o = 0;
  };
  O ? Ie(H > 0 ? "son" : "son's son") : z ? Ie("father") : Fe && j && L + k + x + o > 0 && (Ie("grandfather (Hanafi view)"), C.push("Hanafi view (Abu Hanifa, following Abu Bakr): the paternal grandfather takes the place of the father and excludes all full and paternal siblings. The other three schools follow Zayd ibn Thabit and let siblings share with him."));
  const me = Fe && L + k + x + o > 0;
  let Se = !1, Ce = !1;
  me || (L > 0 && (x && w(d("Paternal half-brother", "Paternal half-brothers", x), "full brother"), o && w(d("Paternal half-sister", "Paternal half-sisters", o), "full brother"), x = o = 0), k > 0 && L === 0 && se && (Se = !0, x && w(d("Paternal half-brother", "Paternal half-brothers", x), "full sister inheriting as residuary with daughters"), o && w(d("Paternal half-sister", "Paternal half-sisters", o), "full sister inheriting as residuary with daughters"), x = o = 0), k >= 2 && L === 0 && o > 0 && x === 0 && (w(d("Paternal half-sister", "Paternal half-sisters", o), "two or more full sisters take the full 2/3"), o = 0), o > 0 && x === 0 && k === 0 && se && (Ce = !0));
  const U = [], W = (m, q, ne, pe, ie) => {
    const B = { key: m, label: q, count: ne, fard: pe, basis: ie, amountF: ZERO };
    return U.push(B), B;
  };
  let ye = !1;
  if (f && W("husband", "Husband", 1, re ? Fr(1, 4) : Fr(1, 2), re ? "Fard 1/4" : "Fard 1/2"), Z && W("wives", d("Wife", "Wives", Z), Z, re ? Fr(1, 8) : Fr(1, 4), (re ? "Fard 1/8" : "Fard 1/4") + (Z > 1 ? " shared" : "")), D)
    if (re || Be >= 2) W("mother", "Mother", 1, Fr(1, 6), "Fard 1/6");
    else if ((f || Z) && z) {
      ye = !0;
      const m = fSub(ONE, f ? Fr(1, 2) : Fr(1, 4));
      W("mother", "Mother", 1, fDiv(m, Fr(3)), "1/3 of remainder (\u02BFUmariyyatan)");
    } else W("mother", "Mother", 1, Fr(1, 3), "Fard 1/3");
  const le = (ke ? 1 : 0) + (we ? 1 : 0);
  ke && W("maternalGrandmother", "Maternal grandmother", 1, Fr(1, 6 * le), le > 1 ? "Fard 1/6 shared" : "Fard 1/6"), we && W("paternalGrandmother", "Paternal grandmother", 1, Fr(1, 6 * le), le > 1 ? "Fard 1/6 shared" : "Fard 1/6");
  let de = null, te = null;
  z && (de = W("father", "Father", 1, re ? Fr(1, 6) : null, O ? "Fard 1/6" : se ? "Fard 1/6 + residue" : "\u02BFAsaba (residue)")), Fe && !me && (te = W("grandfather", "Paternal grandfather", 1, re ? Fr(1, 6) : null, O ? "Fard 1/6" : se ? "Fard 1/6 + residue" : "\u02BFAsaba (residue)"));
  let Te = null, be = null;
  if ($ > 0 && H === 0 && (Te = W("daughters", d("Daughter", "Daughters", $), $, $ === 1 ? Fr(1, 2) : Fr(2, 3), $ === 1 ? "Fard 1/2" : "Fard 2/3 shared")), T > 0 && u === 0 && ($ === 0 ? be = W("sonsDaughters", d("Son's daughter", "Son's daughters", T), T, T === 1 ? Fr(1, 2) : Fr(2, 3), T === 1 ? "Fard 1/2" : "Fard 2/3 shared") : be = W("sonsDaughters", d("Son's daughter", "Son's daughters", T), T, Fr(1, 6), "Fard 1/6 (completing 2/3)")), r + b > 0) {
    const m = r + b === 1 ? Fr(1, 6) : Fr(1, 3), q = fDiv(m, Fr(r + b));
    r && W("maternalBrothers", d("Maternal half-brother", "Maternal half-brothers", r), r, fMul(q, Fr(r)), r + b === 1 ? "Fard 1/6" : "Fard 1/3 shared equally"), b && W("maternalSisters", d("Maternal half-sister", "Maternal half-sisters", b), b, fMul(q, Fr(b)), r + b === 1 ? "Fard 1/6" : "Fard 1/3 shared equally");
  }
  me || (k > 0 && L === 0 && !Se && W("fullSisters", d("Full sister", "Full sisters", k), k, k === 1 ? Fr(1, 2) : Fr(2, 3), k === 1 ? "Fard 1/2" : "Fard 2/3 shared"), o > 0 && x === 0 && !Ce && (k === 1 && L === 0 ? W("paternalSisters", d("Paternal half-sister", "Paternal half-sisters", o), o, Fr(1, 6), "Fard 1/6 (completing 2/3)") : k === 0 && W("paternalSisters", d("Paternal half-sister", "Paternal half-sisters", o), o, o === 1 ? Fr(1, 2) : Fr(2, 3), o === 1 ? "Fard 1/2" : "Fard 2/3 shared")));
  let ce = !1, c = !1, p = !1, ve = !1, xe = !1;
  const ae = () => U.reduce((m, q) => q.fard ? fAdd(m, q.fard) : m, ZERO);
  for (const m of U) m.fard && (m.amountF = m.fard);
  if (me) {
    const m = L + x === 0 && k + o === 1, q = f && D && !Z && !re && !ke && !we && r + b === 0 && m;
    if (te = W("grandfather", "Paternal grandfather", 1, null, ""), q) {
      ve = !0, ce = !0;
      const ne = U.find((B) => B.key === "husband"), pe = U.find((B) => B.key === "mother");
      ne.amountF = Fr(9, 27), ne.basis = "Fard 1/2 (reduced by \u02BFawl)", pe.amountF = Fr(6, 27), pe.basis = "Fard 1/3 (reduced by \u02BFawl)", te.amountF = Fr(8, 27), te.basis = "Akdariyya (1/6 + sister pooled, 2:1)";
      const ie = k === 1;
      W(ie ? "fullSisters" : "paternalSisters", ie ? "Full sister" : "Paternal half-sister", 1, null, "Akdariyya (1/2 pooled with grandfather, 2:1)").amountF = Fr(4, 27), C.push("al-Akdariyya: husband, mother, grandfather and one sister. The sister is given 1/2 and the grandfather 1/6 (\u02BFawl from 6 to 9), then their shares are pooled and split 2:1 \u2014 the case of Zayd ibn Thabit followed by the Maliki, Shafi\u02BFi and Hanbali schools.");
    } else {
      c = !0;
      const ne = ae(), pe = fSub(ONE, ne), ie = 2 + 2 * (L + x) + (k + o), B = fCmp(pe, ZERO) > 0 ? fMul(pe, Fr(2, ie)) : ZERO;
      let V, G;
      if (fCmp(ne, ZERO) === 0)
        V = fMax(B, Fr(1, 3)), G = fCmp(B, Fr(1, 3)) >= 0 ? "Muqasama (shares as a brother)" : "1/3 of the estate (better than muqasama)";
      else {
        const R = [[B, "Muqasama of the remainder"], [fDiv(pe, Fr(3)), "1/3 of the remainder"], [Fr(1, 6), "1/6 of the estate"]].reduce((oe, ge) => fCmp(ge[0], oe[0]) > 0 ? ge : oe);
        V = R[0], G = R[1];
      }
      te.amountF = V, te.basis = G, G === "1/6 of the estate" && (te.fard = Fr(1, 6));
      let i = fSub(pe, V);
      fCmp(i, ZERO) <= 0 && (i = ZERO, L + k + x + o && C.push("Nothing remains for the siblings after the grandfather\u2019s minimum of 1/6, so they receive nothing."));
      const v = (X, R, oe, ge, n, h, _, F) => {
        const y = 2 * X + R;
        y && (X && (W(ge, d(h[0], h[1], X), X, null, F).amountF = fMul(oe, Fr(2 * X, y))), R && (W(n, d(_[0], _[1], R), R, null, F).amountF = fMul(oe, Fr(R, y))));
      }, E = ["Full brother", "Full brothers"], I = ["Full sister", "Full sisters"], g = ["Paternal half-brother", "Paternal half-brothers"], N = ["Paternal half-sister", "Paternal half-sisters"];
      if (L > 0)
        v(L, k, i, "fullBrothers", "fullSisters", E, I, "Muqasama with grandfather (2:1)"), x + o && (w(d("Paternal half-sibling", "Paternal half-siblings", x + o), "full brother (counted against the grandfather \u2014 mu\u02BFadda)"), C.push("Mu\u02BFadda: paternal half-siblings are counted against the grandfather to reduce his share, then their portion passes to the full siblings."));
      else if (k > 0) {
        const X = k === 1 ? Fr(1, 2) : Fr(2, 3), R = fMin(i, X);
        W("fullSisters", d("Full sister", "Full sisters", k), k, null, "Muqasama with grandfather").amountF = R;
        const oe = fSub(i, R);
        x + o && (fCmp(oe, ZERO) > 0 ? v(x, o, oe, "paternalBrothers", "paternalSisters", g, N, "Remainder after full sister (mu\u02BFadda)") : w(d("Paternal half-sibling", "Paternal half-siblings", x + o), "full sister takes her full share (mu\u02BFadda)"), C.push("Mu\u02BFadda: paternal half-siblings are counted against the grandfather; the full sister then takes up to her fixed share and any balance goes to them."));
      } else v(x, o, i, "paternalBrothers", "paternalSisters", g, N, "Muqasama with grandfather (2:1)");
      const K = U.reduce((X, R) => fAdd(X, R.amountF), ZERO);
      if (fCmp(K, ONE) > 0) {
        ce = !0;
        for (const X of U) X.amountF = fDiv(X.amountF, K);
      }
    }
  } else {
    const m = ae();
    if (fCmp(m, ONE) > 0) {
      ce = !0;
      for (const B of U) B.fard && (B.amountF = fDiv(B.fard, m));
    }
    let q = fCmp(m, ONE) >= 0 ? ZERO : fSub(ONE, m);
    const ne = U.filter((B) => B.key === "maternalBrothers" || B.key === "maternalSisters"), pe = ne.reduce((B, V) => B + V.count, 0);
    if (fCmp(q, ZERO) === 0 && L > 0 && pe >= 2 && f && (D || ke || we) && !re)
      if (a || Q) {
        p = !0;
        const B = Fr(1, 3), V = pe + L + k, G = fDiv(B, Fr(V));
        for (const i of ne)
          i.amountF = fMul(G, Fr(i.count)), i.basis = "1/3 shared equally (Mushtaraka)";
        W("fullBrothers", d("Full brother", "Full brothers", L), L, null, "1/3 shared equally (Mushtaraka)").amountF = fMul(G, Fr(L)), k && (W("fullSisters", d("Full sister", "Full sisters", k), k, null, "1/3 shared equally (Mushtaraka)").amountF = fMul(G, Fr(k))), C.push("al-Mushtaraka (al-Himariyya): the full siblings would receive nothing, so they share the maternal siblings\u2019 1/3 equally with them, as all share the same mother \u2014 the ruling of \u02BFUmar followed by the Maliki and Shafi\u02BFi schools."), L = 0, k = 0;
      } else
        C.push("al-Mushtaraka (al-Himariyya): under the Hanafi and Hanbali schools the full siblings, as residuaries, receive nothing because the fixed shares exhaust the estate. The Maliki and Shafi\u02BFi schools would let them share the maternal siblings\u2019 1/3.");
    const ie = (B) => {
      const V = B.reduce((G, [, i]) => G + i, 0);
      for (const [G, i] of B) G.amountF = fAdd(G.amountF, fMul(q, Fr(i, V)));
      q = ZERO;
    };
    if (fCmp(q, ZERO) > 0 || L > 0 || H > 0 || u > 0) {
      if (H > 0) {
        const V = [[W("sons", d("Son", "Sons", H), H, null, $ ? "\u02BFAsaba (2:1 with daughters)" : "\u02BFAsaba (residue)"), 2 * H]];
        $ && V.push([W("daughters", d("Daughter", "Daughters", $), $, null, "\u02BFAsaba (2:1 with sons)"), $]), ie(V);
      } else if (u > 0) {
        const V = [[W("sonsSons", d("Son's son", "Son's sons", u), u, null, "\u02BFAsaba (residue)"), 2 * u]];
        T && V.push([W("sonsDaughters", d("Son's daughter", "Son's daughters", T), T, null, "\u02BFAsaba (2:1 with son\u2019s sons)"), T]), ie(V);
      } else if (de && !O) ie([[de, 1]]);
      else if (te && !O) ie([[te, 1]]);
      else if (L > 0) {
        const B = [[W("fullBrothers", d("Full brother", "Full brothers", L), L, null, k ? "\u02BFAsaba (2:1 with sisters)" : "\u02BFAsaba (residue)"), 2 * L]];
        k && B.push([W("fullSisters", d("Full sister", "Full sisters", k), k, null, "\u02BFAsaba (2:1 with brothers)"), k]), ie(B);
      } else if (Se) ie([[W("fullSisters", d("Full sister", "Full sisters", k), k, null, "\u02BFAsaba ma\u02BFa al-ghayr (with daughters)"), 1]]);
      else if (x > 0) {
        const B = [[W("paternalBrothers", d("Paternal half-brother", "Paternal half-brothers", x), x, null, o ? "\u02BFAsaba (2:1 with sisters)" : "\u02BFAsaba (residue)"), 2 * x]];
        o && B.push([W("paternalSisters", d("Paternal half-sister", "Paternal half-sisters", o), o, null, "\u02BFAsaba (2:1 with brothers)"), o]), ie(B);
      } else Ce && ie([[W("paternalSisters", d("Paternal half-sister", "Paternal half-sisters", o), o, null, "\u02BFAsaba ma\u02BFa al-ghayr (with daughters)"), 1]]);
      fCmp(q, ZERO) > 0 && H + u === 0 && L > 0;
    }
    if (ce) for (const B of U) B.fard && !B.basis.includes("\u02BFawl") && (B.basis += " (reduced by \u02BFawl)");
    if (fCmp(q, ZERO) > 0) {
      const B = ["husband", "wives"], V = U.filter((G) => G.fard && !B.includes(G.key));
      if (xe = !0, V.length) {
        const G = V.reduce((i, v) => fAdd(i, v.fard), ZERO);
        for (const i of V)
          i.amountF = fAdd(i.amountF, fMul(q, fDiv(i.fard, G))), i.basis += " + radd";
        C.push(j || ee ? "Radd: the surplus is returned to the fixed-share heirs in proportion to their shares (spouses excluded) \u2014 the Hanafi and Hanbali position." : a ? "Radd: classical Maliki doctrine gives the surplus to the Bayt al-Mal; later Maliki scholars return it to the fixed-share heirs (spouses excluded) where no properly run Bayt al-Mal exists, which is the case in the UK. That later view is applied here." : "Radd: classical Shafi\u02BFi doctrine gives the surplus to the Bayt al-Mal; later Shafi\u02BFi scholars return it to the fixed-share heirs (spouses excluded) where no properly run Bayt al-Mal exists, which is the case in the UK. That later view is applied here.");
      } else {
        const G = U.find((i) => B.includes(i.key));
        G ? (G.amountF = fAdd(G.amountF, q), G.basis += " + radd", C.push("Only a spouse inherits. Classically the remainder goes to distant kindred (dhawu al-arham) or the Bayt al-Mal. Where neither applies, later scholars of all four schools permit returning it to the spouse, which is applied here. Check whether any aunts, uncles, nephews, nieces or cousins survive \u2014 they may be entitled instead.")) : xe = !1;
      }
      q = ZERO;
    }
  }
  const ze = {};
  let We = ZERO;
  for (const m of U) {
    if (fCmp(m.amountF, ZERO) <= 0 && !m.fard) {
      w(m.label, "the fixed shares exhaust the estate, leaving no residue");
      continue;
    }
    We = fAdd(We, m.amountF), ze[m.key] = {
      label: m.label,
      count: m.count,
      basis: m.basis,
      isAsabah: !m.fard,
      fraction: fNum(m.amountF),
      fractionText: fStr(m.amountF),
      fard: m.fard ? fStr(m.fard) : null,
      amount: e * fNum(m.amountF)
    };
  }
  const ue = Object.values(ze).reduce((m, q) => m + q.amount, 0);
  return {
    shares: ze,
    excluded: S,
    notes: C,
    madhab: A,
    distributed: ue,
    unclaimed: Math.max(0, e - ue),
    totalFraction: fStr(We),
    awlApplied: ce,
    umariyyatanApplied: ye,
    muqasamaApplied: c,
    mushtarakaApplied: p,
    akdariyyaApplied: ve,
    raddApplied: xe
  };
};
function FaraidCalculator({ selectedProfile: t, theme: e, settings: l, setSettings: A, calcData: j, saveCalcForProfile: a, initialStep: Q, onBack: ee }) {
  const M = { text: e.text, textSec: e.textSec, surface: e.surface, border: e.border, borderStrong: e.borderStrong }, s = ui(e), [f, Z] = useState(Q || 1);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [f]);
  const [H, $] = useState([]), [u, T] = useState(!1), [z, D] = useState({ name: "", category: "Property", value: "" }), [L, k] = useState(null), [x, o] = useState([]), [r, b] = useState(!1), [C, S] = useState({ description: "", amount: "" }), [w, d] = useState(""), [O, se] = useState(""), re = { nrb: 325e3, rnrb: 175e3, rate: 0.4, charityRate: 0.36 }, [Be, Fe] = useState(""), [ke, we] = useState(""), [Ae, Ie] = useState(!1), [me, Se] = useState({
    married: !1,
    residence: !1,
    business: !1,
    charity: !1,
    pension: !1,
    gifts: !1
  }), Ce = {
    spouseExists: !1,
    spouseType: "wife",
    wives: 1,
    sons: 0,
    daughters: 0,
    sonsSons: 0,
    sonsDaughters: 0,
    fatherAlive: !1,
    motherAlive: !1,
    grandfatherAlive: !1,
    grandmotherAlive: !1,
    paternalGrandmotherAlive: !1,
    fullBrothers: 0,
    fullSisters: 0,
    paternalBrothers: 0,
    paternalSisters: 0,
    maternalBrothers: 0,
    maternalSisters: 0
  }, [U, W] = useState(Ce);
  useEffect(() => {
    if (t && j && j[t.id]) {
      const i = j[t.id];
      i.assets && $(i.assets), i.debts && o(i.debts), i.funeralCost !== void 0 && d(String(i.funeralCost)), i.wasiyyahAmount !== void 0 && se(String(i.wasiyyahAmount)), i.heirs && W({ ...Ce, ...i.heirs });
    }
  }, []), useEffect(() => {
    t && a && a(t.id, { assets: H, debts: x, funeralCost: w, wasiyyahAmount: O, heirs: U });
  }, [H, x, w, O, JSON.stringify(U)]);
  const ye = CURRENCIES[l.currency]?.symbol || "\xA3", le = H.reduce((i, v) => i + parseFloat(v.value || 0), 0), de = x.reduce((i, v) => i + parseFloat(v.amount || 0), 0), te = parseFloat(w || 0), Te = Math.max(0, le - de - te), be = Te / 3, ce = Math.min(parseFloat(O || 0), be), c = Math.max(0, Te - ce), p = f === 4 ? calculateFaraid(U, c, l.madhab) : null, ve = [
    "Property",
    "Land",
    "Cash & Bank",
    "Pension",
    "ISA",
    "Shares & Equities",
    "Funds & ETFs",
    "Bullion",
    "Crypto & Digital Assets",
    "Business Interest",
    "Vehicle",
    "Jewellery & Watches",
    "Forex",
    "Intellectual Property",
    "Receivables",
    "Other"
  ], xe = ["#17594F", "#C9A15A", "#7FAE9F", "#8C5F1E", "#3E6FA8", "#B8577A", "#5B6763", "#E3C584", "#2E8B7A", "#6B4E9B"], ae = (i) => `${ye}${Number(i || 0).toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, ze = p ? Object.entries(p.shares).map(([i, v]) => ({
    name: v.label,
    value: parseFloat((v.amount || 0).toFixed(2))
  })).filter((i) => i.value > 0) : [], We = ["Assets", "Debts & Wasiyyah", "Heirs", "Results"], ue = (i, v = "12px") => /* @__PURE__ */ React.createElement("div", { style: { background: e.surface, border: `1px solid ${e.border}`, borderRadius: "18px", padding: "4px 14px", marginBottom: v } }, i), m = (i, v, E = 0, I = 99, g) => {
    const N = U[v] || 0;
    return /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: "10px", padding: "6px 0", borderTop: `1px solid ${e.border}` } }, /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minWidth: 0 } }, /* @__PURE__ */ React.createElement("span", { style: { color: e.text, fontSize: "15px", fontWeight: 600, display: "block" } }, i), g && /* @__PURE__ */ React.createElement("span", { style: { color: e.textSec, fontSize: "12px" } }, g)), /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: () => W((K) => ({ ...K, [v]: Math.max(E, (K[v] || 0) - 1) })),
        disabled: N <= E,
        "aria-label": "Fewer: " + i,
        style: { width: "44px", height: "44px", borderRadius: "22px", border: `1px solid ${e.borderStrong}`, background: e.surface, color: N <= E ? e.borderStrong : e.text, cursor: N <= E ? "default" : "pointer", fontSize: "22px", lineHeight: 1, display: "flex", alignItems: "center", justifyContent: "center" }
      },
      "\u2212"
    ), /* @__PURE__ */ React.createElement("span", { "aria-live": "polite", style: { color: e.text, fontWeight: 800, fontSize: "16px", minWidth: "22px", textAlign: "center" } }, N), /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: () => W((K) => ({ ...K, [v]: Math.min(I, (K[v] || 0) + 1) })),
        disabled: N >= I,
        "aria-label": "More: " + i,
        style: { width: "44px", height: "44px", borderRadius: "22px", border: "none", background: N >= I ? e.borderStrong : e.primary, color: e.onPrimary, cursor: N >= I ? "default" : "pointer", fontSize: "22px", lineHeight: 1, display: "flex", alignItems: "center", justifyContent: "center" }
      },
      "+"
    ));
  }, q = (i, v, E) => {
    const I = !!U[v];
    return /* @__PURE__ */ React.createElement(
      "button",
      {
        role: "switch",
        "aria-checked": I,
        onClick: () => W((g) => ({ ...g, [v]: !g[v] })),
        style: { width: "100%", minHeight: "56px", display: "flex", alignItems: "center", gap: "10px", padding: "6px 0", border: "none", borderTop: `1px solid ${e.border}`, background: "transparent", cursor: "pointer", textAlign: "left" }
      },
      /* @__PURE__ */ React.createElement("span", { style: { flex: 1, minWidth: 0 } }, /* @__PURE__ */ React.createElement("span", { style: { color: e.text, fontSize: "15px", fontWeight: 600, display: "block" } }, i), E && /* @__PURE__ */ React.createElement("span", { style: { color: e.textSec, fontSize: "12px" } }, E)),
      /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true", style: { width: "50px", height: "30px", borderRadius: "15px", background: I ? e.primary : e.borderStrong, position: "relative", flexShrink: 0 } }, /* @__PURE__ */ React.createElement("span", { style: { position: "absolute", top: "3px", left: I ? "23px" : "3px", width: "24px", height: "24px", borderRadius: "12px", background: "#fff", transition: "left 0.15s" } }))
    );
  }, ne = () => /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h2", { style: { ...s.h1, fontSize: "22px" } }, "What's in the estate?"), /* @__PURE__ */ React.createElement("p", { style: { ...s.sub, marginBottom: "16px" } }, "List everything owned at the time of death, at today's value."), H.map((i, v) => /* @__PURE__ */ React.createElement("div", { key: v, style: { background: e.bg, borderRadius: "16px", padding: "10px 6px 10px 14px", marginBottom: "8px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", { style: { color: e.text, fontWeight: 600, margin: 0, fontSize: "0.9rem" } }, i.name), /* @__PURE__ */ React.createElement("p", { style: { color: e.textSec, fontSize: "0.75rem", margin: 0 } }, i.category)), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: "0.75rem" } }, /* @__PURE__ */ React.createElement("span", { style: { color: e.text, fontWeight: 800, whiteSpace: "nowrap" } }, ae(i.value)), /* @__PURE__ */ React.createElement("button", { onClick: () => {
    D(i), k(v), T(!0);
  }, "aria-label": "Edit " + i.name, style: s.ghostIcon }, /* @__PURE__ */ React.createElement(UI.Edit, { size: 18 })), /* @__PURE__ */ React.createElement("button", { onClick: () => $((E) => E.filter((I, g) => g !== v)), "aria-label": "Remove " + i.name, style: s.ghostIcon }, /* @__PURE__ */ React.createElement(UI.Trash, { size: 18 }))))), u ? /* @__PURE__ */ React.createElement("div", { style: { background: e.bg, borderRadius: "16px", padding: "16px", marginBottom: "12px" } }, /* @__PURE__ */ React.createElement("h3", { style: { color: e.text, fontSize: "16px", fontWeight: 800, marginBottom: "12px" } }, L !== null ? "Edit asset" : "Add an asset"), /* @__PURE__ */ React.createElement("div", { style: { marginBottom: "1rem" } }, /* @__PURE__ */ React.createElement("label", { htmlFor: "ml-asset-name", style: { color: e.text } }, "Description"), /* @__PURE__ */ React.createElement("input", { id: "ml-asset-name", value: z.name, onChange: (i) => D((v) => ({ ...v, name: i.target.value })), placeholder: "e.g. Family Home, Savings Account", style: { background: e.surface, color: e.text, borderColor: e.border } })), /* @__PURE__ */ React.createElement("div", { style: { marginBottom: "1rem" } }, /* @__PURE__ */ React.createElement("label", { htmlFor: "ml-asset-cat", style: { color: e.text } }, "Category"), /* @__PURE__ */ React.createElement("select", { id: "ml-asset-cat", value: z.category, onChange: (i) => D((v) => ({ ...v, category: i.target.value })), style: { background: e.surface, color: e.text, borderColor: e.border } }, ve.map((i) => /* @__PURE__ */ React.createElement("option", { key: i, value: i }, i)))), /* @__PURE__ */ React.createElement("div", { style: { marginBottom: "1.25rem" } }, /* @__PURE__ */ React.createElement("label", { htmlFor: "ml-asset-val", style: { color: e.text } }, "Value (", ye, ")"), /* @__PURE__ */ React.createElement("input", { id: "ml-asset-val", type: "number", inputMode: "decimal", value: z.value, onChange: (i) => D((v) => ({ ...v, value: i.target.value })), placeholder: "0.00", min: "0", style: { background: e.surface, color: e.text, borderColor: e.border } })), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: "0.75rem" } }, /* @__PURE__ */ React.createElement("button", { onClick: () => {
    !z.name || !z.value || (L !== null ? ($((i) => i.map((v, E) => E === L ? z : v)), k(null)) : $((i) => [...i, z]), D({ name: "", category: "Property", value: "" }), T(!1));
  }, style: { ...s.btn, flex: 1, order: 2 } }, "Save"), /* @__PURE__ */ React.createElement("button", { onClick: () => {
    T(!1), k(null), D({ name: "", category: "Property", value: "" });
  }, style: { ...s.btn2, flex: 1, order: 1 } }, "Cancel"))) : /* @__PURE__ */ React.createElement("button", { onClick: () => T(!0), style: { ...s.dashed, marginBottom: "16px" } }, /* @__PURE__ */ React.createElement(UI.Plus, { size: 18 }), " Add asset"), H.length > 0 && /* @__PURE__ */ React.createElement("div", { style: { background: e.soft, borderRadius: "16px", padding: "14px 16px" } }, /* @__PURE__ */ React.createElement("p", { style: { color: e.textSec, fontSize: "13px", fontWeight: 600, margin: "0 0 2px" } }, "Total before debts"), /* @__PURE__ */ React.createElement("p", { style: { color: e.primaryText, fontSize: "26px", fontWeight: 800, margin: 0, letterSpacing: "-0.02em" } }, ae(le)))), pe = () => /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h2", { style: { ...s.h1, fontSize: "22px" } }, "Debts and bequests"), /* @__PURE__ */ React.createElement("p", { style: { ...s.sub, marginBottom: "16px" } }, "These come out first, in this order: funeral costs, then debts, then any wasiyyah (up to one third of what's left)."), ue(/* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("h3", { style: { color: e.text, fontSize: "15px", fontWeight: 800, margin: "12px 0 10px" } }, "Funeral costs"), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("label", { htmlFor: "ml-funeral", style: { color: e.text } }, "Estimated cost (", ye, ")"), /* @__PURE__ */ React.createElement("input", { id: "ml-funeral", type: "number", inputMode: "decimal", value: w, onChange: (i) => d(i.target.value), placeholder: "0.00", min: "0", style: { background: e.surface, color: e.text, borderColor: e.border } })))), ue(/* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("h3", { style: { color: e.text, fontSize: "15px", fontWeight: 800, margin: "12px 0 10px" } }, "Debts"), x.map((i, v) => /* @__PURE__ */ React.createElement("div", { key: v, style: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.5rem 0", borderBottom: `1px solid ${e.border}` } }, /* @__PURE__ */ React.createElement("span", { style: { color: e.text, fontSize: "0.875rem" } }, i.description), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: "0.75rem", alignItems: "center" } }, /* @__PURE__ */ React.createElement("span", { style: { color: "#ef4444", fontWeight: 600 } }, "\u2212", ae(i.amount)), /* @__PURE__ */ React.createElement("button", { onClick: () => o((E) => E.filter((I, g) => g !== v)), "aria-label": "Remove " + i.description, style: s.ghostIcon }, /* @__PURE__ */ React.createElement(UI.Trash, { size: 18 }))))), r ? /* @__PURE__ */ React.createElement("div", { style: { marginTop: "1rem" } }, /* @__PURE__ */ React.createElement("div", { style: { marginBottom: "0.75rem" } }, /* @__PURE__ */ React.createElement("label", { style: { color: e.text } }, "Description"), /* @__PURE__ */ React.createElement("input", { value: C.description, onChange: (i) => S((v) => ({ ...v, description: i.target.value })), placeholder: "e.g. Mortgage, Loan, Credit card", style: { background: e.surface, color: e.text, borderColor: e.border } })), /* @__PURE__ */ React.createElement("div", { style: { marginBottom: "0.75rem" } }, /* @__PURE__ */ React.createElement("label", { style: { color: e.text } }, "Amount (", ye, ")"), /* @__PURE__ */ React.createElement("input", { type: "number", value: C.amount, onChange: (i) => S((v) => ({ ...v, amount: i.target.value })), placeholder: "0.00", min: "0", style: { background: e.surface, color: e.text, borderColor: e.border } })), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: "0.5rem" } }, /* @__PURE__ */ React.createElement("button", { onClick: () => {
    !C.description || !C.amount || (o((i) => [...i, C]), S({ description: "", amount: "" }), b(!1));
  }, style: { flex: 1, background: e.primary, color: "white", border: "none", padding: "0.6rem", borderRadius: "0.5rem", cursor: "pointer", fontWeight: 600 } }, "Add"), /* @__PURE__ */ React.createElement("button", { onClick: () => b(!1), style: { flex: 1, background: e.border, color: e.text, border: "none", padding: "0.6rem", borderRadius: "0.5rem", cursor: "pointer", fontWeight: 600 } }, "Cancel"))) : /* @__PURE__ */ React.createElement("button", { onClick: () => b(!0), style: { ...s.dashed, margin: "10px 0 14px" } }, /* @__PURE__ */ React.createElement(UI.Plus, { size: 18 }), " Add debt"))), ue(/* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("h3", { style: { color: e.text, fontSize: "15px", fontWeight: 800, margin: "12px 0 6px" } }, "Wasiyyah (bequest)"), /* @__PURE__ */ React.createElement("p", { style: { color: e.textSec, fontSize: "0.75rem", marginBottom: "0.75rem" } }, "Maximum \u2153 of net estate after debts and funeral. Max: ", ae(be)), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("label", { htmlFor: "ml-wasiyyah", style: { color: e.text } }, "Amount (", ye, ")"), /* @__PURE__ */ React.createElement("input", { id: "ml-wasiyyah", type: "number", inputMode: "decimal", value: O, onChange: (i) => se(i.target.value), placeholder: "0.00", min: "0", max: be, style: { background: e.surface, color: e.text, borderColor: e.border } })), parseFloat(O) > be && /* @__PURE__ */ React.createElement("p", { style: { color: "#f59e0b", fontSize: "0.75rem", marginTop: "0.5rem" } }, "\u26A0\uFE0F Exceeds \u2153 limit. Will be capped at ", ae(be), "."))), /* @__PURE__ */ React.createElement("div", { style: { background: e.bg, borderRadius: "18px", padding: "14px 16px" } }, /* @__PURE__ */ React.createElement("h3", { style: { color: e.text, fontSize: "15px", fontWeight: 800, marginBottom: "8px" } }, "Summary"), [
    { label: "Estate before debts", value: le, color: e.text },
    { label: "Funeral costs", value: -te, color: e.textSec },
    { label: "Debts", value: -de, color: e.textSec },
    { label: "Net estate", value: Te, color: e.text, bold: !0 },
    { label: "Wasiyyah", value: -ce, color: e.textSec },
    { label: "Shared under Faraid", value: c, color: e.primaryText, bold: !0 }
  ].map((i, v) => /* @__PURE__ */ React.createElement("div", { key: v, style: { display: "flex", justifyContent: "space-between", padding: "0.4rem 0", borderBottom: v < 5 ? `1px solid ${e.border}` : "none" } }, /* @__PURE__ */ React.createElement("span", { style: { color: e.textSec, fontSize: "0.875rem", fontWeight: i.bold ? 700 : 400 } }, i.label), /* @__PURE__ */ React.createElement("span", { style: { color: i.color, fontWeight: i.bold ? 800 : 600, fontSize: i.bold ? "1rem" : "0.875rem", whiteSpace: "nowrap" } }, i.value < 0 ? "\u2212 " : "", ae(Math.abs(i.value))))))), ie = () => {
    const i = MADHABS.find((g) => g.value === l.madhab), v = calculateFaraid(U, 1, l.madhab), E = (g) => /* @__PURE__ */ React.createElement("h3", { style: { color: e.textSec, fontSize: "13px", fontWeight: 700, margin: "10px 0 6px" } }, g), I = (g) => /* @__PURE__ */ React.createElement("p", { style: { color: e.textSec, fontSize: "12.5px", lineHeight: 1.5, margin: "0 0 8px" } }, g);
    return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h2", { style: { ...s.h1, fontSize: "22px" } }, "Who survives?"), /* @__PURE__ */ React.createElement("p", { style: { ...s.sub, marginBottom: "12px" } }, "Add every relative who would be alive, including any you think are excluded. The rules of exclusion (hajb) are applied for you."), /* @__PURE__ */ React.createElement("div", { role: "radiogroup", "aria-label": "Madhab", style: { display: "flex", gap: "4px", padding: "4px", borderRadius: "14px", background: e.border, marginBottom: "14px" } }, MADHABS.map((g) => {
      const N = l.madhab === g.value;
      return /* @__PURE__ */ React.createElement(
        "button",
        {
          key: g.value,
          role: "radio",
          "aria-checked": N,
          onClick: () => A && A((K) => ({ ...K, madhab: g.value })),
          style: { flex: 1, minHeight: "40px", borderRadius: "11px", border: "none", fontSize: "13px", fontWeight: 700, cursor: "pointer", background: N ? e.surface : "transparent", color: N ? e.primaryText : e.textSec, boxShadow: N ? "0 1px 3px rgba(22,33,31,0.12)" : "none" }
        },
        g.name
      );
    })), ue(/* @__PURE__ */ React.createElement(React.Fragment, null, E("Spouse"), q("Has surviving spouse", "spouseExists"), U.spouseExists && /* @__PURE__ */ React.createElement("div", { role: "radiogroup", "aria-label": "Spouse", style: { padding: "4px 0 10px", display: "flex", gap: "8px" } }, ["wife", "husband"].map((g) => /* @__PURE__ */ React.createElement("button", { key: g, role: "radio", "aria-checked": U.spouseType === g, onClick: () => W((N) => ({ ...N, spouseType: g })), style: { flex: 1, minHeight: "44px", borderRadius: "12px", border: `1.5px solid ${U.spouseType === g ? e.primary : e.borderStrong}`, background: U.spouseType === g ? e.soft : "transparent", color: U.spouseType === g ? e.primaryText : e.textSec, cursor: "pointer", fontWeight: 700, fontSize: "14px" } }, g === "wife" ? "Wife or wives" : "Husband"))), U.spouseExists && U.spouseType === "wife" && m("Number of wives", "wives", 1, 4, "Wives share the 1/4 or 1/8 equally"))), ue(/* @__PURE__ */ React.createElement(React.Fragment, null, E("Children"), m("Sons", "sons"), m("Daughters", "daughters"))), ue(/* @__PURE__ */ React.createElement(React.Fragment, null, E("Grandchildren through a son"), I("Children of a son who died before the deceased. Children of a daughter are not Faraid heirs."), m("Son's sons", "sonsSons"), m("Son's daughters", "sonsDaughters"))), ue(/* @__PURE__ */ React.createElement(React.Fragment, null, E("Parents"), q("Father is alive", "fatherAlive"), q("Mother is alive", "motherAlive"))), ue(/* @__PURE__ */ React.createElement(React.Fragment, null, E("Grandparents"), q("Paternal grandfather (father's father)", "grandfatherAlive"), q("Maternal grandmother (mother's mother)", "grandmotherAlive"), q("Paternal grandmother (father's mother)", "paternalGrandmotherAlive"))), ue(/* @__PURE__ */ React.createElement(React.Fragment, null, E("Brothers and sisters"), m("Full brothers", "fullBrothers", 0, 99, "Same father and mother"), m("Full sisters", "fullSisters"), m("Paternal half-brothers", "paternalBrothers", 0, 99, "Same father, different mother"), m("Paternal half-sisters", "paternalSisters"), m("Maternal half-brothers", "maternalBrothers", 0, 99, "Same mother, different father"), m("Maternal half-sisters", "maternalSisters"))), v && v.excluded.length > 0 && /* @__PURE__ */ React.createElement("div", { "aria-live": "polite", style: { background: e.warnBg, borderRadius: "16px", padding: "12px 14px", marginBottom: "12px" } }, /* @__PURE__ */ React.createElement("p", { style: { color: e.warnText, fontWeight: 800, fontSize: "13.5px", margin: "0 0 4px" } }, "Excluded under ", i?.name, " rules"), v.excluded.map((g, N) => /* @__PURE__ */ React.createElement("p", { key: N, style: { color: e.warnText, fontSize: "13px", lineHeight: 1.5, margin: "2px 0" } }, g.label, ": excluded by ", g.by))), I("Not covered: nephews, uncles, cousins and other more distant relatives. If none of the heirs above survive, or only a spouse survives, consult a scholar."));
  }, B = () => {
    if (!p) return /* @__PURE__ */ React.createElement("div", { style: { textAlign: "center", padding: "3rem 1rem" } }, /* @__PURE__ */ React.createElement("p", { style: { color: e.textSec, fontSize: "15px" } }, "Add at least one asset, then the heirs, to see the shares."));
    const i = Object.values(p.shares).reduce((I, g) => I + (g.amount || 0), 0), v = Object.values(p.shares).some((I) => I.count > 1), E = (I) => `${ye}${Number(I || 0).toLocaleString("en-GB", { minimumFractionDigits: Math.round(I) === Number((I || 0).toFixed(2)) ? 0 : 2, maximumFractionDigits: 2 })}`;
    return /* @__PURE__ */ React.createElement("div", null, (() => {
      const I = Object.entries(p.shares).filter(([, R]) => (R.amount || 0) > 0), g = 2 * Math.PI * 54;
      let N = 0;
      const K = I.map(([R, oe], ge) => {
        const n = c > 0 ? (oe.amount || 0) / c : 0, h = g * n, _ = { k: R, col: xe[ge % xe.length], dash: `${Math.max(0, h - (I.length > 1 ? 2 : 0))} ${g}`, off: -N };
        return N += h, _;
      }), X = I.map(([, R]) => `${R.label} ${R.fractionText}`).join(", ");
      return /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: "16px", padding: "16px", borderRadius: "22px", background: e.surface, border: `1px solid ${e.border}`, marginBottom: "12px" } }, /* @__PURE__ */ React.createElement("svg", { className: "ml-donut", width: "132", height: "132", viewBox: "0 0 140 140", role: "img", "aria-label": "Shares: " + X, style: { flexShrink: 0 } }, /* @__PURE__ */ React.createElement("circle", { cx: "70", cy: "70", r: "54", fill: "none", stroke: e.border, strokeWidth: "18" }), K.map((R) => /* @__PURE__ */ React.createElement("circle", { key: R.k, cx: "70", cy: "70", r: "54", fill: "none", stroke: R.col, strokeWidth: "18", strokeDasharray: R.dash, strokeDashoffset: R.off, transform: "rotate(-90 70 70)" }))), /* @__PURE__ */ React.createElement("div", { style: { minWidth: 0 } }, /* @__PURE__ */ React.createElement("p", { style: { margin: 0, fontSize: "13px", fontWeight: 700, color: e.textSec } }, "To share under Faraid"), /* @__PURE__ */ React.createElement("p", { style: { margin: "4px 0 0", fontSize: "26px", fontWeight: 800, letterSpacing: "-0.02em", color: e.text, wordBreak: "break-word" } }, E(c)), /* @__PURE__ */ React.createElement("p", { style: { margin: "6px 0 0", fontSize: "12.5px", lineHeight: 1.45, color: e.textSec } }, MADHABS.find((R) => R.value === l.madhab)?.name, " school. ", de + te + ce > 0 ? `After ${E(de + te + ce)} of debts, funeral costs and wasiyyah.` : "Nothing deducted for debts, funeral costs or wasiyyah.")));
    })(), /* @__PURE__ */ React.createElement("div", { style: { background: e.surface, border: `1px solid ${e.border}`, borderRadius: "20px", overflow: "hidden", marginBottom: "12px" } }, /* @__PURE__ */ React.createElement("h3", { style: { margin: 0, padding: "12px 16px 8px", fontSize: "13px", fontWeight: 700, color: e.textSec } }, "Heirs"), /* @__PURE__ */ React.createElement("ul", { style: { listStyle: "none", margin: 0, padding: 0 } }, Object.entries(p.shares).map(([I, g], N) => {
      const K = g.amount || 0, X = c > 0 ? (K / c * 100).toFixed(1).replace(/\.0$/, "") : 0, R = g.basis || (g.isAsabah ? "\u02BFAsaba" : "Fard");
      return /* @__PURE__ */ React.createElement("li", { key: I, style: { display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px", borderTop: `1px solid ${e.border}` } }, /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true", style: { width: "8px", alignSelf: "stretch", minHeight: "34px", borderRadius: "4px", background: xe[N % xe.length], flexShrink: 0 } }), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minWidth: 0 } }, /* @__PURE__ */ React.createElement("p", { style: { margin: 0, fontWeight: 700, fontSize: "15px", color: e.text } }, g.label), /* @__PURE__ */ React.createElement("p", { style: { margin: "2px 0 0", fontSize: "12px", color: e.textSec } }, R)), /* @__PURE__ */ React.createElement("div", { style: { textAlign: "right" } }, /* @__PURE__ */ React.createElement("p", { style: { margin: 0, fontWeight: 800, fontSize: "15px", color: e.text, whiteSpace: "nowrap" } }, E(K)), /* @__PURE__ */ React.createElement("p", { style: { margin: "2px 0 0", fontSize: "12px", fontWeight: 700, color: e.primaryText, whiteSpace: "nowrap" } }, g.fractionText, " (", X, "%)", g.count > 1 ? `, ${E(K / g.count)} each` : "")));
    })), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", padding: "12px 16px", borderTop: `1px solid ${e.border}`, background: e.surfaceAlt } }, /* @__PURE__ */ React.createElement("span", { style: { fontWeight: 700, fontSize: "14px", color: e.text } }, "Total"), /* @__PURE__ */ React.createElement("span", { style: { fontWeight: 800, fontSize: "15px", color: e.text } }, E(i)))), p.unclaimed > 1 && /* @__PURE__ */ React.createElement("div", { style: { background: e.warnBg, borderRadius: "16px", padding: "12px 14px", marginBottom: "10px" } }, /* @__PURE__ */ React.createElement("p", { style: { color: e.warnText, fontWeight: 800, margin: "0 0 2px", fontSize: "14px" } }, "Not yet shared: ", ae(p.unclaimed)), /* @__PURE__ */ React.createElement("p", { style: { color: e.warnText, fontSize: "13px", margin: 0 } }, "Ask a qualified scholar how this remainder should be returned (radd).")), p.awlApplied && /* @__PURE__ */ React.createElement("div", { style: { background: e.infoBg, borderRadius: "16px", padding: "12px 14px", marginBottom: "10px" } }, /* @__PURE__ */ React.createElement("p", { style: { color: e.infoText, fontWeight: 800, margin: "0 0 2px", fontSize: "14px" } }, "\u02BFAwl: shares reduced proportionally"), /* @__PURE__ */ React.createElement("p", { style: { color: e.infoText, fontSize: "13px", margin: 0, lineHeight: 1.55 } }, "The fixed shares summed to more than the estate. All shares have been reduced proportionally (awl) so the total equals 100%. This ruling is agreed upon by all four madhabs.")), p.muqasamaApplied && /* @__PURE__ */ React.createElement("div", { style: { background: e.infoBg, borderRadius: "16px", padding: "12px 14px", marginBottom: "10px" } }, /* @__PURE__ */ React.createElement("p", { style: { color: e.infoText, fontWeight: 800, margin: "0 0 2px", fontSize: "14px" } }, "Grandfather with brothers and sisters"), /* @__PURE__ */ React.createElement("p", { style: { color: e.infoText, fontSize: "13px", margin: 0, lineHeight: 1.55 } }, "Under the Maliki, Shafi\u02BFi and Hanbali schools the paternal grandfather shares with full and paternal siblings as if he were a brother (muqasama), but never takes less than the best of: 1/3 of the estate (when there are no fixed-share heirs) or, when there are, 1/3 of the remainder or 1/6 of the whole. The Hanafi school would give him everything and exclude the siblings.")), p.umariyyatanApplied && /* @__PURE__ */ React.createElement("div", { style: { background: e.infoBg, borderRadius: "16px", padding: "12px 14px", marginBottom: "10px" } }, /* @__PURE__ */ React.createElement("p", { style: { color: e.infoText, fontWeight: 800, margin: "0 0 2px", fontSize: "14px" } }, "al-\u02BFUmariyyatan: the mother takes 1/3 of the remainder"), /* @__PURE__ */ React.createElement("p", { style: { color: e.infoText, fontSize: "13px", margin: 0, lineHeight: 1.55 } }, "With only a spouse and both parents, the mother receives one-third of what remains after the spouse's share, so the father keeps double her share. This ruling of \u02BFUmar is followed by all four Sunni schools (Ibn \u02BFAbbas alone gave her 1/3 of the whole).")), p.notes && p.notes.map((I, g) => /* @__PURE__ */ React.createElement("div", { key: "n" + g, style: { ...s.note("info"), marginBottom: "10px" } }, /* @__PURE__ */ React.createElement(UI.Info, { size: 18 }), /* @__PURE__ */ React.createElement("span", null, I))), p.excluded && p.excluded.length > 0 && /* @__PURE__ */ React.createElement("div", { style: { background: e.warnBg, borderRadius: "16px", padding: "12px 14px", marginBottom: "10px" } }, /* @__PURE__ */ React.createElement("p", { style: { color: e.warnText, fontWeight: 800, margin: "0 0 4px", fontSize: "14px" } }, "Excluded relatives"), p.excluded.map((I, g) => /* @__PURE__ */ React.createElement("p", { key: g, style: { color: e.warnText, fontSize: "13px", lineHeight: 1.5, margin: "2px 0" } }, I.label, ": excluded by ", I.by))), /* @__PURE__ */ React.createElement("p", { style: { color: e.textSec, fontSize: "12.5px", lineHeight: 1.55, margin: "4px 2px 0" } }, "This is an estimate based on classical Sunni fiqh. Non-Muslim heirs, adopted children or a disputed estate can change the result, so check your situation with a qualified scholar and a solicitor."), /* @__PURE__ */ React.createElement("button", { onClick: () => {
      const I = t ? t.name : "Estate", g = (/* @__PURE__ */ new Date()).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }), N = MADHABS.find((F) => F.value === l.madhab) ? MADHABS.find((F) => F.value === l.madhab).name : "", K = Object.entries(p.shares).map(function(F) {
        const y = F[1], Y = y.amount || 0, he = c > 0 ? (Y / c * 100).toFixed(1) : "0", J = y.count > 1 ? ae(Y / y.count) : "-";
        return "<tr><td>" + y.label + "</td><td>" + (y.basis || (y.isAsabah ? "Asabah" : "Fard")) + "</td><td>" + (y.fractionText || "") + " (" + he + "%)</td><td>" + ae(Y) + "</td><td>" + J + "</td></tr>";
      }).join(""), X = ae(Object.values(p.shares).reduce(function(F, y) {
        return F + (y.amount || 0);
      }, 0)), R = window.open("", "_blank");
      if (!R) {
        alert("Please allow popups for this site to print reports.");
        return;
      }
      const oe = document.querySelector("svg.ml-donut"), ge = Object.values(p.shares).filter((F) => (F.amount || 0) > 0).map((F, y) => '<span style="display:inline-flex;align-items:center;gap:6px;margin:0 14px 6px 0;font-size:.85rem"><span style="width:10px;height:10px;border-radius:2px;background:' + xe[y % xe.length] + '"></span>' + F.label + " " + F.fractionText + "</span>").join(""), n = oe ? '<div style="display:flex;align-items:center;gap:24px;margin:1rem 0">' + oe.outerHTML.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"') + "<div>" + ge + "</div></div>" : "", _ = [
        "<!DOCTYPE html><html><head><title>Faraid Report</title>",
        '<meta charset="UTF-8"><style>body{font-family:Georgia,serif;max-width:800px;margin:0 auto;padding:2rem}h1,h2{color:#17594F}table{width:100%;border-collapse:collapse;margin-bottom:1.5rem}th{background:#17594F;color:#fff;padding:.5rem .75rem;text-align:left}td{padding:.5rem .75rem;border-bottom:1px solid #e5e5ea}.tot td{font-weight:700;background:#f0fdf4}.disc{background:#f0fdf4;padding:1rem;border-radius:.5rem;font-size:.85rem;margin-top:1rem}.foot{text-align:center;font-size:.75rem;color:#86868b;margin-top:2rem}@media print{button{display:none}}</style></head><body>',
        "<h1>Faraid Report \u2014 " + I + "</h1><p>" + N + " madhab &bull; " + g + "</p>",
        "<h2>Estate Breakdown</h2><table><tr><td>Gross Estate</td><td>" + ae(le) + "</td></tr><tr><td>- Funeral</td><td>" + ae(te) + "</td></tr><tr><td>- Debts</td><td>" + ae(de) + "</td></tr><tr><td>- Wasiyyah</td><td>" + ae(ce) + "</td></tr><tr><td><strong>For Distribution</strong></td><td><strong>" + ae(c) + "</strong></td></tr></table>",
        "<h2>Distribution</h2>" + n + "",
        "<h2>Heir Distribution</h2><table><thead><tr><th>Heir</th><th>Basis</th><th>Share</th><th>Amount</th><th>Per Person</th></tr></thead><tbody>" + K + '</tbody><tr class="tot"><td colspan="3">Total</td><td>' + X + "</td><td></td></tr></table>",
        (p.notes || []).length ? "<h2>Notes</h2>" + p.notes.map(function(F) {
          return '<p style="font-size:.85rem">' + F + "</p>";
        }).join("") : "",
        (p.excluded || []).length ? "<h2>Excluded relatives</h2><ul>" + p.excluded.map(function(F) {
          return '<li style="font-size:.85rem">' + F.label + " \u2014 excluded by " + F.by + "</li>";
        }).join("") + "</ul>" : "",
        '<div class="disc">Faraid estimate (' + N + " school). Consult a qualified Mufti and solicitor.</div>",
        '<div class="foot">My Legacy Islamic Estate Planner &bull; ' + g + "</div></body></html>"
      ].join("");
      R.document.write(_), R.document.close(), setTimeout(function() {
        R.print();
      }, 600);
    }, style: { ...s.btn2, width: "100%", marginTop: "16px" } }, /* @__PURE__ */ React.createElement(UI.Print, { size: 18 }), " Print or save a PDF report"));
  }, V = () => {
    const i = parseFloat(Be) || re.nrb, v = parseFloat(ke) || re.rnrb, E = le;
    if (E <= 0) return null;
    const I = Math.max(0, le - de - te), g = p && (p.shares.wives || p.shares.husband) ? (p.shares.wives || p.shares.husband).fraction : 0, N = U.spouseExists ? c * g : 0, K = me.charity ? ce : 0, X = me.residence, R = Math.max(0, (I - 2e6) / 2), oe = X ? Math.max(0, v - R) : 0, ge = i + oe, n = Math.max(0, I - N - K), h = Math.max(0, n - ge), _ = Math.max(0, I - N - ge), F = K > 0 && K >= 0.1 * _, y = F ? re.charityRate : re.rate, Y = h * y, he = h > 0, J = (P) => new Intl.NumberFormat("en-GB", { style: "currency", currency: l.currency || "GBP", maximumFractionDigits: 0 }).format(P), Ee = (P) => P >= 1e3 ? `${J(P / 1e3).replace(".00", "")}` : J(P), Re = (P) => Se((fe) => ({ ...fe, [P]: !fe[P] })), Le = [
      { key: "married", label: "Married or in a civil partnership", tip: "Assets transferred to a surviving spouse/civil partner are IHT-free. Their unused nil-rate band transfers to you, potentially doubling it to \xA3650,000+." },
      { key: "residence", label: "Leaving main home to children or grandchildren", tip: "The Residential Nil-Rate Band (RNRB) adds up to \xA3175,000 to your threshold. Only applies when the main residence passes to direct descendants." },
      { key: "business", label: "Own a business or agricultural land", tip: "Business Property Relief (BPR) and Agricultural Property Relief (APR) can reduce the taxable value of qualifying assets by 50\u2013100%." },
      { key: "charity", label: "Leaving 10%+ of net estate to charity", tip: "Charitable gifts are IHT-free. If 10% or more of your net estate goes to charity, the IHT rate on the remainder drops from 40% to 36%. Wasiyyah to a registered charity or charitable waqf may qualify." },
      { key: "pension", label: "Hold significant pension savings (SIPP/workplace)", tip: "Currently most pension pots sit outside your estate for IHT. Important: from April 2027 most unused pension funds will be brought into the IHT estate. This is a significant change \u2014 review with a pension adviser." },
      { key: "gifts", label: "Made significant gifts in the last 7 years", tip: "Gifts made within 7 years of death may be added back into your estate (Potentially Exempt Transfers). Gifts made 7+ years before death fall fully outside the estate. Annual exemption: \xA33,000/year is always IHT-free." }
    ], Pe = [
      { icon: "\u2696\uFE0F", title: "Faraid vs Spouse Exemption", body: "Distributing your estate immediately per Faraid may mean your spouse does not inherit everything \u2014 so you may not benefit from the full spouse exemption or NRB transfer. Some scholars and estate planners use a life interest trust to balance both. Discuss with a solicitor and a Mufti together." },
      { icon: "\u{1F54C}", title: "Wasiyyah as Charitable Relief", body: "Your Wasiyyah (up to 1/3 of estate) can be directed to a registered charity or charitable waqf. This qualifies for the IHT charity exemption \u2014 and if it reaches 10%+ of the net estate, the rate on the remainder drops to 36%." },
      { icon: "\u{1F381}", title: "Hiba (Lifetime Gifting)", body: "Giving wealth during your lifetime (Hiba) is permitted in Islam and can reduce your taxable estate. The 7-year rule means gifts made well in advance of death may fall outside IHT. Seek Islamic guidance on ensuring Hiba does not inadvertently prejudice Faraid heirs." },
      { icon: "\u20BF", title: "Crypto & Digital Assets", body: "HMRC treats Bitcoin and other digital assets as property for IHT purposes. Ensure your executor knows how to access your wallets. Undisclosed crypto may still be taxable. Proper documentation is essential." }
    ];
    return /* @__PURE__ */ React.createElement("div", { style: { marginTop: "1.5rem" } }, /* @__PURE__ */ React.createElement("h3", { style: { margin: "0 0 8px", fontSize: "17px", fontWeight: 800, color: e.text } }, "UK Inheritance Tax"), /* @__PURE__ */ React.createElement("div", { style: { background: "#2B2118", color: "#FAF7F0", borderRadius: "22px", padding: "18px" } }, /* @__PURE__ */ React.createElement("p", { style: { margin: 0, fontSize: "13px", fontWeight: 700, color: "#E9C98F" } }, "Estimated tax"), /* @__PURE__ */ React.createElement("p", { style: { margin: "4px 0 0", fontSize: "30px", fontWeight: 800, letterSpacing: "-0.02em" } }, J(Y)), (() => {
      const P = Math.max(1, I), fe = Math.min(P, N + K), Me = Math.min(P - fe, ge), _e = Math.max(0, P - fe - Me);
      return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { "aria-hidden": "true", style: { marginTop: "14px", height: "10px", borderRadius: "5px", overflow: "hidden", display: "flex", background: "#4A3A2B" } }, /* @__PURE__ */ React.createElement("span", { style: { width: fe / P * 100 + "%", background: "#7FAE9F" } }), /* @__PURE__ */ React.createElement("span", { style: { width: Me / P * 100 + "%", background: "#E9C98F" } }), /* @__PURE__ */ React.createElement("span", { style: { width: _e / P * 100 + "%", background: "#E0785A" } })), /* @__PURE__ */ React.createElement("p", { style: { margin: "10px 0 0", fontSize: "12.5px", color: "#E6DCCD", lineHeight: 1.5 } }, "Exempt ", J(fe), ", tax-free band ", J(Me), ", taxed ", J(_e), Y > 0 ? ` at ${F ? "36" : "40"}%` : "", "."));
    })(), /* @__PURE__ */ React.createElement("button", { onClick: () => Ie((P) => !P), "aria-expanded": Ae, style: { marginTop: "14px", width: "100%", minHeight: "44px", borderRadius: "12px", border: "1px solid rgba(250,247,240,0.3)", background: "transparent", color: "#FAF7F0", fontWeight: 700, fontSize: "14px", cursor: "pointer" } }, Ae ? "Hide the details" : "How this is worked out, and reliefs")), Ae && /* @__PURE__ */ React.createElement("div", { style: { background: e.surface, border: `1px solid ${e.border}`, borderRadius: "20px", padding: "18px 16px", marginTop: "10px", display: "flex", flexDirection: "column", gap: "1.5rem" } }, /* @__PURE__ */ React.createElement("div", { style: { background: "#fef3c7", border: "1px solid #fcd34d", borderRadius: "0.75rem", padding: "0.875rem 1rem", fontSize: "0.78rem", color: "#78350f", lineHeight: 1.6 } }, /* @__PURE__ */ React.createElement("strong", null, "An estimate, not tax advice."), " These figures are illustrative estimates based on standard thresholds. Your actual IHT liability depends on many factors including lifetime gifts, trusts, reliefs, and exemptions specific to your circumstances. Always consult a qualified tax adviser and solicitor."), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h3", { style: { color: e.text, fontSize: "0.9rem", fontWeight: 700, marginBottom: "0.875rem" } }, "Illustrative IHT Exposure"), /* @__PURE__ */ React.createElement("div", { style: { background: e.bg, borderRadius: "0.875rem", overflow: "hidden" } }, [
      { label: "Gross estate", value: J(E), bold: !1, color: e.text },
      de + te > 0 && { label: "Debts and funeral costs", value: `\u2212 ${J(de + te)}`, bold: !1, color: e.textSec },
      N > 0 && { label: "Spouse's Faraid share (spouse exemption)", value: `\u2212 ${J(N)}`, bold: !1, color: e.textSec },
      K > 0 && { label: "Wasiyyah to charity (charity exemption)", value: `\u2212 ${J(K)}`, bold: !1, color: e.textSec },
      { label: "Standard nil-rate band (NRB)", value: `\u2212 ${J(i)}`, bold: !1, color: e.textSec },
      X && { label: R > 0 ? "Residence NRB (tapered \u2014 estate over \xA32m)" : "Residence NRB (RNRB)", value: `\u2212 ${J(oe)}`, bold: !1, color: e.textSec },
      { label: "Potential taxable estate", value: J(h), bold: !0, color: h > 0 ? "#b45309" : e.primary },
      { label: `Estimated IHT at ${F ? "36" : "40"}%`, value: J(Y), bold: !0, color: Y > 0 ? "#dc2626" : e.primary }
    ].filter(Boolean).map((P, fe) => /* @__PURE__ */ React.createElement("div", { key: fe, style: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.6rem 1rem", borderBottom: `1px solid ${e.border}` } }, /* @__PURE__ */ React.createElement("span", { style: { color: e.textSec, fontSize: "0.82rem" } }, P.label), /* @__PURE__ */ React.createElement("span", { style: { color: P.color, fontWeight: P.bold ? 800 : 500, fontSize: P.bold ? "0.92rem" : "0.82rem" } }, P.value))))), /* @__PURE__ */ React.createElement("p", { style: { color: e.textSec, fontSize: "0.72rem", lineHeight: 1.6, margin: "-0.75rem 0 0" } }, "Debts and funeral costs are deducted first. The spouse's Faraid share and any wasiyyah to a UK-registered charity are exempt. The 36% rate applies only if charitable gifts are at least 10% of the estate after exemptions and nil-rate bands. The residence band is capped at the value of the home and cannot be used if the home passes to anyone other than direct descendants. Any IHT is a debt of the estate, paid before the Faraid shares are distributed. NRB \xA3325,000 and RNRB \xA3175,000 are frozen until April 2031."), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h3", { style: { color: e.text, fontSize: "0.9rem", fontWeight: 700, marginBottom: "0.25rem" } }, "Override Thresholds"), /* @__PURE__ */ React.createElement("p", { style: { color: e.textSec, fontSize: "0.75rem", marginBottom: "0.75rem", lineHeight: 1.5 } }, "Thresholds may change in Budgets. Override below to reflect current HMRC figures or your personal allowances. Leave blank to use defaults (NRB \xA3325,000 \xB7 RNRB \xA3175,000, frozen until April 2031 \u2014 checked December 2026)."), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: "0.75rem" } }, /* @__PURE__ */ React.createElement("div", { style: { flex: 1 } }, /* @__PURE__ */ React.createElement("label", { style: { color: e.text, fontSize: "0.8rem", fontWeight: 700, display: "block", marginBottom: "0.35rem" } }, "Nil-Rate Band (\xA3)"), /* @__PURE__ */ React.createElement("input", { type: "number", value: Be, onChange: (P) => Fe(P.target.value), placeholder: "325000", style: { background: e.surface, color: e.text, borderColor: e.border } })), /* @__PURE__ */ React.createElement("div", { style: { flex: 1 } }, /* @__PURE__ */ React.createElement("label", { style: { color: e.text, fontSize: "0.8rem", fontWeight: 700, display: "block", marginBottom: "0.35rem" } }, "Residential NRB (\xA3)"), /* @__PURE__ */ React.createElement("input", { type: "number", value: ke, onChange: (P) => we(P.target.value), placeholder: "175000", style: { background: e.surface, color: e.text, borderColor: e.border } })))), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h3", { style: { color: e.text, fontSize: "0.9rem", fontWeight: 700, marginBottom: "0.25rem" } }, "Reliefs & Exemptions Checklist"), /* @__PURE__ */ React.createElement("p", { style: { color: e.textSec, fontSize: "0.75rem", marginBottom: "0.875rem", lineHeight: 1.5 } }, "Tick anything that may apply to you. This updates the estimate above and flags topics to raise with your solicitor \u2014 it is not a determination of eligibility."), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: "0.5rem" } }, Le.map(({ key: P, label: fe, tip: Me }) => /* @__PURE__ */ React.createElement("div", { key: P, style: { background: e.bg, borderRadius: "0.75rem", overflow: "hidden" } }, /* @__PURE__ */ React.createElement("div", { role: "checkbox", "aria-checked": !!me[P], tabIndex: 0, onKeyDown: (_e) => (_e.key === " " || _e.key === "Enter") && (_e.preventDefault(), Re(P)), onClick: () => Re(P), style: { display: "flex", alignItems: "flex-start", gap: "0.75rem", padding: "0.85rem 0.75rem", cursor: "pointer" } }, /* @__PURE__ */ React.createElement("div", { style: { width: "1.25rem", height: "1.25rem", borderRadius: "0.35rem", border: `2px solid ${me[P] ? e.primary : e.borderStrong}`, background: me[P] ? e.primary : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: "0.1rem", transition: "all 0.15s" } }, me[P] && /* @__PURE__ */ React.createElement("span", { style: { color: "#fff", fontSize: "0.65rem", fontWeight: 900 } }, "\u2713")), /* @__PURE__ */ React.createElement("span", { style: { color: e.text, fontSize: "0.83rem", fontWeight: 600, lineHeight: 1.4, flex: 1 } }, fe)), /* @__PURE__ */ React.createElement("div", { style: { padding: "0 0.75rem 0.75rem 2.6rem" } }, /* @__PURE__ */ React.createElement("p", { style: { color: e.textSec, fontSize: "0.75rem", lineHeight: 1.6, margin: 0 } }, Me)))))), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h3", { style: { color: e.text, fontSize: "0.9rem", fontWeight: 700, marginBottom: "0.25rem" } }, "Islamic estate planning and IHT"), /* @__PURE__ */ React.createElement("p", { style: { color: e.textSec, fontSize: "0.75rem", marginBottom: "0.875rem", lineHeight: 1.5 } }, "These considerations are unique to Muslim estate planning and represent important intersections between fiqh and UK tax law."), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: "0.625rem" } }, Pe.map(({ icon: P, title: fe, body: Me }) => /* @__PURE__ */ React.createElement("div", { key: fe, style: { background: e.bg, borderRadius: "16px", padding: "12px 14px" } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", { style: { color: e.text, fontWeight: 700, fontSize: "0.83rem", marginBottom: "0.3rem" } }, fe), /* @__PURE__ */ React.createElement("p", { style: { color: e.textSec, fontSize: "0.77rem", lineHeight: 1.65 } }, Me)))))), /* @__PURE__ */ React.createElement("div", { style: { background: "#123F38", borderRadius: "16px", padding: "16px" } }, /* @__PURE__ */ React.createElement("p", { style: { color: "#f8fafc", fontWeight: 800, fontSize: "0.875rem", marginBottom: "0.5rem" } }, "Get professional advice"), /* @__PURE__ */ React.createElement("p", { style: { color: "rgba(248,250,252,0.65)", fontSize: "0.77rem", lineHeight: 1.65, marginBottom: "0.875rem" } }, "My Legacy helps you understand the landscape \u2014 your situation will have details only a qualified professional can address. Consider consulting:"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: "0.3rem", marginBottom: "0.875rem" } }, ["A solicitor specialising in Wills and estate planning", "A tax adviser or chartered accountant familiar with IHT", "An Islamic scholar or Mufti for the fiqh dimension"].map((P) => /* @__PURE__ */ React.createElement("div", { key: P, style: { display: "flex", gap: "0.5rem", alignItems: "flex-start" } }, /* @__PURE__ */ React.createElement("span", { style: { color: "#86CDBB", marginTop: "0.1rem" } }, /* @__PURE__ */ React.createElement(UI.Check, { size: 14, sw: 2.4 })), /* @__PURE__ */ React.createElement("span", { style: { color: "rgba(248,250,252,0.75)", fontSize: "0.77rem" } }, P)))), /* @__PURE__ */ React.createElement("p", { style: { color: "rgba(248,250,252,0.35)", fontSize: "0.68rem", lineHeight: 1.5 } }, "IHT thresholds and rules change. Verify current HMRC figures at gov.uk/inheritance-tax before making decisions."))));
  }, G = ["Assets", "Debts", "Heirs", "Results"];
  return /* @__PURE__ */ React.createElement("div", { style: { minHeight: "100vh", background: e.bg, paddingBottom: "120px" } }, /* @__PURE__ */ React.createElement(FlowHeader, { t: e, title: "Faraid calculator", subtitle: t ? t.name : "", onBack: ee }), /* @__PURE__ */ React.createElement("div", { style: { maxWidth: "42rem", margin: "0 auto", padding: "12px 20px 0" } }, /* @__PURE__ */ React.createElement("nav", { "aria-label": "Calculator steps", style: { display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "16px" } }, G.map((i, v) => {
    const E = v + 1, I = E < f, g = E === f;
    return /* @__PURE__ */ React.createElement(
      "button",
      {
        key: i,
        onClick: () => Z(E),
        "aria-current": g ? "step" : void 0,
        style: {
          minHeight: "36px",
          padding: "0 12px",
          borderRadius: "99px",
          border: "none",
          cursor: "pointer",
          fontSize: "13px",
          fontWeight: 700,
          display: "flex",
          alignItems: "center",
          gap: "5px",
          background: g ? e.primary : I ? e.soft : e.border,
          color: g ? e.onPrimary : I ? e.primaryText : e.textSec
        }
      },
      I && /* @__PURE__ */ React.createElement(UI.Check, { size: 14, sw: 2.6 }),
      i
    );
  })), f === 1 && ne(), f === 2 && pe(), f === 3 && ie(), f === 4 && B(), f === 4 && V()), /* @__PURE__ */ React.createElement("div", { style: s.bottomBar }, /* @__PURE__ */ React.createElement("div", { style: s.bottomIn }, f > 1 && /* @__PURE__ */ React.createElement("button", { onClick: () => Z((i) => i - 1), style: s.btn2 }, /* @__PURE__ */ React.createElement(UI.Back, { size: 18 }), " Back"), f < 4 ? /* @__PURE__ */ React.createElement("button", { onClick: () => Z((i) => i + 1), style: { ...s.btn, flex: 1 } }, f === 3 ? "Calculate shares" : /* @__PURE__ */ React.createElement(React.Fragment, null, "Continue ", /* @__PURE__ */ React.createElement(UI.Next, { size: 18 }))) : /* @__PURE__ */ React.createElement("button", { onClick: ee, style: { ...s.btn, flex: 1 } }, "Done"))));
}
function MyLegacy({ cryptoKey: t, initialData: e, onNewKey: l, onLock: A }) {
  const [j, a] = useState("home"), [Q, ee] = useState(!1), [M, s] = useState([]), [f, Z] = useState(null), [H, $] = useState(!1), [u, T] = useState({ name: "", relationship: "self", dob: "" }), [z, D] = useState({ madhab: "hanafi", currency: "GBP", jurisdiction: "england-wales" }), L = {
    personal: { fullName: "", dob: "", address: "", postcode: "", nationalId: "", maritalStatus: "" },
    islamic: { shariaCompliance: !0, shahada: "I bear witness that there is no god but Allah, and Muhammad is the Messenger of Allah.", burial: "muslim-cemetery", burialLocation: "", shroud: "Simple white cloth (Kafan)", timeline: "As soon as possible after death", janazah: "According to Sunnah", notes: "", obligations: { hajj: !1, hajjDetails: "", zakah: !1, zakahDetails: "", qard: !1, qardDetails: "", kaffarah: !1, kaffarahDetails: "", other: "" } },
    executors: [],
    guardians: [],
    arbiters: [],
    wasiyyah: { enabled: !1, amount: "", beneficiary: "", purpose: "" },
    waqf: { enabled: !1, amount: "", purpose: "", beneficiaries: "" },
    otherInstructions: "",
    signatures: { witness1: { name: "", address: "" }, witness2: { name: "", address: "" } }
  }, [k, x] = useState({}), [o, r] = useState(L), [b, C] = useState(1), [S, w] = useState(null), [d, O] = useState({ name: "", relationship: "self", dob: "" }), [se, re] = useState({}), [Be, Fe] = useState(1), [ke, we] = useState(""), [Ae, Ie] = useState(
    () => !localStorage.getItem("ml_disclaimer_v1")
  ), me = () => {
    localStorage.setItem("ml_disclaimer_v1", "1"), Ie(!1);
  }, [Se, Ce] = useState(""), [U, W] = useState(""), [ye, le] = useState(""), [de, te] = useState(!1), [Te, be] = useState(!1), ce = useRef(null), c = Q ? {
    primary: "#2F8676",
    primaryText: "#86CDBB",
    onPrimary: "#FFFFFF",
    accent: "#E9C98F",
    gold: "#E9C98F",
    goldSoft: "rgba(233,201,143,0.14)",
    goldText: "#E9C98F",
    gradient: "linear-gradient(135deg, #2F8676 0%, #236B5E 100%)",
    ctaGradient: "linear-gradient(135deg, #2F8676 0%, #236B5E 100%)",
    hero: "#123F38",
    heroText: "#FAF7F0",
    heroSub: "#BFD3CD",
    heroAccent: "#E9C98F",
    bg: "#0E1A18",
    surface: "#172724",
    surfaceAlt: "#1B2F2B",
    text: "#EEF3F0",
    textSec: "#A3B5AF",
    border: "#24403A",
    borderStrong: "#335A52",
    soft: "rgba(58,151,132,0.18)",
    softText: "#9FD3C2",
    warnBg: "rgba(224,120,90,0.16)",
    warnText: "#F4BCA9",
    infoBg: "rgba(58,151,132,0.16)",
    infoText: "#CFE3DD",
    shadow: "none",
    shadowMd: "0 8px 24px rgba(0,0,0,0.35)",
    radius: "20px",
    radiusSm: "14px"
  } : {
    primary: "#17594F",
    primaryText: "#17594F",
    onPrimary: "#FFFFFF",
    accent: "#C9A15A",
    gold: "#C9A15A",
    goldSoft: "#F6ECDB",
    goldText: "#8C5F1E",
    gradient: "linear-gradient(135deg, #17594F 0%, #124A42 100%)",
    ctaGradient: "linear-gradient(135deg, #17594F 0%, #124A42 100%)",
    hero: "#17594F",
    heroText: "#FAF7F0",
    heroSub: "#D5E4DF",
    heroAccent: "#E9C98F",
    bg: "#F5F1EA",
    surface: "#FFFFFF",
    surfaceAlt: "#FBF9F5",
    text: "#16211F",
    textSec: "#5B6763",
    border: "#ECE6DB",
    borderStrong: "#D9D2C5",
    soft: "#E3EEEA",
    softText: "#17594F",
    warnBg: "#FBEFE2",
    warnText: "#6B2E17",
    infoBg: "#E3EEEA",
    infoText: "#1E4A43",
    shadow: "none",
    shadowMd: "0 8px 24px rgba(22,33,31,0.08)",
    radius: "20px",
    radiusSm: "14px"
  }, p = ui(c);
  useEffect(() => {
    document.body.style.background = c.bg;
    const n = document.querySelector("meta[name=theme-color]");
    n && n.setAttribute("content", c.bg);
  }, [Q]);
  const ve = { text: c.text, textSec: c.textSec, surface: c.surface, border: c.border, borderStrong: c.borderStrong };
  useEffect(() => {
    if (e)
      try {
        if (e.profiles && s(e.profiles), e.settings && D((n) => ({ ...n, ...e.settings })), typeof e.darkMode == "boolean" && ee(e.darkMode), e.willsData) {
          const n = {};
          Object.entries(e.willsData).forEach(([h, _]) => {
            const F = _ && _.signatures || {};
            n[h] = { ..._, signatures: {
              witness1: { name: F.witness1 && F.witness1.name || "", address: F.witness1 && F.witness1.address || "" },
              witness2: { name: F.witness2 && F.witness2.name || "", address: F.witness2 && F.witness2.address || "" }
            } };
          }), x(n);
        }
        e.calcData && re(e.calcData);
      } catch (n) {
        console.error("Init error:", n);
      }
  }, []), useEffect(() => {
    t && (async () => {
      try {
        await saveEncrypted(t, { profiles: M, settings: z, darkMode: Q, willsData: k, calcData: se });
      } catch (n) {
        console.error("Save error:", n);
      }
    })();
  }, [M, z, Q, k, se]);
  const xe = () => {
    if (!u.name) {
      alert("Please enter a name");
      return;
    }
    s([...M, { ...u, id: Date.now() }]), T({ name: "", relationship: "self", dob: "" }), $(!1);
  }, ae = (n) => {
    Z(n), r(k[n.id] || { ...L, personal: { ...L.personal, fullName: n.name, dob: n.dob || "" } }), C(1), a("will");
  }, ze = (n, h = 1) => {
    Z(n), Fe(h), a("calculator");
  }, We = (n, h) => x((_) => ({ ..._, [n]: h })), ue = (n, h) => re((_) => ({ ..._, [n]: h })), m = () => {
    d.name && (s((n) => n.map((h) => h.id === S ? { ...h, ...d } : h)), w(null));
  }, q = async () => {
    if (Se.length < 4) return le("New password must be at least 4 characters");
    if (Se !== U) return le("New passwords do not match");
    te(!0), le("");
    try {
      const n = b642buf(localStorage.getItem(ML_SALT_KEY)), h = await deriveCryptoKey(ke, n), _ = JSON.parse(localStorage.getItem(ML_DATA_KEY));
      await decryptBlob(h, _);
      const F = crypto.getRandomValues(new Uint8Array(16));
      localStorage.setItem(ML_SALT_KEY, buf2b64(F.buffer));
      const y = await deriveCryptoKey(Se, F);
      await saveEncrypted(y, { profiles: M, settings: z, darkMode: Q, willsData: k, calcData: se }), l(y), we(""), Ce(""), W(""), be(!0), te(!1), setTimeout(() => be(!1), 3e3);
    } catch {
      le("Current password is incorrect."), te(!1);
    }
  }, ne = () => {
    const n = localStorage.getItem(ML_SALT_KEY), h = localStorage.getItem(ML_DATA_KEY);
    if (!n || !h) return alert("No data to export.");
    const _ = new Blob([JSON.stringify({ salt: n, enc: JSON.parse(h) })], { type: "application/json" }), F = URL.createObjectURL(_), y = document.createElement("a");
    y.href = F, y.download = "mylegacy_backup_" + (/* @__PURE__ */ new Date()).toISOString().split("T")[0] + ".json", y.click(), URL.revokeObjectURL(F);
  }, pe = (n) => {
    if (!n) return;
    const h = new FileReader();
    h.onload = (_) => {
      try {
        const { salt: F, enc: y } = JSON.parse(_.target.result);
        localStorage.setItem(ML_SALT_KEY, F), localStorage.setItem(ML_DATA_KEY, JSON.stringify(y)), localStorage.setItem(ML_READY_KEY, "1"), alert(`Backup imported successfully!

The app will reload. Use the password from the source device to log in.`), window.location.reload();
      } catch {
        alert("Invalid backup file. Please use a .json file exported from My Legacy.");
      }
    }, h.readAsText(n);
  }, ie = () => Ae ? /* @__PURE__ */ React.createElement("div", { role: "dialog", "aria-modal": "true", "aria-labelledby": "ml-disc-title", style: { position: "fixed", inset: 0, zIndex: 9999, background: "rgba(10,20,18,0.6)", display: "flex", alignItems: "flex-end", justifyContent: "center" } }, /* @__PURE__ */ React.createElement("div", { style: { background: c.surface, color: c.text, borderRadius: "28px 28px 0 0", maxWidth: "520px", width: "100%", maxHeight: "92vh", overflowY: "auto", padding: "28px 22px calc(22px + env(safe-area-inset-bottom))" } }, /* @__PURE__ */ React.createElement("p", { lang: "ar", style: { margin: 0, textAlign: "center", fontFamily: "'Amiri', serif", fontSize: "20px", color: c.goldText, direction: "rtl" } }, "\u0628\u0650\u0633\u0652\u0645\u0650 \u0671\u0644\u0644\u064E\u0651\u0670\u0647\u0650 \u0671\u0644\u0631\u064E\u0651\u062D\u0652\u0645\u064E\u0670\u0646\u0650 \u0671\u0644\u0631\u064E\u0651\u062D\u0650\u064A\u0645\u0650"), /* @__PURE__ */ React.createElement("h2", { id: "ml-disc-title", style: { ...p.h1, fontSize: "22px", textAlign: "center", marginTop: "12px" } }, "Before you begin"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: "10px", margin: "20px 0" } }, [
    { Icon: UI.Doc, title: "It isn't legal advice", text: "A Will is only valid in England and Wales once you sign it in ink in front of two witnesses. Have the final version checked by a solicitor." },
    { Icon: UI.Scale, title: "It isn't a fatwa", text: "The calculator follows classical Sunni fiqh. For unusual family situations, ask a qualified scholar." },
    { Icon: UI.Shield, title: "Your data stays here", text: "Everything is encrypted with your password and stored only on this device. If you lose the password, it cannot be recovered, so keep a backup." }
  ].map(({ Icon: n, title: h, text: _ }) => /* @__PURE__ */ React.createElement("div", { key: h, style: { display: "flex", gap: "12px", padding: "14px", borderRadius: "16px", background: c.bg } }, /* @__PURE__ */ React.createElement("span", { style: { width: "36px", height: "36px", borderRadius: "11px", background: c.soft, color: c.primaryText, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 } }, /* @__PURE__ */ React.createElement(n, { size: 19 })), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", { style: { margin: 0, fontWeight: 700, fontSize: "15px" } }, h), /* @__PURE__ */ React.createElement("p", { style: { margin: "3px 0 0", fontSize: "13.5px", lineHeight: 1.55, color: c.textSec } }, _))))), /* @__PURE__ */ React.createElement("button", { onClick: me, style: { ...p.btn, width: "100%" } }, "I understand"))) : null, B = f && M.find((n) => n.id === f.id) || M[0] || null, V = (n) => {
    const h = k[n];
    if (!h) return 0;
    if (h._printed) return 7;
    if (!h._progress) {
      const _ = h.personal || {};
      return _.address && (h.executors || []).length ? 5 : _.address ? 1 : 0;
    }
    return Math.max(0, Math.min(6, h._progress - 1));
  }, G = (n) => !!(se[n] && se[n].assets && se[n].assets.length > 0), i = ["add your personal details.", "record your faith and funeral wishes.", "appoint your executors.", "decide on wasiyyah and waqf.", "add any other wishes.", "review your Will.", "print it and sign it in ink with two witnesses."], v = () => B ? ae(B) : (a("home"), $(!0)), E = (n = 1) => B ? ze(B, n) : (a("home"), $(!0)), I = ({ title: n }) => /* @__PURE__ */ React.createElement("header", { style: { maxWidth: "42rem", margin: "0 auto", padding: "16px 20px 0", display: "flex", alignItems: "center", justifyContent: "space-between" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: "10px" } }, /* @__PURE__ */ React.createElement("img", { src: "icons/icon-192.png", alt: "", width: "36", height: "36", style: { width: "36px", height: "36px", borderRadius: "10px" }, onError: (h) => {
    h.target.style.display = "none";
  } }), /* @__PURE__ */ React.createElement("span", { style: { fontWeight: 800, fontSize: "17px", letterSpacing: "-0.01em", color: c.text } }, n || "My Legacy"), !n && /* @__PURE__ */ React.createElement("span", { style: { fontSize: "11px", fontWeight: 700, color: c.goldText, border: `1px solid ${c.gold}`, borderRadius: "6px", padding: "1px 6px" } }, "Beta")), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: "8px" } }, /* @__PURE__ */ React.createElement("button", { onClick: () => ee(!Q), "aria-label": Q ? "Switch to light mode" : "Switch to dark mode", style: p.iconBtn }, Q ? /* @__PURE__ */ React.createElement(UI.Sun, { size: 18 }) : /* @__PURE__ */ React.createElement(UI.Moon, { size: 18 })), /* @__PURE__ */ React.createElement("button", { onClick: A, "aria-label": "Lock app", style: p.iconBtn }, /* @__PURE__ */ React.createElement(UI.Lock, { size: 18 })))), g = () => {
    const n = [
      { k: "home", label: "Home", Icon: UI.Home, go: () => a("home") },
      { k: "will", label: "Will", Icon: UI.Doc, go: v },
      { k: "calculator", label: "Faraid", Icon: UI.Scale, go: () => E(1) },
      { k: "settings", label: "Settings", Icon: UI.Gear, go: () => a("settings") }
    ];
    return /* @__PURE__ */ React.createElement("nav", { "aria-label": "Main", style: { position: "fixed", left: 0, right: 0, bottom: 0, zIndex: 30, background: c.surface, borderTop: `1px solid ${c.border}`, paddingBottom: "env(safe-area-inset-bottom)" } }, /* @__PURE__ */ React.createElement("div", { style: { maxWidth: "42rem", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", height: "64px" } }, n.map(({ k: h, label: _, Icon: F, go: y }) => {
      const Y = j === h;
      return /* @__PURE__ */ React.createElement("button", { key: h, onClick: y, "aria-current": Y ? "page" : void 0, style: { background: "none", border: "none", cursor: "pointer", color: Y ? c.primaryText : c.textSec, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", fontSize: "11px", fontWeight: Y ? 800 : 600 } }, /* @__PURE__ */ React.createElement(F, { size: 22, sw: Y ? 2.1 : 1.8 }), _);
    })));
  }, N = ({ pct: n }) => /* @__PURE__ */ React.createElement("div", { "aria-hidden": "true", style: { width: "56px", height: "56px", borderRadius: "28px", flexShrink: 0, background: `conic-gradient(${c.heroAccent} 0 ${n}%, rgba(250,247,240,0.18) ${n}% 100%)`, display: "flex", alignItems: "center", justifyContent: "center" } }, /* @__PURE__ */ React.createElement("div", { style: { width: "44px", height: "44px", borderRadius: "22px", background: c.hero, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", fontWeight: 800, color: c.heroText } }, n, "%")), K = (n, h, _, F, y) => /* @__PURE__ */ React.createElement("div", { style: { padding: "16px", background: c.bg, borderTop: `1px solid ${c.border}` } }, /* @__PURE__ */ React.createElement(FormField, { label: "Name", value: n.name, onChange: (Y) => {
    const he = Y.target.value;
    h((J) => ({ ...J, name: he }));
  }, placeholder: "e.g. My estate", required: !0, t: ve }), /* @__PURE__ */ React.createElement(FormField, { label: "Whose plan is this?", type: "select", value: n.relationship, onChange: (Y) => {
    const he = Y.target.value;
    h((J) => ({ ...J, relationship: he }));
  }, options: RELATIONSHIPS, t: ve }), /* @__PURE__ */ React.createElement(FormField, { label: "Date of birth (optional)", type: "date", value: n.dob, onChange: (Y) => {
    const he = Y.target.value;
    h((J) => ({ ...J, dob: he }));
  }, t: ve }), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: "10px" } }, /* @__PURE__ */ React.createElement("button", { onClick: F, style: { ...p.btn2, flex: 1 } }, "Cancel"), /* @__PURE__ */ React.createElement("button", { onClick: _, style: { ...p.btn, flex: 1 } }, y))), X = () => {
    const n = B, h = n ? V(n.id) : 0, _ = Math.round(h / 7 * 100), F = n && k[n.id];
    return /* @__PURE__ */ React.createElement("main", { style: { maxWidth: "42rem", margin: "0 auto", padding: "8px 20px 110px" } }, /* @__PURE__ */ React.createElement(ie, null), /* @__PURE__ */ React.createElement("p", { style: { margin: "14px 0 0", fontSize: "14px", color: c.textSec, fontWeight: 500 } }, "Assalamu alaikum"), /* @__PURE__ */ React.createElement("h1", { style: { ...p.h1, fontSize: "28px", marginTop: "4px" } }, n ? "Your estate plan" : "Welcome to My Legacy"), n ? /* @__PURE__ */ React.createElement("section", { "aria-label": "Will progress", style: { marginTop: "16px", padding: "18px", borderRadius: "24px", background: c.hero, color: c.heroText, display: "flex", flexDirection: "column", gap: "14px" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px" } }, /* @__PURE__ */ React.createElement("div", { style: { minWidth: 0 } }, /* @__PURE__ */ React.createElement("p", { style: { margin: 0, fontSize: "13px", fontWeight: 700, color: c.heroAccent } }, "Islamic Will for ", n.name), /* @__PURE__ */ React.createElement("p", { style: { margin: "6px 0 0", fontSize: "20px", fontWeight: 700 } }, h === 7 ? "Ready to sign" : `${h} of 7 sections done`)), /* @__PURE__ */ React.createElement(N, { pct: _ })), /* @__PURE__ */ React.createElement("p", { style: { margin: 0, fontSize: "14px", lineHeight: 1.5, color: c.heroSub } }, h === 7 ? "Sign it in ink in front of two witnesses, then keep the original somewhere safe." : "Next: " + i[h]), /* @__PURE__ */ React.createElement("button", { onClick: () => ae(n), style: { minHeight: "48px", borderRadius: "14px", border: "none", background: "#FAF7F0", color: "#17594F", fontWeight: 800, fontSize: "15px", cursor: "pointer" } }, F ? h === 7 ? "Open Will" : "Continue Will" : "Start your Will")) : /* @__PURE__ */ React.createElement("section", { style: { ...p.card, marginTop: "16px", padding: "20px" } }, /* @__PURE__ */ React.createElement("span", { style: { width: "44px", height: "44px", borderRadius: "14px", background: c.soft, color: c.primaryText, display: "flex", alignItems: "center", justifyContent: "center" } }, /* @__PURE__ */ React.createElement(UI.Users, { size: 22 })), /* @__PURE__ */ React.createElement("h2", { style: { margin: "14px 0 0", fontSize: "18px", fontWeight: 800, color: c.text } }, "Start with a profile"), /* @__PURE__ */ React.createElement("p", { style: { ...p.sub, marginTop: "6px" } }, "A profile holds one person's Will and Faraid calculation. Most people start with their own."), !H && /* @__PURE__ */ React.createElement("button", { onClick: () => $(!0), style: { ...p.btn, width: "100%", marginTop: "16px" } }, /* @__PURE__ */ React.createElement(UI.Plus, { size: 18 }), " Add a profile")), /* @__PURE__ */ React.createElement("div", { style: { marginTop: "14px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px" } }, [
      { label: "Faraid", desc: "Shares under all four madhabs", Icon: UI.Scale, tint: c.soft, ink: c.primaryText, go: () => E(1) },
      { label: "UK tax check", desc: "Inheritance Tax estimate", Icon: UI.House, tint: c.goldSoft, ink: c.goldText, go: () => E(n && G(n.id) ? 4 : 1) }
    ].map(({ label: y, desc: Y, Icon: he, tint: J, ink: Ee, go: Re }) => /* @__PURE__ */ React.createElement("button", { key: y, onClick: Re, style: { ...p.card, textAlign: "left", padding: "16px", cursor: "pointer", display: "flex", flexDirection: "column", gap: "10px", color: c.text } }, /* @__PURE__ */ React.createElement("span", { style: { width: "38px", height: "38px", borderRadius: "12px", background: J, color: Ee, display: "flex", alignItems: "center", justifyContent: "center" } }, /* @__PURE__ */ React.createElement(he, { size: 20 })), /* @__PURE__ */ React.createElement("span", { style: { fontWeight: 700, fontSize: "15px" } }, y), /* @__PURE__ */ React.createElement("span", { style: { fontSize: "12.5px", color: c.textSec, lineHeight: 1.4 } }, Y)))), /* @__PURE__ */ React.createElement("div", { style: { marginTop: "22px", display: "flex", justifyContent: "space-between", alignItems: "center" } }, /* @__PURE__ */ React.createElement("h2", { style: { margin: 0, fontSize: "17px", fontWeight: 800, color: c.text } }, "Profiles"), !H && /* @__PURE__ */ React.createElement("button", { onClick: () => $(!0), style: { ...p.small, border: "none", background: "transparent" } }, /* @__PURE__ */ React.createElement(UI.Plus, { size: 16 }), " Add")), /* @__PURE__ */ React.createElement("div", { style: { ...p.card, marginTop: "6px" } }, H && K(u, T, xe, () => {
      $(!1), T({ name: "", relationship: "self", dob: "" });
    }, "Save profile"), M.length === 0 && !H && /* @__PURE__ */ React.createElement("p", { style: { margin: 0, padding: "18px 16px", fontSize: "14px", color: c.textSec } }, "No profiles yet."), M.map((y, Y) => {
      const J = (V(y.id) === 7 ? "Will ready to sign" : k[y.id] ? "Will in progress" : "No Will yet") + (G(y.id) ? ", Faraid saved" : ""), Ee = Y % 2 ? c.goldSoft : c.soft, Re = Y % 2 ? c.goldText : c.primaryText;
      return /* @__PURE__ */ React.createElement("div", { key: y.id, style: { borderTop: Y > 0 || H ? `1px solid ${c.border}` : "none" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: "12px", padding: "14px 8px 4px 16px" } }, /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true", style: { width: "40px", height: "40px", borderRadius: "20px", background: Ee, color: Re, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 } }, y.name.charAt(0).toUpperCase()), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minWidth: 0 } }, /* @__PURE__ */ React.createElement("p", { style: { margin: 0, fontWeight: 700, fontSize: "15px", color: c.text } }, y.name), /* @__PURE__ */ React.createElement("p", { style: { margin: "2px 0 0", fontSize: "12.5px", color: c.textSec } }, RELATIONSHIPS.find((Le) => Le.value === y.relationship)?.label, ". ", J)), /* @__PURE__ */ React.createElement("button", { onClick: () => {
        w(y.id), O({ name: y.name, relationship: y.relationship, dob: y.dob || "" });
      }, "aria-label": "Edit " + y.name, style: p.ghostIcon }, /* @__PURE__ */ React.createElement(UI.Edit, { size: 18 })), /* @__PURE__ */ React.createElement("button", { onClick: () => confirm("Delete " + y.name + " and everything saved for them?") && s(M.filter((Le) => Le.id !== y.id)), "aria-label": "Delete " + y.name, style: p.ghostIcon }, /* @__PURE__ */ React.createElement(UI.Trash, { size: 18 }))), S === y.id ? K(d, O, m, () => w(null), "Save changes") : /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: "8px", padding: "6px 16px 14px 68px" } }, /* @__PURE__ */ React.createElement("button", { onClick: () => ae(y), style: { ...p.small, flex: 1 } }, /* @__PURE__ */ React.createElement(UI.Doc, { size: 16 }), " ", k[y.id] ? "Edit Will" : "Create Will"), /* @__PURE__ */ React.createElement("button", { onClick: () => ze(y, 1), style: { ...p.small, flex: 1 } }, /* @__PURE__ */ React.createElement(UI.Scale, { size: 16 }), " ", G(y.id) ? "Edit Faraid" : "Faraid")));
    })), /* @__PURE__ */ React.createElement("p", { style: { margin: "22px 0 0", textAlign: "center", fontSize: "12.5px", color: c.textSec } }, "Encrypted on this device. Nothing is sent anywhere."));
  }, R = ({ title: n, sub: h, right: _, onClick: F, disabled: y, first: Y, selected: he }) => /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: F,
      disabled: y,
      role: he !== void 0 ? "radio" : void 0,
      "aria-checked": he !== void 0 ? !!he : void 0,
      style: { width: "100%", minHeight: "56px", background: "transparent", border: "none", borderTop: Y ? "none" : `1px solid ${c.border}`, padding: "10px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", cursor: y ? "not-allowed" : "pointer", opacity: y ? 0.5 : 1, textAlign: "left", color: c.text }
    },
    /* @__PURE__ */ React.createElement("span", { style: { minWidth: 0 } }, /* @__PURE__ */ React.createElement("span", { style: { display: "block", fontWeight: 600, fontSize: "15px" } }, n), h && /* @__PURE__ */ React.createElement("span", { style: { display: "block", fontSize: "12.5px", color: c.textSec, marginTop: "1px" } }, h)),
    _
  ), oe = /* @__PURE__ */ React.createElement("span", { style: { color: c.primaryText } }, /* @__PURE__ */ React.createElement(UI.Check, { size: 20, sw: 2.4 })), ge = () => /* @__PURE__ */ React.createElement("main", { style: { maxWidth: "42rem", margin: "0 auto", padding: "8px 20px 110px" } }, /* @__PURE__ */ React.createElement("h1", { style: { ...p.h1, marginTop: "14px" } }, "Settings"), /* @__PURE__ */ React.createElement("h2", { style: p.group }, "Madhab for Faraid"), /* @__PURE__ */ React.createElement("div", { role: "radiogroup", "aria-label": "Madhab", style: p.card }, MADHABS.map((n, h) => /* @__PURE__ */ React.createElement(R, { key: n.value, first: h === 0, title: n.name, sub: n.description, selected: z.madhab === n.value, right: z.madhab === n.value ? oe : null, onClick: () => D((_) => ({ ..._, madhab: n.value })) }))), /* @__PURE__ */ React.createElement("h2", { style: p.group }, "Appearance"), /* @__PURE__ */ React.createElement("div", { style: p.card }, /* @__PURE__ */ React.createElement(R, { first: !0, title: "Dark mode", onClick: () => ee(!Q), right: /* @__PURE__ */ React.createElement("span", { role: "switch", "aria-checked": Q, style: { width: "50px", height: "30px", borderRadius: "15px", background: Q ? c.primary : c.borderStrong, position: "relative", flexShrink: 0 } }, /* @__PURE__ */ React.createElement("span", { style: { position: "absolute", top: "3px", left: Q ? "23px" : "3px", width: "24px", height: "24px", borderRadius: "12px", background: "#fff", transition: "left 0.15s" } })) })), /* @__PURE__ */ React.createElement("h2", { style: p.group }, "Currency"), /* @__PURE__ */ React.createElement("div", { role: "radiogroup", "aria-label": "Currency", style: p.card }, Object.entries(CURRENCIES).map(([n, h], _) => /* @__PURE__ */ React.createElement(R, { key: n, first: _ === 0, title: h.name, sub: n, disabled: !h.enabled, selected: z.currency === n, right: z.currency === n ? oe : null, onClick: () => h.enabled && D((F) => ({ ...F, currency: n })) }))), /* @__PURE__ */ React.createElement("h2", { style: p.group }, "Where you live"), /* @__PURE__ */ React.createElement("div", { role: "radiogroup", "aria-label": "Jurisdiction", style: p.card }, JURISDICTIONS.map((n, h) => /* @__PURE__ */ React.createElement(R, { key: n.value, first: h === 0, title: n.name, disabled: !n.enabled, selected: z.jurisdiction === n.value, right: z.jurisdiction === n.value ? oe : null, onClick: () => n.enabled && D((_) => ({ ..._, jurisdiction: n.value })) }))), /* @__PURE__ */ React.createElement("h2", { style: p.group }, "Change password"), /* @__PURE__ */ React.createElement("div", { style: { ...p.card, padding: "16px" } }, Te && /* @__PURE__ */ React.createElement("p", { role: "status", style: { ...p.note("info"), margin: "0 0 12px" } }, /* @__PURE__ */ React.createElement(UI.Check, { size: 18 }), " Password changed."), /* @__PURE__ */ React.createElement(FormField, { label: "Current password", type: "password", value: ke, onChange: (n) => we(n.target.value), t: ve }), /* @__PURE__ */ React.createElement(FormField, { label: "New password", type: "password", value: Se, onChange: (n) => Ce(n.target.value), placeholder: "At least 4 characters", t: ve }), /* @__PURE__ */ React.createElement(FormField, { label: "Confirm new password", type: "password", value: U, onChange: (n) => W(n.target.value), t: ve }), ye && /* @__PURE__ */ React.createElement("p", { role: "alert", style: { ...p.note("warn"), margin: "0 0 12px" } }, ye), /* @__PURE__ */ React.createElement("button", { onClick: q, disabled: de, style: { ...p.btn, width: "100%", opacity: de ? 0.6 : 1 } }, de ? "Changing\u2026" : "Change password")), /* @__PURE__ */ React.createElement("h2", { style: p.group }, "Backup"), /* @__PURE__ */ React.createElement("div", { style: { ...p.card, padding: "16px" } }, /* @__PURE__ */ React.createElement("p", { style: { margin: "0 0 14px", fontSize: "14px", lineHeight: 1.55, color: c.textSec } }, "The backup file is encrypted. To restore it on another device you'll need the password you're using now. Restoring replaces whatever is on that device."), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: "10px", flexWrap: "wrap" } }, /* @__PURE__ */ React.createElement("button", { onClick: ne, style: { ...p.btn, flex: "1 1 150px" } }, /* @__PURE__ */ React.createElement(UI.Download, { size: 18 }), " Save backup"), /* @__PURE__ */ React.createElement("button", { onClick: () => ce.current && ce.current.click(), style: { ...p.btn2, flex: "1 1 150px" } }, /* @__PURE__ */ React.createElement(UI.Upload, { size: 18 }), " Restore backup"), /* @__PURE__ */ React.createElement("input", { ref: ce, type: "file", accept: ".json", style: { display: "none" }, onChange: (n) => pe(n.target.files[0]) }))), /* @__PURE__ */ React.createElement("p", { style: { margin: "22px 0 0", textAlign: "center", fontSize: "12.5px", color: c.textSec, lineHeight: 1.6 } }, "My Legacy, a Blockchainology project. Not legal advice or a fatwa."));
  return /* @__PURE__ */ React.createElement("div", { style: { minHeight: "100vh", background: c.bg, color: c.text } }, (j === "home" || j === "settings") && /* @__PURE__ */ React.createElement(I, null), j === "home" && X(), j === "settings" && ge(), j === "will" && /* @__PURE__ */ React.createElement(
    WillCreator,
    {
      willData: o,
      setWillData: r,
      willStep: b,
      setWillStep: C,
      selectedProfile: f,
      theme: c,
      settings: z,
      saveWillForProfile: We,
      onBack: () => a("home")
    }
  ), j === "calculator" && /* @__PURE__ */ React.createElement(
    FaraidCalculator,
    {
      key: (f ? f.id : "none") + "-" + Be,
      selectedProfile: f,
      theme: c,
      settings: z,
      setSettings: D,
      calcData: se,
      saveCalcForProfile: ue,
      initialStep: Be,
      onBack: () => a("home")
    }
  ), (j === "home" || j === "settings") && /* @__PURE__ */ React.createElement(g, null));
}
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(/* @__PURE__ */ React.createElement(App, null)), console.log("\u2705 My Legacy Phase 3 - Faraid Calculator loaded!");

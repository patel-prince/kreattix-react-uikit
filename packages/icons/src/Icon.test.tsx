import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import * as Icons from "./index";
import { iconCatalog } from "./catalog";

describe("Kreattix pilot icons", () => {
  it("exports the registered named icons and keeps metadata separate", () => {
    const names = iconCatalog.flatMap((concept) =>
      concept.variants.map((variant) => variant.export),
    );
    expect(iconCatalog.map((item) => item.name)).toEqual(
      expect.arrayContaining([
        "Plus",
        "Minus",
        "Edit",
        "Delete",
        "Copy",
        "Save",
        "Download",
        "Upload",
        "Undo",
        "Refresh",
        "Rotate",
        "RotateInverse",
        "Redo",
        "Cut",
        "Paste",
        "Print",
        "Share",
        "ZoomIn",
        "ZoomOut",
        "Link",
        "Unlink",
        "Lock",
        "Unlock",
        "Eye",
        "EyeOff",
        "Filter",
        "SortAscending",
        "SortDescending",
        "Pin",
        "Unpin",
        "Bookmark",
        "BookmarkOff",
        "Expand",
        "Collapse",
        "Move",
        "Crop",
        "Eraser",
        "ExternalLink",
        "SelectAll",
        "Sliders",
        "MailOpen",
        "MailUnread",
        "ChatBubble",
        "ChatBubbleDots",
        "ChatBubbles",
        "Send",
        "Phone",
        "PhoneIncoming",
        "PhoneOutgoing",
        "PhoneMissed",
        "VideoCall",
        "VideoCallOff",
        "Reply",
        "Folder",
        "FolderOpen",
        "FolderPlus",
        "FolderMinus",
        "FolderCheck",
        "FolderX",
        "File",
        "FilePlus",
        "FileMinus",
        "FileCheck",
        "FileX",
        "FileImage",
        "FileCode",
        "FileArchive",
        "Checkbox",
        "CheckboxChecked",
        "CheckboxIndeterminate",
        "Radio",
        "RadioChecked",
        "ToggleOff",
        "ToggleOn",
        "Asterisk",
        "FormInput",
        "Textarea",
        "SelectDropdown",
        "ChevronUp",
        "ChevronLeft",
        "ChevronDoubleLeft",
        "ChevronDoubleRight",
        "ChevronDoubleUp",
        "ChevronDoubleDown",
        "ArrowRight",
        "ArrowUp",
        "ArrowDown",
        "ArrowUpRight",
        "ArrowUpLeft",
        "ArrowDownRight",
        "ArrowDownLeft",
        "Menu",
        "FirstPage",
        "LastPage",
        "BackToTop",
        "BackToBottom",
        "MoreHorizontal",
        "MoreVertical",
        "Home",
        "CirclePlus",
        "CircleMinus",
        "CircleAlert",
        "CircleHelp",
        "Loader",
        "User",
        "UserPlus",
        "UserMinus",
        "UserCheck",
        "UserX",
        "Users",
        "GridView",
        "Columns",
        "Rows",
        "Dashboard",
        "ListView",
        "PanelLeft",
        "PanelRight",
        "PanelTop",
        "PanelBottom",
        "Monitor",
        "Smartphone",
        "Tablet",
        "Laptop",
        "Wifi",
        "WifiOff",
        "Bluetooth",
        "Signal",
        "Battery",
        "Play",
        "Pause",
        "Stop",
        "SkipNext",
        "SkipPrevious",
        "Volume",
        "VolumeOff",
        "Mic",
        "MicOff",
        "Image",
        "Camera",
        "Bold",
        "Italic",
        "Underline",
        "Strikethrough",
        "AlignLeft",
        "AlignCenter",
        "AlignRight",
        "AlignJustify",
        "ListOrdered",
        "IndentIncrease",
        "IndentDecrease",
        "Code",
        "TextSize",
        "ShoppingCart",
        "ShoppingBag",
        "CreditCard",
        "Wallet",
        "Receipt",
        "Tag",
        "DollarSign",
        "RupeeSign",
        "EuroSign",
        "PoundSign",
        "BarChart",
        "LineChart",
        "TrendingUp",
        "TrendingDown",
        "Activity",
        "PieChart",
        "Table",
        "Database",
        "Shield",
        "ShieldCheck",
        "ShieldAlert",
        "ShieldOff",
        "Key",
        "Fingerprint",
        "LogIn",
        "LogOut",
        "MapPin",
        "Map",
        "Compass",
        "Route",
        "NavigationPointer",
        "Globe",
        "Locate",
        "Clock",
        "Calendar",
        "CalendarDays",
        "CalendarRange",
        "CalendarCheck",
        "Timer",
        "History",
        "Hourglass",
        "Settings",
        "Wrench",
        "Sun",
        "Moon",
        "Lightbulb",
        "Power",
        "Terminal",
        "Puzzle",
        "Bell",
        "BellOff",
        "BellRing",
        "Paperclip",
        "Forward",
        "AtSign",
        "Archive",
        "Unarchive",
        "Star",
        "StarOff",
        "Heart",
        "HeartOff",
        "TrashRestore",
        "SelectNone",
        "ChevronUpDown",
        "ArrowLeftRight",
        "ArrowUpDown",
        "CornerDownRight",
        "FileSpreadsheet",
        "FileAudio",
        "FileVideo",
        "FileUpload",
        "FileDownload",
        "FilePdf",
        "FolderLock",
        "NumberInput",
        "PasswordInput",
        "ColorPicker",
        "DragHandle",
        "BadgeCheck",
        "BadgeAlert",
        "CircleSlash",
        "CirclePause",
        "UserCircle",
        "UserSettings",
        "UserLock",
        "UserSearch",
        "ContactCard",
        "Group",
        "Ungroup",
        "BringToFront",
        "SendToBack",
        "Layers",
        "LayoutTemplate",
        "Server",
        "Router",
        "Usb",
        "Cloud",
        "CloudOff",
        "BatteryCharging",
        "BatteryLow",
        "Headphones",
        "VolumeLow",
        "Music",
        "Film",
        "PlayCircle",
        "Cast",
        "TextCursor",
        "Superscript",
        "Subscript",
        "TextColor",
        "Quote",
        "Highlighter",
        "Coins",
        "Banknote",
        "Bank",
        "Discount",
        "Barcode",
        "QrCode",
        "AreaChart",
        "ScatterChart",
        "DonutChart",
        "Histogram",
        "ShieldLock",
        "ShieldX",
        "ScanFace",
        "Passkey",
        "KeyOff",
        "MapPinOff",
        "Car",
        "Bus",
        "Train",
        "Plane",
        "Walk",
        "AlarmClock",
        "AlarmOff",
        "CalendarPlus",
        "CalendarMinus",
        "CalendarX",
        "Screwdriver",
        "Sparkles",
        "Zap",
        "Bug",
        "Plug",
      ]),
    );
    expect(iconCatalog.find((item) => item.id === "plus")?.tags).toContain("add");
    expect(names).not.toContain("Add");
    expect(Object.keys(Icons).sort()).toEqual([...names].sort());
    expect(iconCatalog.find((concept) => concept.id === "tick")?.unavailable).toHaveLength(4);
  });

  it("uses the default square rounded outline and inherits color", () => {
    const { container } = render(
      <span style={{ color: "red" }}>
        <Icons.Tick />
      </span>,
    );
    const svg = container.querySelector("svg")!;
    expect(svg).toHaveAttribute("viewBox", "0 0 24 24");
    expect(svg).toHaveAttribute("width", "24");
    expect(svg).toHaveAttribute("height", "24");
    expect(svg).toHaveAttribute("stroke", "currentColor");
    expect(svg).not.toHaveAttribute("color");
    expect(svg).toHaveAttribute("stroke-width", "1.5");
    expect(svg).toHaveAttribute("stroke-linecap", "round");
    expect(svg).toHaveAttribute("stroke-linejoin", "round");
    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg).toHaveAttribute("focusable", "false");
  });

  it("forwards explicit size, color, strokeWidth, className, style and native ref", () => {
    const ref = createRef<SVGSVGElement>();
    render(
      <Icons.TickSharp
        size="1em"
        color="tomato"
        strokeWidth={2}
        title="Confirmed"
        className="test-icon"
        style={{ margin: 4 }}
        ref={ref}
        data-testid="glyph"
      />,
    );
    const svg = screen.getByRole("img", { name: "Confirmed" });
    expect(ref.current).toBe(svg);
    expect(svg).toHaveAttribute("width", "1em");
    expect(svg).toHaveAttribute("height", "1em");
    expect(svg).toHaveAttribute("color", "tomato");
    expect(svg).toHaveAttribute("stroke-width", "2");
    expect(svg).toHaveAttribute("stroke-linecap", "butt");
    expect(svg).toHaveAttribute("stroke-linejoin", "miter");
    expect(svg).toHaveAttribute("stroke-miterlimit", "2");
    expect(svg).toHaveClass("test-icon");
    expect(svg).toHaveStyle({ margin: "4px" });
  });

  it("has true transparent Filled cutouts and no stroke width", () => {
    const { container } = render(<Icons.CircleCheckFilled color="blue" size={20} />);
    const svg = container.querySelector("svg")!;
    expect(svg).toHaveAttribute("fill", "currentColor");
    expect(svg).toHaveAttribute("stroke", "none");
    expect(svg).not.toHaveAttribute("stroke-width");
    expect(svg.querySelector("path")).toHaveAttribute("fill-rule", "evenodd");
  });

  it("uses one same-color Duotone layer at 16%, full-strength stroke, and no secondary color", () => {
    const { container } = render(<Icons.MailDuotoneSharp color="red" strokeWidth={3} />);
    const svg = container.querySelector("svg")!;
    expect(svg).toHaveAttribute("color", "red");
    expect(svg).toHaveAttribute("stroke", "currentColor");
    expect(svg).toHaveAttribute("stroke-opacity", "1");
    expect(svg).toHaveAttribute("stroke-width", "3");
    const regions = svg.querySelectorAll('[fill-opacity="0.16"]');
    expect(regions).toHaveLength(1);
    expect(regions[0]).toHaveAttribute("fill", "currentColor");
  });

  it("uses unique title IDs and prioritizes explicit ARIA labels", () => {
    const { container } = render(
      <>
        <Icons.Search title="Find" />
        <Icons.Search title="Find" />
        <Icons.Mail title="Unused title" aria-label="Email" />
        <span id="alt-label">Confirm</span>
        <Icons.Tick aria-labelledby="alt-label" aria-label="Ignored" />
      </>,
    );
    const named = screen.getAllByRole("img", { name: "Find" });
    expect(named[0].getAttribute("aria-labelledby")).not.toBe(
      named[1].getAttribute("aria-labelledby"),
    );
    expect(screen.getByRole("img", { name: "Email" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Confirm" })).toHaveAttribute(
      "aria-labelledby",
      "alt-label",
    );
    expect(container.querySelectorAll("title")).toHaveLength(3);
  });

  it("uses default stroke and size when invalid values are supplied", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const { container } = render(<Icons.Tick size={-4} strokeWidth={12} />);
    const svg = container.querySelector("svg")!;
    expect(svg).toHaveAttribute("width", "24");
    expect(svg).toHaveAttribute("stroke-width", "1.5");
    expect(warn).toHaveBeenCalled();
    warn.mockRestore();
  });

  it("server renders each named icon and preserves physical direction in RTL", () => {
    const html = renderToString(
      <div dir="rtl">
        {iconCatalog
          .flatMap((c) => c.variants.map((v) => v.export))
          .map((name) => {
            const Component = Icons[name];
            return <Component key={name} />;
          })}
      </div>,
    );
    expect((html.match(/viewBox="0 0 24 24"/g) || []).length).toBe(
      iconCatalog.reduce((count, item) => count + item.variants.length, 0),
    );
    expect(html).toContain("M20 12H4M10 6L4 12 10 18");
    expect((html.match(/stroke-width="1\.5"/g) || []).length).toBe(
      iconCatalog.reduce(
        (count, item) =>
          count + item.variants.filter((variant) => variant.style !== "filled").length,
        0,
      ),
    );
  });
});

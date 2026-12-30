// Documentation-only ordering by related purpose. Each line is a usage family.
// Keep this list in sync with the catalog; the browser test checks complete coverage.
export const semanticIconOrder: Readonly<Record<string, readonly string[]>> = {
  actions: [
    "Tick", "Close", "Plus", "Minus",
    "Edit", "Cut", "Copy", "Paste", "Clipboard", "ClipboardCheck", "ClipboardList", "SelectAll", "SelectNone",
    "Undo", "Redo", "Rotate", "RotateInverse", "Refresh",
    "Save", "Download", "Upload", "Print", "Share", "ExternalLink",
    "Delete", "TrashRestore", "Archive", "Unarchive",
    "ZoomIn", "ZoomOut", "Expand", "Collapse", "Move", "Hand", "MousePointer", "Crop", "Eraser",
    "Link", "Unlink", "Lock", "Unlock", "Eye", "EyeOff",
    "Filter", "SortAscending", "SortDescending", "Sliders",
    "Pin", "Unpin", "Bookmark", "BookmarkOff", "Star", "StarOff", "Heart", "HeartOff",
  ],
  charts: [
    "BarChart", "BarChartHorizontal", "Histogram", "LineChart", "AreaChart", "ScatterChart",
    "PieChart", "DonutChart", "RadarChart", "FunnelChart", "Gauge",
    "TrendingUp", "TrendingDown", "Activity",
    "Table", "Database",
  ],
  commerce: [
    "ShoppingCart", "ShoppingBag", "Tag", "Discount", "Gift",
    "CreditCard", "Wallet", "Receipt", "Banknote", "Coins", "Bank", "Calculator",
    "DollarSign", "EuroSign", "PoundSign", "RupeeSign", "YenSign", "CurrencyExchange",
    "Barcode", "QrCode", "Package", "Truck",
  ],
  communication: [
    "Mail", "MailOpen", "MailUnread", "Inbox", "AtSign", "Paperclip",
    "ChatBubble", "ChatBubbleDots", "ChatBubbles",
    "Send", "Reply", "ReplyAll", "Forward",
    "Phone", "PhoneOff", "PhoneIncoming", "PhoneOutgoing", "PhoneMissed", "Voicemail",
    "VideoCall", "VideoCallOff", "ScreenShare", "ScreenShareOff",
    "Bell", "BellOff", "BellRing",
  ],
  devices: [
    "Monitor", "Laptop", "Tablet", "Smartphone",
    "Keyboard", "Mouse", "Gamepad", "Usb",
    "Cpu", "HardDrive", "Server",
    "Wifi", "WifiOff", "Bluetooth", "Signal", "Router",
    "Cloud", "CloudOff", "CloudUpload", "CloudDownload",
    "Battery", "BatteryLow", "BatteryCharging",
  ],
  editing: [
    "Bold", "Italic", "Underline", "Strikethrough",
    "TextSize", "TextColor", "Highlighter", "Superscript", "Subscript", "Code", "Quote",
    "AlignLeft", "AlignCenter", "AlignRight", "AlignJustify",
    "ListBulleted", "ListOrdered", "IndentIncrease", "IndentDecrease",
    "TextCursor", "TextWrap", "LetterSpacing", "LineHeight",
    "Paintbrush", "PaintBucket", "PenTool", "Ruler",
  ],
  files: [
    "Document", "File", "FilePlus", "FileMinus", "FileCheck", "FileX", "FileSearch", "FileLock", "FileEdit", "FileUpload", "FileDownload",
    "FileImage", "FileAudio", "FileVideo", "FilePdf", "FileCode", "FileSpreadsheet", "FileArchive",
    "Folder", "FolderOpen", "FolderPlus", "FolderMinus", "FolderCheck", "FolderX", "FolderSearch", "FolderLock", "FolderUpload", "FolderDownload",
  ],
  forms: [
    "Search", "FormInput", "Textarea", "NumberInput", "PasswordInput", "SelectDropdown",
    "Checkbox", "CheckboxChecked", "CheckboxIndeterminate", "Radio", "RadioChecked",
    "ToggleOff", "ToggleOn",
    "ColorPicker", "Asterisk", "DragHandle",
  ],
  layout: [
    "Dashboard", "LayoutTemplate", "GridView", "ListView", "Columns", "Rows",
    "PanelLeft", "PanelRight", "PanelTop", "PanelBottom",
    "Layers", "Group", "Ungroup", "BringToFront", "SendToBack",
  ],
  maps: [
    "Map", "MapPin", "MapPinOff", "Locate", "Route", "Compass", "NavigationPointer", "Globe",
    "Walk", "Bike", "Car", "Bus", "Train", "Ship", "Plane",
    "Fuel", "Parking",
  ],
  media: [
    "Play", "Pause", "Stop", "PlayCircle", "SkipPrevious", "SkipNext", "Rewind", "FastForward", "Shuffle", "Repeat",
    "Volume", "VolumeLow", "VolumeOff", "Mic", "MicOff", "Headphones", "Music", "AudioWaveform",
    "Image", "Camera", "Film", "Captions", "PictureInPicture", "Cast",
  ],
  navigation: [
    "ChevronLeft", "ChevronRight", "ChevronUp", "ChevronDown", "ChevronUpDown",
    "ChevronDoubleLeft", "ChevronDoubleRight", "ChevronDoubleUp", "ChevronDoubleDown",
    "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "ArrowLeftRight", "ArrowUpDown",
    "ArrowUpLeft", "ArrowUpRight", "ArrowDownLeft", "ArrowDownRight",
    "CornerUpLeft", "CornerUpRight", "CornerDownLeft", "CornerDownRight",
    "FirstPage", "LastPage", "BackToTop", "BackToBottom",
    "Home", "Menu", "MoreHorizontal", "MoreVertical",
  ],
  people: [
    "User", "Users", "UserCircle", "ContactCard",
    "UserPlus", "UserMinus", "UserCheck", "UserX", "UserOff",
    "UserEdit", "UserSettings", "UserLock", "UserSearch",
  ],
  security: [
    "Shield", "ShieldCheck", "ShieldAlert", "ShieldX", "ShieldLock", "ShieldOff",
    "Key", "KeyOff", "Passkey", "Fingerprint", "ScanFace", "Scan", "SecurityCamera",
    "LogIn", "LogOut",
  ],
  settings: [
    "Settings", "Wrench", "Screwdriver", "Terminal", "Bug", "Puzzle",
    "Sun", "Moon", "Lightbulb", "Sparkles",
    "Power", "Plug", "Zap",
  ],
  status: [
    "CircleCheck", "CircleX", "CircleAlert", "CircleInfo", "CircleHelp", "TriangleAlert",
    "CirclePlus", "CircleMinus", "CircleSlash", "CirclePause", "Loader",
    "BadgeCheck", "BadgeAlert",
  ],
  time: [
    "Clock", "Timer", "Hourglass", "AlarmClock", "AlarmOff", "History",
    "Calendar", "CalendarDays", "CalendarRange", "CalendarPlus", "CalendarMinus", "CalendarCheck", "CalendarX", "CalendarClock", "CalendarSearch", "CalendarOff",
  ],
};

const ranks = new Map(
  Object.entries(semanticIconOrder).flatMap(([category, names]) =>
    names.map((name, index) => [`${category}:${name}`, index] as const),
  ),
);

export function orderIconConcepts<T extends { readonly category: string; readonly name: string }>(
  concepts: readonly T[],
): T[] {
  return [...concepts].sort((a, b) => {
    const category = a.category.localeCompare(b.category);
    if (category) return category;
    const rankA = ranks.get(`${a.category}:${a.name}`) ?? Number.MAX_SAFE_INTEGER;
    const rankB = ranks.get(`${b.category}:${b.name}`) ?? Number.MAX_SAFE_INTEGER;
    // New concepts fall back to alphabetical order until their usage family is assigned.
    return rankA - rankB || a.name.localeCompare(b.name);
  });
}

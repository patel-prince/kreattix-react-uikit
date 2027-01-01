import { useEffect, useState } from "react";
import { LuRotateCcw } from "react-icons/lu";
import { Navigate, Route, Routes, useLocation, useNavigate } from "react-router";
import {
  Button,
  ButtonGroup,
  Flex,
  IconButton,
  Stack,
  ThemeProvider,
  VERSION,
} from "@kreattix/react-ui";
import { BoxPage } from "./BoxPage";
import { ButtonGroupPage } from "./ButtonGroupPage";
import { ButtonPage } from "./ButtonPage";
import { AccordionPage } from "./AccordionPage";
import { AlertPage } from "./AlertPage";
import { AvatarPage } from "./AvatarPage";
import { BadgePage } from "./BadgePage";
import { CardPage } from "./CardPage";
import { CheckboxPage } from "./CheckboxPage";
import { ContainerPage } from "./ContainerPage";
import { DividerPage } from "./DividerPage";
import { DisplayPage } from "./DisplayPage";
import { DrawerPage } from "./DrawerPage";
import { FlexPage } from "./FlexPage";
import { FormPage } from "./FormPage";
import { FieldPage } from "./FieldPage";
import { GridPage } from "./GridPage";
import { RowPage } from "./RowPage";
import { HeadingPage } from "./HeadingPage";
import { IconButtonPage } from "./IconButtonPage";
import { InputPage } from "./InputPage";
import { InputPasswordPage } from "./InputPasswordPage";
import { InputOTPPage } from "./InputOTPPage";
import { InputNumberPage } from "./InputNumberPage";
import { LabelPage } from "./LabelPage";
import { MenuPage } from "./MenuPage";
import { ModalPage } from "./ModalPage";
import { ProgressPage } from "./ProgressPage";
import { SelectPage } from "./SelectPage";
import { SpinnerPage } from "./SpinnerPage";
import { StackPage } from "./StackPage";
import { SwitchPage } from "./SwitchPage";
import { TablePage } from "./TablePage";
import { TabsPage } from "./TabsPage";
import { TextareaPage } from "./TextareaPage";
import { ToastPage } from "./ToastPage";
import { TooltipPage } from "./TooltipPage";
import { TextPage } from "./TextPage";
import { IconGuidelinesPage } from "./IconGuidelinesPage";
import { IconsPage } from "./IconsPage";
import { cssTokenToHex } from "./cssTokenToHex";

const GRAY_SCALES = ["slate", "gray", "zinc", "neutral", "stone"] as const;

const RAINBOW_SCALES = [
  "red",
  "volcano",
  "orange",
  "amber",
  "gold",
  "yellow",
  "lime",
  "green",
  "emerald",
  "teal",
  "cyan",
  "sky",
  "blue",
  "geekblue",
  "indigo",
  "violet",
  "purple",
  "fuchsia",
  "magenta",
  "pink",
  "rose",
] as const;

const SHADES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const;

const DOCS_PAGES = [
  { key: "accordion", label: "Accordion", component: AccordionPage },
  { key: "alert", label: "Alert", component: AlertPage },
  { key: "avatar", label: "Avatar", component: AvatarPage },
  { key: "badge", label: "Badge", component: BadgePage },
  { key: "box", label: "Box", component: BoxPage },
  { key: "button", label: "Button", component: ButtonPage },
  { key: "button-group", label: "ButtonGroup", component: ButtonGroupPage },
  { key: "card", label: "Card", component: CardPage },
  { key: "checkbox", label: "Checkbox", component: CheckboxPage },
  { key: "colors", label: "Colors", component: null },
  { key: "container", label: "Container", component: ContainerPage },
  { key: "display", label: "Display", component: DisplayPage },
  { key: "divider", label: "Divider", component: DividerPage },
  { key: "drawer", label: "Drawer", component: DrawerPage },
  { key: "flex", label: "Flex", component: FlexPage },
  { key: "form", label: "Form", component: FormPage },
  { key: "field", label: "Field", component: FieldPage },
  { key: "grid", label: "Grid", component: GridPage },
  { key: "heading", label: "Heading", component: HeadingPage },
  { key: "icon-button", label: "IconButton", component: IconButtonPage },
  { key: "input", label: "Input", component: InputPage },
  { key: "input-password", label: "Input.Password", component: InputPasswordPage },
  { key: "input-otp", label: "Input.OTP", component: InputOTPPage },
  { key: "input-number", label: "Input.Number", component: InputNumberPage },
  { key: "label", label: "Label", component: LabelPage },
  { key: "menu", label: "Menu", component: MenuPage },
  { key: "modal", label: "Modal", component: ModalPage },
  { key: "progress", label: "Progress", component: ProgressPage },
  { key: "row", label: "Row & Col", component: RowPage },
  { key: "select", label: "Select", component: SelectPage },
  { key: "spinner", label: "Spinner", component: SpinnerPage },
  { key: "stack", label: "Stack", component: StackPage },
  { key: "switch", label: "Switch", component: SwitchPage },
  { key: "table", label: "Table", component: TablePage },
  { key: "tabs", label: "Tabs", component: TabsPage },
  { key: "text", label: "Text", component: TextPage },
  { key: "textarea", label: "Textarea", component: TextareaPage },
  { key: "toast", label: "Toast", component: ToastPage },
  { key: "tooltip", label: "Tooltip", component: TooltipPage },
] as const;

export default function App() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const page = pathname.replace(/^\/|\/$/g, "").toLowerCase() || "button";
  const isGuidelines = page === "icon-guidelines";
  const isIcons = page === "icons";
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [showSettings, setShowSettings] = useState(false);
  const [editorScope, setEditorScope] = useState<"global" | "component">("global");
  const [globalTab, setGlobalTab] = useState<"color" | "size" | "style">("color");
  const [primaryColor, setPrimaryColor] = useState<string | undefined>();
  const [successColor, setSuccessColor] = useState<string | undefined>();
  const [warningColor, setWarningColor] = useState<string | undefined>();
  const [dangerColor, setDangerColor] = useState<string | undefined>();
  const [infoColor, setInfoColor] = useState<string | undefined>();
  const [defaultColorHex, setDefaultColorHex] = useState<Record<string, string>>({});
  useEffect(() => {
    const defaults = ["indigo", "green", "amber", "red", "sky"];
    setDefaultColorHex(
      Object.fromEntries(
        defaults.map((family) => [family, cssTokenToHex("--kx-" + family + "-500") ?? "#000000"]),
      ),
    );
  }, []);
  const [globalRadius, setGlobalRadius] = useState(8);
  const [scale, setScale] = useState(1);
  const [btnRadiusOverride, setBtnRadiusOverride] = useState("");
  const [btnWeightOverride, setBtnWeightOverride] = useState("");
  const [copied, setCopied] = useState<string | null>(null);

  const copyToken = (token: string) => {
    navigator.clipboard?.writeText(`var(${token})`);
    setCopied(token);
    setTimeout(() => setCopied(null), 1500);
  };

  const renderScale = (name: string) => (
    <div key={name} style={{ marginBottom: 20 }}>
      <div
        style={{
          fontSize: 13,
          fontWeight: 600,
          textTransform: "capitalize",
          marginBottom: 8,
          color: "var(--kx-text)",
        }}
      >
        {name}
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(11, minmax(0, 1fr))",
          gap: 6,
        }}
      >
        {SHADES.map((shade) => {
          const token = `--kx-${name}-${shade}`;
          return (
            <button
              key={shade}
              type="button"
              data-kx-color-swatch={token}
              aria-label={
                name + " " + shade + (shade === 500 ? " base" : "") + ", copy CSS variable"
              }
              onClick={() => copyToken(token)}
              title={`Click to copy var(${token})`}
              style={{
                background: "transparent",
                border: "none",
                padding: 0,
                cursor: "pointer",
                textAlign: "left",
              }}
            >
              <div
                style={{
                  height: 44,
                  borderRadius: "var(--kx-radius-md)",
                  backgroundColor: `var(${token})`,
                  border: "1px solid var(--kx-border)",
                }}
              />
              <div
                style={{
                  fontSize: 11,
                  marginTop: 4,
                  color: "var(--kx-text-muted)",
                  fontFamily: "var(--kx-font-mono)",
                }}
              >
                {shade}
                {shade === 500 ? " · base" : ""}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <ThemeProvider
      theme={theme}
      fontFamily="'Poppins', sans-serif"
      colors={{
        primary: primaryColor,
        success: successColor,
        warning: warningColor,
        danger: dangerColor,
        info: infoColor,
      }}
      components={{
        Button: {
          radius: btnRadiusOverride || undefined,
          fontWeight: btnWeightOverride || undefined,
          // Keep documentation navigation and accessibility-oriented demos readable.
          // ButtonPage explicitly previews the package default independently of this override.
          defaultProps: { textColor: "auto" },
        },
        IconButton: { defaultProps: { textColor: "auto" } },
        Alert: { defaultProps: { textColor: "auto" } },
      }}
      radius={{
        sm: `${Math.round(globalRadius * 0.66)}px`,
        md: `${globalRadius}px`,
        lg: `${Math.round(globalRadius * 1.33)}px`,
      }}
      scale={scale}
      style={{
        minHeight: "100vh",
        backgroundColor: "var(--kx-bg)",
        color: "var(--kx-text)",
        fontFamily: "var(--kx-font-sans)",
        padding: "16px 40px 32px",
        // Apply foreground and background theme tokens atomically.
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <Flex
          as="header"
          position="sticky"
          top={0}
          zIndex={20}
          bg="body"
          justify="between"
          align="center"
          wrap="wrap"
          gap={2}
          mb={4}
          pt={1}
          pb={2}
          borderBottom
        >
          <div>
            <h1 style={{ fontSize: 20, fontWeight: 700, margin: 0, lineHeight: 1.25 }}>
              @kreattix/react-ui
            </h1>
            <p
              style={{
                fontSize: 12,
                color: "var(--kx-text-muted)",
                margin: "2px 0 0",
                lineHeight: 1.4,
              }}
            >
              v{VERSION} · Enterprise React UI Kit & Design System
            </p>
          </div>
          <Flex align="center" wrap="wrap" gap={2}>
            {copied && (
              <span style={{ fontSize: 12, color: "var(--kx-success)", fontWeight: 600 }}>
                Copied var({copied})
              </span>
            )}
            <Button
              size="sm"
              variant={showSettings ? "solid" : "outline"}
              color={showSettings ? "primary" : "neutral"}
              onClick={() => setShowSettings(!showSettings)}
            >
              Theme Settings
            </Button>
            <Button
              size="sm"
              variant={isIcons ? "solid" : "outline"}
              color={isIcons ? "primary" : "neutral"}
              aria-current={isIcons ? "page" : undefined}
              onClick={() => navigate("/icons")}
            >
              Icons
            </Button>
            <Button
              size="sm"
              variant={isGuidelines ? "solid" : "outline"}
              color={isGuidelines ? "primary" : "neutral"}
              aria-current={isGuidelines ? "page" : undefined}
              onClick={() => navigate("/icon-guidelines")}
            >
              Icon Guidelines
            </Button>

            <Button
              size="sm"
              variant="outline"
              color="neutral"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            >
              {theme === "light" ? "Dark Mode" : "Light Mode"}
            </Button>
          </Flex>
        </Flex>

        <Flex gap={6} align="start" className="kx-docs-layout">
          {!isGuidelines && !isIcons && (
            <Stack
              as="nav"
              className="kx-docs-sidebar"
              gap={1}
              p={3}
              border
              radius="lg"
              bg="surface"
              style={{ width: 200, flexShrink: 0 }}
            >
              {DOCS_PAGES.map(({ key, label }) => (
                <Button
                  key={key}
                  size="sm"
                  fullWidth
                  variant={page === key ? "solid" : "ghost"}
                  color={page === key ? "primary" : "neutral"}
                  aria-current={page === key ? "page" : undefined}
                  onClick={() => navigate("/" + key)}
                  style={{ justifyContent: "flex-start" }}
                >
                  {label}
                </Button>
              ))}
            </Stack>
          )}

          <Flex.Item grow minW={0} className="kx-docs-content">
            {showSettings && (
              <Flex
                position="fixed"
                top={0}
                right={0}
                bottom={0}
                left={0}
                zIndex={50}
                justify="end"
                onClick={() => setShowSettings(false)}
                style={{ backgroundColor: "rgba(0, 0, 0, 0.45)" }}
              >
                <Stack
                  as="aside"
                  bg="body"
                  p={6}
                  h="full"
                  borderLeft
                  shadow="lg"
                  overflowY="auto"
                  gap={4}
                  onClick={(e: React.MouseEvent) => e.stopPropagation()}
                  style={{
                    width: 340,
                    maxWidth: "90vw",
                    fontSize: 13,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingBottom: 12,
                      borderBottom: "1px solid var(--kx-border)",
                      gap: 8,
                    }}
                  >
                    <h2 style={{ fontSize: 16, fontWeight: 600, margin: 0 }}>Theme Editor</h2>
                    <ButtonGroup size="sm" attached>
                      <Button
                        variant={editorScope === "global" ? "solid" : "outline"}
                        color={editorScope === "global" ? "primary" : "neutral"}
                        onClick={() => setEditorScope("global")}
                      >
                        Global
                      </Button>
                      <Button
                        variant={editorScope === "component" ? "solid" : "outline"}
                        color={editorScope === "component" ? "primary" : "neutral"}
                        onClick={() => setEditorScope("component")}
                      >
                        Component
                      </Button>
                    </ButtonGroup>
                  </div>

                  {editorScope === "global" ? (
                    <>
                      <div
                        style={{
                          display: "flex",
                          gap: 8,
                          borderBottom: "1px solid var(--kx-border)",
                          paddingBottom: 8,
                        }}
                      >
                        {(["color", "size", "style"] as const).map((tab) => (
                          <Button
                            key={tab}
                            size="sm"
                            variant={globalTab === tab ? "solid" : "ghost"}
                            color={globalTab === tab ? "primary" : "neutral"}
                            onClick={() => setGlobalTab(tab)}
                          >
                            {tab.charAt(0).toUpperCase() + tab.slice(1)}
                          </Button>
                        ))}
                      </div>

                      {globalTab === "color" && (
                        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                          {[
                            {
                              label: "colorPrimary",
                              value: primaryColor,
                              family: "indigo",
                              set: setPrimaryColor,
                            },
                            {
                              label: "colorSuccess",
                              value: successColor,
                              family: "green",
                              set: setSuccessColor,
                            },
                            {
                              label: "colorWarning",
                              value: warningColor,
                              family: "amber",
                              set: setWarningColor,
                            },
                            {
                              label: "colorDanger",
                              value: dangerColor,
                              family: "red",
                              set: setDangerColor,
                            },
                            {
                              label: "colorInfo",
                              value: infoColor,
                              family: "sky",
                              set: setInfoColor,
                            },
                          ].map((item) => (
                            <div
                              key={item.label}
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                              }}
                            >
                              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                                <span style={{ fontWeight: 500 }}>{item.label}</span>
                                {item.value !== undefined && (
                                  <IconButton
                                    size="sm"
                                    variant="ghost"
                                    color="neutral"
                                    aria-label={`Reset ${item.label}`}
                                    onClick={() => item.set(undefined)}
                                    icon={<LuRotateCcw size={12} />}
                                  />
                                )}
                              </div>
                              <label
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 8,
                                  padding: "4px 8px",
                                  borderRadius: 6,
                                  border: "1px solid var(--kx-border)",
                                  background: "var(--kx-surface)",
                                  cursor: "pointer",
                                }}
                              >
                                <input
                                  type="color"
                                  aria-label={item.label}
                                  value={item.value ?? defaultColorHex[item.family] ?? "#000000"}
                                  onChange={(e) => item.set(e.target.value)}
                                  style={{
                                    width: 24,
                                    height: 20,
                                    border: "none",
                                    padding: 0,
                                    background: "transparent",
                                    cursor: "pointer",
                                  }}
                                />
                                <span style={{ fontFamily: "var(--kx-font-mono)", fontSize: 12 }}>
                                  {item.value ?? defaultColorHex[item.family] ?? "Default"}
                                </span>
                              </label>
                            </div>
                          ))}
                        </div>
                      )}

                      {globalTab === "size" && (
                        <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                            <span>Global Scale</span>
                            {scale !== 1 && (
                              <Button
                                size="sm"
                                variant="ghost"
                                color="neutral"
                                title="Reset Global Scale"
                                onClick={() => setScale(1)}
                                icon={<LuRotateCcw size={12} />}
                              />
                            )}
                          </div>
                          <select
                            value={scale}
                            onChange={(e) => setScale(Number(e.target.value))}
                            style={{
                              padding: "6px 8px",
                              borderRadius: 6,
                              border: "1px solid var(--kx-border)",
                              background: "var(--kx-surface)",
                            }}
                          >
                            <option value={0.85}>Compact (0.85x)</option>
                            <option value={1}>Default (1x)</option>
                            <option value={1.15}>Large (1.15x)</option>
                          </select>
                        </label>
                      )}

                      {globalTab === "style" && (
                        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                            }}
                          >
                            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                              <span style={{ fontWeight: 500 }}>borderRadius</span>
                              {globalRadius !== 6 && (
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  color="neutral"
                                  title="Reset borderRadius"
                                  onClick={() => setGlobalRadius(6)}
                                  icon={<LuRotateCcw size={12} />}
                                />
                              )}
                            </div>
                            <span style={{ fontSize: 12, color: "var(--kx-text-muted)" }}>
                              {globalRadius}px
                            </span>
                          </div>
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <input
                              type="range"
                              min={0}
                              max={16}
                              value={globalRadius}
                              onChange={(e) => setGlobalRadius(Number(e.target.value))}
                              style={{ flex: 1, cursor: "pointer" }}
                            />
                            <input
                              type="number"
                              min={0}
                              max={16}
                              value={globalRadius}
                              onChange={(e) =>
                                setGlobalRadius(
                                  Math.min(16, Math.max(0, Number(e.target.value) || 0)),
                                )
                              }
                              style={{
                                width: 56,
                                padding: "4px 6px",
                                borderRadius: 6,
                                border: "1px solid var(--kx-border)",
                                background: "var(--kx-surface)",
                                textAlign: "center",
                              }}
                            />
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                      <div style={{ fontWeight: 600 }}>Button Overrides</div>
                      <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                          <span>Button Radius</span>
                          {btnRadiusOverride !== "" && (
                            <Button
                              size="sm"
                              variant="ghost"
                              color="neutral"
                              title="Reset Button Radius"
                              onClick={() => setBtnRadiusOverride("")}
                              icon={<LuRotateCcw size={12} />}
                            />
                          )}
                        </div>
                        <select
                          value={btnRadiusOverride}
                          onChange={(e) => setBtnRadiusOverride(e.target.value)}
                          style={{
                            padding: "6px 8px",
                            borderRadius: 6,
                            border: "1px solid var(--kx-border)",
                            background: "var(--kx-surface)",
                          }}
                        >
                          <option value="">Inherit Global</option>
                          <option value="0px">None (0px)</option>
                          <option value="0.25rem">Small (4px)</option>
                          <option value="0.5rem">Large (8px)</option>
                          <option value="9999px">Pill (9999px)</option>
                        </select>
                      </label>
                      <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                          <span>Button Font Weight</span>
                          {btnWeightOverride !== "" && (
                            <Button
                              size="sm"
                              variant="ghost"
                              color="neutral"
                              title="Reset Button Font Weight"
                              onClick={() => setBtnWeightOverride("")}
                              icon={<LuRotateCcw size={12} />}
                            />
                          )}
                        </div>
                        <select
                          value={btnWeightOverride}
                          onChange={(e) => setBtnWeightOverride(e.target.value)}
                          style={{
                            padding: "6px 8px",
                            borderRadius: 6,
                            border: "1px solid var(--kx-border)",
                            background: "var(--kx-surface)",
                          }}
                        >
                          <option value="">Inherit (500)</option>
                          <option value="400">Regular (400)</option>
                          <option value="600">Semibold (600)</option>
                          <option value="700">Bold (700)</option>
                        </select>
                      </label>
                    </div>
                  )}

                  <div style={{ marginTop: "auto", paddingTop: 12, display: "flex", gap: 8 }}>
                    <Button
                      fullWidth
                      variant="outline"
                      color="neutral"
                      onClick={() => {
                        setPrimaryColor(undefined);
                        setSuccessColor(undefined);
                        setWarningColor(undefined);
                        setDangerColor(undefined);
                        setInfoColor(undefined);
                        setGlobalRadius(6);
                        setScale(1);
                        setBtnRadiusOverride("");
                        setBtnWeightOverride("");
                      }}
                    >
                      Reset
                    </Button>
                    <Button
                      fullWidth
                      variant="solid"
                      color="primary"
                      onClick={() => setShowSettings(false)}
                    >
                      Done
                    </Button>
                  </div>
                </Stack>
              </Flex>
            )}

            <Routes>
              <Route path="/" element={<ButtonPage />} />
              <Route path="/icon-guidelines" element={<IconGuidelinesPage />} />
              <Route path="/icons" element={<IconsPage />} />
              {DOCS_PAGES.map(({ key, component: Component }) => (
                <Route
                  key={key}
                  path={"/" + key}
                  element={
                    Component ? (
                      <Component />
                    ) : (
                      <>
                        <section style={{ marginBottom: 40 }} data-kx-color-group="gray">
                          <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>
                            Gray Scales (5)
                          </h2>
                          {GRAY_SCALES.map(renderScale)}
                        </section>

                        <section data-kx-color-group="chromatic">
                          <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>
                            Rainbow Scales ({RAINBOW_SCALES.length})
                          </h2>
                          <p
                            style={{
                              fontSize: 13,
                              color: "var(--kx-text-muted)",
                              margin: "0 0 20px",
                            }}
                          >
                            The 500 shade is the source of truth: 17 bases follow the exact{" "}
                            <a
                              href="https://tailwindcss.com/docs/colors"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Tailwind v4.3 color palette
                            </a>{" "}
                            in OKLCH; Volcano, Gold, Geekblue and Magenta are original Kreattix
                            colors. Lighter and darker shades use our existing white/black mix
                            ratios. Click a swatch to copy its CSS variable.
                          </p>
                          {RAINBOW_SCALES.map(renderScale)}
                        </section>
                      </>
                    )
                  }
                />
              ))}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Flex.Item>
        </Flex>
      </div>
    </ThemeProvider>
  );
}

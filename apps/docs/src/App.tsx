import { useState } from "react";
import { LuRotateCcw } from "react-icons/lu";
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
import { GridPage } from "./GridPage";
import { RowPage } from "./RowPage";
import { HeadingPage } from "./HeadingPage";
import { IconButtonPage } from "./IconButtonPage";
import { InputPage } from "./InputPage";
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

export default function App() {
  const [page, setPage] = useState<
    | "button"
    | "icon-button"
    | "button-group"
    | "box"
    | "flex"
    | "stack"
    | "grid"
    | "row"
    | "container"
    | "divider"
    | "display"
    | "drawer"
    | "text"
    | "heading"
    | "input"
    | "label"
    | "menu"
    | "modal"
    | "progress"
    | "textarea"
    | "toast"
    | "tooltip"
    | "select"
    | "checkbox"
    | "switch"
    | "table"
    | "tabs"
    | "form"
    | "spinner"
    | "accordion"
    | "alert"
    | "avatar"
    | "badge"
    | "card"
    | "colors"
  >("button");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [showSettings, setShowSettings] = useState(false);
  const [editorScope, setEditorScope] = useState<"global" | "component">("global");
  const [globalTab, setGlobalTab] = useState<"color" | "size" | "style">("color");
  const [primaryColor, setPrimaryColor] = useState("#6366f1");
  const [successColor, setSuccessColor] = useState("#22c55e");
  const [warningColor, setWarningColor] = useState("#f59e0b");
  const [dangerColor, setDangerColor] = useState("#ef4444");
  const [infoColor, setInfoColor] = useState("#0ea5e9");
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
        transition: "background-color 150ms, color 150ms",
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
          <Flex align="center" gap={3}>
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
              variant="outline"
              color="neutral"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            >
              {theme === "light" ? "Dark Mode" : "Light Mode"}
            </Button>
          </Flex>
        </Flex>

        <Flex gap={6} align="start">
          <Stack
            as="nav"
            gap={1}
            p={3}
            border
            radius="lg"
            bg="surface"
            position="sticky"
            style={{ width: 200, flexShrink: 0, top: 88 }}
          >
            {(
              [
                ["accordion", "Accordion"],
                ["alert", "Alert"],
                ["avatar", "Avatar"],
                ["badge", "Badge"],
                ["box", "Box"],
                ["button", "Button"],
                ["button-group", "ButtonGroup"],
                ["card", "Card"],
                ["checkbox", "Checkbox"],
                ["colors", "Colors"],
                ["container", "Container"],
                ["display", "Display"],
                ["divider", "Divider"],
                ["drawer", "Drawer"],
                ["flex", "Flex"],
                ["form", "Form"],
                ["grid", "Grid"],
                ["heading", "Heading"],
                ["icon-button", "IconButton"],
                ["input", "Input"],
                ["label", "Label"],
                ["menu", "Menu"],
                ["modal", "Modal"],
                ["progress", "Progress"],
                ["row", "Row & Col"],
                ["select", "Select"],
                ["spinner", "Spinner"],
                ["stack", "Stack"],
                ["switch", "Switch"],
                ["table", "Table"],
                ["tabs", "Tabs"],
                ["text", "Text"],
                ["textarea", "Textarea"],
                ["toast", "Toast"],
                ["tooltip", "Tooltip"],
              ] as const
            ).map(([key, label]) => (
              <Button
                key={key}
                size="sm"
                fullWidth
                variant={page === key ? "solid" : "ghost"}
                color={page === key ? "primary" : "neutral"}
                onClick={() => setPage(key)}
                style={{ justifyContent: "flex-start" }}
              >
                {label}
              </Button>
            ))}
          </Stack>

          <Flex.Item grow minW={0}>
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
                              def: "#6366f1",
                              set: setPrimaryColor,
                            },
                            {
                              label: "colorSuccess",
                              value: successColor,
                              def: "#22c55e",
                              set: setSuccessColor,
                            },
                            {
                              label: "colorWarning",
                              value: warningColor,
                              def: "#f59e0b",
                              set: setWarningColor,
                            },
                            {
                              label: "colorDanger",
                              value: dangerColor,
                              def: "#ef4444",
                              set: setDangerColor,
                            },
                            {
                              label: "colorInfo",
                              value: infoColor,
                              def: "#0ea5e9",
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
                                {item.value !== item.def && (
                                  <IconButton
                                    size="sm"
                                    variant="ghost"
                                    color="neutral"
                                    aria-label={`Reset ${item.label}`}
                                    onClick={() => item.set(item.def)}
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
                                  value={item.value}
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
                                  {item.value}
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
                        setPrimaryColor("#6366f1");
                        setSuccessColor("#22c55e");
                        setWarningColor("#f59e0b");
                        setDangerColor("#ef4444");
                        setInfoColor("#0ea5e9");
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

            {page === "button" ? (
              <ButtonPage />
            ) : page === "icon-button" ? (
              <IconButtonPage />
            ) : page === "button-group" ? (
              <ButtonGroupPage />
            ) : page === "box" ? (
              <BoxPage />
            ) : page === "flex" ? (
              <FlexPage />
            ) : page === "stack" ? (
              <StackPage />
            ) : page === "grid" ? (
              <GridPage />
            ) : page === "row" ? (
              <RowPage />
            ) : page === "container" ? (
              <ContainerPage />
            ) : page === "divider" ? (
              <DividerPage />
            ) : page === "drawer" ? (
              <DrawerPage />
            ) : page === "text" ? (
              <TextPage />
            ) : page === "display" ? (
              <DisplayPage />
            ) : page === "heading" ? (
              <HeadingPage />
            ) : page === "input" ? (
              <InputPage />
            ) : page === "label" ? (
              <LabelPage />
            ) : page === "menu" ? (
              <MenuPage />
            ) : page === "modal" ? (
              <ModalPage />
            ) : page === "progress" ? (
              <ProgressPage />
            ) : page === "textarea" ? (
              <TextareaPage />
            ) : page === "toast" ? (
              <ToastPage />
            ) : page === "tooltip" ? (
              <TooltipPage />
            ) : page === "select" ? (
              <SelectPage />
            ) : page === "checkbox" ? (
              <CheckboxPage />
            ) : page === "switch" ? (
              <SwitchPage />
            ) : page === "table" ? (
              <TablePage />
            ) : page === "tabs" ? (
              <TabsPage />
            ) : page === "form" ? (
              <FormPage />
            ) : page === "spinner" ? (
              <SpinnerPage />
            ) : page === "accordion" ? (
              <AccordionPage />
            ) : page === "alert" ? (
              <AlertPage />
            ) : page === "avatar" ? (
              <AvatarPage />
            ) : page === "badge" ? (
              <BadgePage />
            ) : page === "card" ? (
              <CardPage />
            ) : (
              <>
                <section style={{ marginBottom: 40 }}>
                  <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>
                    Gray Scales (5)
                  </h2>
                  {GRAY_SCALES.map(renderScale)}
                </section>

                <section>
                  <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>
                    Rainbow Scales ({RAINBOW_SCALES.length})
                  </h2>
                  {RAINBOW_SCALES.map(renderScale)}
                </section>
              </>
            )}
          </Flex.Item>
        </Flex>
      </div>
    </ThemeProvider>
  );
}

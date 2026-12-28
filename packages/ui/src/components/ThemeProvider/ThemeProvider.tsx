import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { omitUndefined } from "../../utils/style";
import type { AccordionOwnProps } from "../Accordion";
import type { AlertColor, AlertOwnProps } from "../Alert";
import type { AvatarOwnProps } from "../Avatar";
import type { BadgeOwnProps } from "../Badge";
import type { BoxOwnProps } from "../Box";
import type { ButtonGroupOwnProps } from "../ButtonGroup";
import type { CardOwnProps } from "../Card";
import type {
  ButtonColor,
  ButtonIconPosition,
  ButtonRadius,
  ButtonShape,
  ButtonSize,
  ButtonTextColor,
  ButtonVariant,
} from "../Button";
import type { CheckboxOwnProps } from "../Checkbox";
import type { ContainerOwnProps } from "../Container";
import type { DividerOwnProps } from "../Divider";
import type { DrawerOwnProps } from "../Drawer";
import type { FlexOwnProps } from "../Flex";
import type { FormOwnProps } from "../Form";
import type { GridOwnProps } from "../Grid";
import type { RowOwnProps } from "../Row";
import type { ColOwnProps } from "../Col";
import type { HeadingOwnProps } from "../Heading";
import type { DisplayOwnProps } from "../Display";
import type { InputOwnProps } from "../Input";
import type { LabelOwnProps } from "../Label";
import type { MenuContentProps } from "../Menu";
import type { ModalOwnProps } from "../Modal";
import type { ProgressOwnProps } from "../Progress";
import type { SelectOwnProps } from "../Select";
import type { SpinnerOwnProps } from "../Spinner";
import type { StackOwnProps } from "../Stack";
import type { SwitchOwnProps } from "../Switch";
import type { TableOwnProps } from "../Table";
import type { TabsOwnProps } from "../Tabs";
import type { TextOwnProps } from "../Text";
import type { TextareaOwnProps } from "../Textarea";
import type { TooltipOwnProps } from "../Tooltip";

export type ThemeMode = "light" | "dark";

export interface ThemeColors {
  primary?: string;
  success?: string;
  warning?: string;
  danger?: string;
  info?: string;
}

export interface ThemeRadius {
  sm?: string;
  md?: string;
  lg?: string;
}

export interface ThemeFontSize {
  xs?: string;
  sm?: string;
  md?: string;
  lg?: string;
}

export interface ThemeComponents {
  Button?: {
    radius?: string;
    fontWeight?: string;
    defaultProps?: {
      variant?: ButtonVariant;
      color?: ButtonColor;
      size?: ButtonSize;
      textColor?: ButtonTextColor;
      radius?: ButtonRadius;
      shape?: ButtonShape;
      iconPosition?: ButtonIconPosition;
      disabled?: boolean;
    };
  };
  IconButton?: {
    defaultProps?: {
      variant?: ButtonVariant;
      color?: ButtonColor;
      size?: ButtonSize;
      textColor?: ButtonTextColor;
      radius?: ButtonRadius;
      shape?: ButtonShape;
      disabled?: boolean;
    };
  };
  ButtonGroup?: {
    defaultProps?: Partial<ButtonGroupOwnProps>;
  };
  Accordion?: {
    defaultProps?: Partial<AccordionOwnProps>;
  };
  Alert?: {
    defaultProps?: Partial<AlertOwnProps>;
    icons?: Partial<Record<AlertColor, ReactNode>>;
  };
  Avatar?: {
    defaultProps?: Partial<AvatarOwnProps>;
    /** Fallback icon used when there is no image, name or fallback content. */
    fallbackIcon?: ReactNode;
  };
  Badge?: {
    defaultProps?: Partial<BadgeOwnProps>;
  };
  Box?: {
    defaultProps?: Partial<BoxOwnProps>;
  };
  Card?: {
    defaultProps?: Partial<CardOwnProps>;
  };
  Checkbox?: {
    defaultProps?: Partial<CheckboxOwnProps>;
  };
  Container?: {
    defaultProps?: Partial<ContainerOwnProps>;
  };
  Divider?: {
    defaultProps?: Partial<DividerOwnProps>;
  };
  Drawer?: {
    defaultProps?: Partial<DrawerOwnProps>;
  };
  Flex?: {
    defaultProps?: Partial<FlexOwnProps>;
  };
  Form?: {
    defaultProps?: Partial<FormOwnProps>;
  };
  Grid?: {
    defaultProps?: Partial<GridOwnProps>;
  };
  Row?: { defaultProps?: Partial<RowOwnProps> };
  Col?: { defaultProps?: Partial<ColOwnProps> };
  Display?: { defaultProps?: Partial<DisplayOwnProps> };
  Heading?: {
    defaultProps?: Partial<HeadingOwnProps>;
  };
  Input?: {
    defaultProps?: Partial<InputOwnProps>;
  };
  Label?: {
    defaultProps?: Partial<LabelOwnProps>;
  };
  Menu?: {
    defaultProps?: Partial<MenuContentProps>;
  };
  Modal?: {
    defaultProps?: Partial<ModalOwnProps>;
  };
  Progress?: {
    defaultProps?: Partial<ProgressOwnProps>;
  };
  Select?: {
    defaultProps?: Partial<SelectOwnProps>;
  };
  Spinner?: {
    defaultProps?: Partial<SpinnerOwnProps>;
  };
  Stack?: {
    defaultProps?: Partial<StackOwnProps>;
  };
  Switch?: {
    defaultProps?: Partial<SwitchOwnProps>;
  };
  Table?: {
    defaultProps?: Partial<TableOwnProps>;
  };
  Tabs?: {
    defaultProps?: Partial<TabsOwnProps>;
  };
  Text?: {
    defaultProps?: Partial<TextOwnProps>;
  };
  Textarea?: {
    defaultProps?: Partial<TextareaOwnProps>;
  };
  Tooltip?: {
    defaultProps?: Partial<TooltipOwnProps>;
  };
}

export interface ThemeProviderProps {
  theme?: ThemeMode;
  colors?: ThemeColors;
  radius?: ThemeRadius;
  fontFamily?: string;
  fontSize?: ThemeFontSize;
  spacing?: number;
  scale?: number;
  /** Pixel unit for Box sizing steps 0–10. Defaults to the shared 8px token. */
  sizeUnit?: number;
  components?: ThemeComponents;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export interface ThemeContextValue {
  theme: ThemeMode;
  colors?: ThemeColors;
  sizeUnit?: number;
  components?: ThemeComponents;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "light",
});

// Portals render in a body-level host that copies the provider theme.
// A body child keeps portals out of app stacking and clipping contexts,
// and each provider still gets its own theme.
const PortalContainerContext = createContext<HTMLElement | null>(null);

export function useTheme(): ThemeContextValue {
  return useContext(ThemeContext);
}

export function usePortalContainer(): HTMLElement | null {
  return useContext(PortalContainerContext);
}

function syncPortalHost(host: HTMLElement, theme: ThemeMode, style: CSSProperties) {
  host.setAttribute("data-theme", theme);
  host.removeAttribute("style");
  for (const [key, value] of Object.entries(style)) {
    if (key.startsWith("--") && value !== undefined) {
      host.style.setProperty(key, String(value));
    }
  }
}

export function useComponentProps<
  K extends keyof ThemeComponents,
  P extends object,
  D extends Partial<P>,
>(
  componentName: K,
  props: P,
  fallbackDefaults: D,
): Omit<P, keyof D> & { [Key in keyof D]-?: NonNullable<D[Key]> } {
  const { components } = useTheme();
  const themeDefaults = (components?.[componentName] as { defaultProps?: Partial<P> } | undefined)
    ?.defaultProps;

  const definedProps: Partial<P> = {};
  for (const key in props) {
    if (props[key] !== undefined) {
      definedProps[key] = props[key];
    }
  }

  return {
    ...fallbackDefaults,
    ...(themeDefaults ? omitUndefined(themeDefaults) : undefined),
    ...definedProps,
  } as unknown as Omit<P, keyof D> & { [Key in keyof D]-?: NonNullable<D[Key]> };
}

export interface ComponentDefaultsProviderProps {
  components?: ThemeComponents;
  children: ReactNode;
}

/**
 * Add component defaults for a subtree without adding a wrapper element.
 * Defaults merge with the parent theme, and explicit props on a child still win.
 */
export function ComponentDefaultsProvider({
  components: overrides,
  children,
}: ComponentDefaultsProviderProps) {
  const parent = useContext(ThemeContext);
  const value = useMemo<ThemeContextValue>(() => {
    if (!overrides) return parent;
    const components: ThemeComponents = { ...parent.components };
    for (const name of Object.keys(overrides) as (keyof ThemeComponents)[]) {
      const base = components[name] as { defaultProps?: object } | undefined;
      const next = overrides[name] as { defaultProps?: object } | undefined;
      if (base === undefined && next === undefined) continue;
      (components as Record<string, unknown>)[name] = {
        ...base,
        ...next,
        defaultProps: {
          ...base?.defaultProps,
          ...(next?.defaultProps
            ? omitUndefined(next.defaultProps as Record<string, unknown>)
            : undefined),
        },
      };
    }
    return { ...parent, components };
  }, [parent, overrides]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function ThemeProvider({
  theme = "light",
  colors,
  radius,
  fontFamily,
  fontSize,
  spacing,
  scale,
  sizeUnit,
  components,
  children,
  className,
  style,
}: ThemeProviderProps) {
  const parent = useContext(ThemeContext);
  const resolvedSizeUnit =
    sizeUnit !== undefined && Number.isFinite(sizeUnit) && sizeUnit > 0
      ? sizeUnit
      : parent.sizeUnit;
  const themeVars = useMemo(() => {
    const effectiveSpace = scale ?? spacing;
    const cssVars: Record<string, string | undefined> = {
      "--kx-primary": colors?.primary,
      "--kx-success": colors?.success,
      "--kx-warning": colors?.warning,
      "--kx-danger": colors?.danger,
      "--kx-info": colors?.info,
      "--kx-radius-sm": radius?.sm,
      "--kx-radius-md": radius?.md,
      "--kx-radius-lg": radius?.lg,
      "--kx-font-sans": fontFamily,
      "--kx-scale": scale !== undefined ? String(scale) : undefined,
      "--kx-size-unit": resolvedSizeUnit !== undefined ? `${resolvedSizeUnit}px` : undefined,
      "--kx-text-xs": fontSize?.xs ?? (scale !== undefined ? `${0.75 * scale}rem` : undefined),
      "--kx-text-sm": fontSize?.sm ?? (scale !== undefined ? `${0.875 * scale}rem` : undefined),
      "--kx-text-md": fontSize?.md ?? (scale !== undefined ? `${1 * scale}rem` : undefined),
      "--kx-text-lg": fontSize?.lg ?? (scale !== undefined ? `${1.125 * scale}rem` : undefined),
      ...(effectiveSpace !== undefined
        ? {
            "--kx-space-1": `${0.25 * effectiveSpace}rem`,
            "--kx-space-2": `${0.5 * effectiveSpace}rem`,
            "--kx-space-3": `${0.75 * effectiveSpace}rem`,
            "--kx-space-4": `${1 * effectiveSpace}rem`,
            "--kx-space-5": `${1.25 * effectiveSpace}rem`,
            "--kx-space-6": `${1.5 * effectiveSpace}rem`,
            "--kx-space-8": `${2 * effectiveSpace}rem`,
            "--kx-space-10": `${2.5 * effectiveSpace}rem`,
            "--kx-space-12": `${3 * effectiveSpace}rem`,
          }
        : {}),
      "--kx-btn-radius": components?.Button?.radius,
      "--kx-btn-font-weight": components?.Button?.fontWeight,
    };

    return omitUndefined(cssVars) as CSSProperties;
  }, [colors, radius, fontFamily, fontSize, spacing, scale, resolvedSizeUnit, components]);

  const [portalContainer, setPortalContainer] = useState<HTMLDivElement | null>(null);
  const portalHostRef = useRef<HTMLDivElement | null>(null);
  const mergedStyle = useMemo(() => ({ ...themeVars, ...style }), [themeVars, style]);
  const contextValue = useMemo(
    () => ({ theme, colors, components, sizeUnit: resolvedSizeUnit }),
    [theme, colors, components, resolvedSizeUnit],
  );

  useEffect(() => {
    let host = portalHostRef.current;
    if (!host) {
      host = document.createElement("div");
      host.setAttribute("data-kx-portal-host", "");
      portalHostRef.current = host;
      document.body.appendChild(host);
      setPortalContainer(host);
    }
    syncPortalHost(host, theme, mergedStyle);
  }, [theme, mergedStyle]);

  useEffect(
    () => () => {
      portalHostRef.current?.remove();
      portalHostRef.current = null;
    },
    [],
  );

  return (
    <ThemeContext.Provider value={contextValue}>
      <PortalContainerContext.Provider value={portalContainer}>
        <div data-theme={theme} className={className} style={mergedStyle}>
          {children}
        </div>
      </PortalContainerContext.Provider>
    </ThemeContext.Provider>
  );
}

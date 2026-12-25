import { Row, Col, type RowOwnProps, type ColOwnProps } from "@kreattix/react-ui";
import { LayoutPlayground, type PlaygroundGroup, type PlaygroundState } from "./LayoutPlayground";
import { ROW_ALIGNS, ROW_JUSTIFIES, ROW_GUTTERS, COL_SPANS, COL_OFFSETS } from "./RowColExamples";

const GROUPS: readonly PlaygroundGroup[] = [
  {
    label: "Row",
    fields: [
      { key: "columns", options: [12, 24] },
      { key: "gutter", options: ROW_GUTTERS },
      { key: "align", options: ROW_ALIGNS },
      { key: "justify", options: ROW_JUSTIFIES },
    ],
  },
  {
    label: "Col",
    item: true,
    fields: [
      { key: "span", options: COL_SPANS },
      { key: "offset", options: COL_OFFSETS },
      { key: "order", numeric: true },
    ],
  },
];
const DEFAULTS: PlaygroundState = { columns: 12, gutter: 3 };
const ITEM_DEFAULTS: PlaygroundState = { span: 6 };
const LABELS = ["A", "B", "C"];
export function RowColPlayground() {
  return (
    <LayoutPlayground
      name="Row"
      groups={GROUPS}
      defaults={DEFAULTS}
      itemDefaults={ITEM_DEFAULTS}
      labels={LABELS}
      description="Switch between 12 and 24 columns or set breakpoint-specific values. Col B is configurable; resize the browser to see responsive layouts."
      formatCode={(root, item) =>
        [
          'import { Row, Col } from "@kreattix/react-ui";',
          "",
          "<Row" +
            (root ? " " + root : "") +
            ' bg="surface" border radius="md" p={2} style={{ minHeight: 160 }}>',
          '  <Col span={3} bg="primary-subtle" border radius="xs" p={2}>A</Col>',
          "  <Col" +
            (item ? " " + item : "") +
            ' bg="primary-subtle" border radius="xs" p={2}>B</Col>',
          '  <Col span={3} bg="primary-subtle" border radius="xs" p={2}>C</Col>',
          "</Row>",
        ].join("\n")
      }
      renderPreview={(root, item) => (
        <Row
          {...(root as RowOwnProps)}
          bg="surface"
          border
          radius="md"
          p={2}
          style={{ minHeight: 160 }}
          data-testid="row-playground-preview"
        >
          {LABELS.map((label) => (
            <Col
              key={label}
              {...(label === "B" ? (item as ColOwnProps) : { span: 3 })}
              bg="primary-subtle"
              border
              radius="xs"
              p={2}
              data-col={label}
            >
              {label}
            </Col>
          ))}
        </Row>
      )}
    />
  );
}

import { useId } from 'react';
import type { Metrics, Point } from '../physics/expansionModels';
import { rad } from '../physics/models';
import type { ExpansionSpec, ModelId } from './expansionSpecs';
import { formatNumber, labPresentation } from './expansionLabels';

const colors = ['#42d6c5', '#f5ac69', '#a8a2ff'];
const teal = colors[0];
const grid = '#42536b';
const white = '#e8edf5';
const chartSize = 420;

function tickLabel(value: number) {
  if (Math.abs(value) < 1e-11) return '0';
  if (Math.abs(value) >= 10000 || Math.abs(value) < 0.01)
    return value.toExponential(1);
  return Number(value.toPrecision(3)).toString();
}

const ticks = (low: number, high: number) =>
  Array.from({ length: 5 }, (_, index) => low + ((high - low) * index) / 4);

type CartesianProps = {
  data: Point[];
  keys: string[];
  xLabel?: string;
  yLabel: string;
  names?: Record<string, string>;
  mark?: number;
  categories?: string[];
  logX?: boolean;
  stems?: boolean;
  dashed?: boolean;
  overlap?: boolean;
};

function Cartesian({
  data,
  keys,
  xLabel,
  yLabel,
  names,
  mark,
  categories,
  logX,
  stems,
  dashed,
  overlap,
}: CartesianProps) {
  const left = 64,
    right = 396,
    top = 20,
    bottom = 166;
  const xValues = data.map((point) => point.x);
  const yValues = data
    .flatMap((point) => keys.map((key) => point[key]))
    .filter((value) => typeof value === 'number');
  const bars = categories !== undefined;
  const minX = bars || stems ? 0 : Math.min(...xValues);
  const maxX = bars ? categories.length : stems ? 6000 : Math.max(...xValues);
  const minY = bars || stems ? Math.min(0, ...yValues) : Math.min(...yValues);
  const maxY = stems
    ? 1
    : bars
      ? Math.max(0, ...yValues)
      : Math.max(...yValues);
  const padding = Math.abs(minY || 1) * 0.1;
  const low = minY === maxY ? minY - padding : minY;
  const high = minY === maxY ? maxY + padding : maxY;
  const transform = (value: number) => (logX ? Math.log10(value) : value);
  const x = (value: number) =>
    left +
    ((right - left) * (transform(value) - transform(minX))) /
      (transform(maxX) - transform(minX) || 1);
  const y = (value: number) =>
    bottom - ((bottom - top) * (value - low)) / (high - low);
  const xTicks = bars
    ? categories.map((_, index) => index + 0.5)
    : logX
      ? [1, 10, 100, 1000]
      : ticks(minX, maxX);
  const label = xLabel ? `${yLabel} versus ${xLabel}` : `${yLabel} by category`;
  const plottedMarker = mark !== undefined && mark >= minX && mark <= maxX;

  return (
    <>
      <p className="chart-y-label">{yLabel}</p>
      <svg
        viewBox={`0 0 ${chartSize} ${bars ? 197 : 220}`}
        role="img"
        aria-label={label}
      >
        {ticks(low, high).map((value) => (
          <g key={value}>
            <line
              x1={left}
              x2={right}
              y1={y(value)}
              y2={y(value)}
              stroke={grid}
            />
            <text x={left - 7} y={y(value) + 3} textAnchor="end">
              {tickLabel(value)}
            </text>
          </g>
        ))}
        {xTicks.map((value, index) => (
          <text
            className={bars ? 'plot-category' : undefined}
            key={value}
            x={x(value)}
            y={bottom + 17}
            textAnchor="middle"
          >
            {bars ? categories[index] : tickLabel(value)}
          </text>
        ))}
        {xLabel && (
          <text x={(left + right) / 2} y={215} textAnchor="middle">
            {xLabel}
          </text>
        )}
        {plottedMarker && (
          <line
            x1={x(mark)}
            x2={x(mark)}
            y1={top}
            y2={bottom}
            stroke={white}
            strokeDasharray="4 3"
          />
        )}
        {keys.map((key, index) => {
          const color = colors[index % colors.length];
          if (bars || stems) {
            const group = (right - left) / (bars ? categories.length : 1);
            const width = (0.68 * group) / keys.length;
            return (
              <g key={key}>
                {data.map((point, i) => {
                  const value = point[key];
                  if (value === null) return null;
                  if (stems)
                    return (
                      <g key={i}>
                        <line
                          x1={x(point.x)}
                          x2={x(point.x)}
                          y1={y(0)}
                          y2={y(value)}
                          stroke={color}
                          strokeWidth="2"
                        />
                        <circle
                          cx={x(point.x)}
                          cy={y(value)}
                          r="3"
                          fill={color}
                        />
                      </g>
                    );
                  const barX =
                    x(point.x + 0.5) + width * (index - keys.length / 2);
                  return (
                    <g key={i}>
                      <rect
                        x={barX + 1}
                        y={Math.min(y(0), y(value))}
                        width={width - 2}
                        height={Math.abs(y(0) - y(value))}
                        fill={
                          keys.length === 1 && categories?.length === 3
                            ? colors[i]
                            : color
                        }
                      />
                      <text
                        x={barX + width / 2}
                        y={
                          value >= 0
                            ? Math.max(12, y(value) - 4)
                            : Math.min(bottom - 3, y(value) + 11)
                        }
                        textAnchor="middle"
                      >
                        {tickLabel(value)}
                      </text>
                    </g>
                  );
                })}
              </g>
            );
          }
          // A null sample breaks the trace instead of being treated as a zero.
          let penDown = false;
          const path = data
            .map((point) => {
              const value = point[key];
              if (value === null) {
                penDown = false;
                return '';
              }
              const segment = `${penDown ? 'L' : 'M'}${x(point.x)},${y(value)}`;
              penDown = true;
              return segment;
            })
            .join(' ');
          return (
            <g key={key}>
              <path
                d={path}
                fill="none"
                stroke={color}
                strokeWidth={overlap && index === 0 ? 4 : 2}
                strokeDasharray={dashed || index > 0 ? '5 3' : undefined}
              />
              {data.length <= 5 &&
                data.map(
                  (point) =>
                    point[key] !== null && (
                      <circle
                        key={point.x}
                        cx={x(point.x)}
                        cy={y(point[key])}
                        r="3"
                        fill={color}
                      />
                    ),
                )}
            </g>
          );
        })}
      </svg>
      {(names || plottedMarker) && (
        <div className="legend">
          {names &&
            keys.map((key, index) => (
              <span key={key} style={{ color: colors[index % colors.length] }}>
                {names[key]}
              </span>
            ))}
          {plottedMarker && <span>┊ Selected point</span>}
        </div>
      )}
    </>
  );
}

function Polar({
  data,
  radialLabel,
  target,
}: {
  data: Point[];
  radialLabel: string;
  target?: number;
}) {
  const centerX = 210,
    centerY = 137,
    radius = 103;
  const key = Object.keys(data[0]).find((key) => key !== 'x')!;
  const max =
    key === 'EIRP_mW' ? Math.max(...data.map((point) => point[key] ?? 0)) : 1;
  const polarPoint = (angle: number, intensity: number) =>
    [
      centerX + ((radius * intensity) / max) * Math.sin(rad(angle)),
      centerY - ((radius * intensity) / max) * Math.cos(rad(angle)),
    ] as const;
  const half = data.map((point) => polarPoint(point.x, point[key] ?? 0));
  const mirrored = [...data]
    .reverse()
    .map((point) => polarPoint(-point.x, point[key] ?? 0));
  const [targetX, targetY] =
    target === undefined ? [0, 0] : polarPoint(target, max);
  return (
    <svg
      viewBox="0 0 420 279"
      role="img"
      aria-label={`${radialLabel} polar elevation cut, zero degrees along positive axis`}
    >
      {[0.25, 0.5, 0.75, 1].map((fraction) => (
        <g key={fraction}>
          <circle
            cx={centerX}
            cy={centerY}
            r={radius * fraction}
            fill="none"
            stroke={grid}
          />
          <text x={centerX + radius * fraction + 2} y={centerY - 5}>
            {tickLabel(max * fraction)}
          </text>
        </g>
      ))}
      {[0, 45, 90, 135].map((angle) => {
        const [x1, y1] = polarPoint(angle, max);
        const [x2, y2] = polarPoint(angle + 180, max);
        return (
          <line key={angle} x1={x1} y1={y1} x2={x2} y2={y2} stroke={grid} />
        );
      })}
      <text x={centerX} y={24} textAnchor="middle">
        0° (+axis)
      </text>
      <text x={centerX} y={255} textAnchor="middle">
        180°
      </text>
      <text x={325} y={centerY + 12}>
        90°
      </text>
      <text x={97} y={centerY + 12} textAnchor="end">
        90°
      </text>
      <polyline
        points={[...half, ...mirrored]
          .map((point) => point.join(','))
          .join(' ')}
        fill="none"
        stroke={teal}
        strokeWidth="2"
      />
      {target !== undefined && (
        <>
          <line
            x1={centerX}
            y1={centerY}
            x2={targetX}
            y2={targetY}
            stroke={white}
            strokeDasharray="4 3"
          />
          <circle cx={targetX} cy={targetY} r="4" fill={white} />
          <text x="308" y="25">
            Target {target}°
          </text>
        </>
      )}
      <text x={centerX} y="273" textAnchor="middle">
        {radialLabel}
      </text>
    </svg>
  );
}

function Plane({
  data,
  metrics,
  modelId,
  receiveAngle,
}: {
  data: Point[];
  metrics: Metrics;
  modelId: ModelId;
  receiveAngle?: number;
}) {
  const complex = modelId !== 'polarization';
  const smith = modelId === 'smith';
  const xKey = complex ? 're' : 'Ex',
    yKey = complex ? 'im' : 'Ey';
  const scale = complex ? 1 : 3;
  const toX = (x: number) => 210 + (x * 102) / scale;
  const toY = (y: number) => 130 - (y * 102) / scale;
  const axisAngle = rad(receiveAngle ?? 0);
  const selectedX = Number(metrics[smith ? 'GammaRe' : 'measuredRe']);
  const selectedY = Number(metrics[smith ? 'GammaIm' : 'measuredIm']);
  const [first] = data;
  return (
    <>
      <svg
        viewBox="0 0 420 265"
        role="img"
        aria-label={
          complex
            ? 'Complex reflection coefficient, equal axes and unit circle'
            : 'Electric-field polarization ellipse with linear receive axis, equal axes'
        }
      >
        <line
          x1={toX(-scale)}
          x2={toX(scale)}
          y1={toY(0)}
          y2={toY(0)}
          stroke={grid}
        />
        <line
          x1={toX(0)}
          x2={toX(0)}
          y1={toY(-scale)}
          y2={toY(scale)}
          stroke={grid}
        />
        {complex && (
          <circle cx={toX(0)} cy={toY(0)} r="102" fill="none" stroke={grid} />
        )}
        <text x={toX(scale) + 8} y={toY(0) + 3}>
          {complex ? 'Re Γ' : 'Eₓ (V/m)'}
        </text>
        <text x={toX(0)} y={toY(scale) - 10} textAnchor="middle">
          {complex ? 'Im Γ' : 'Eᵧ (V/m)'}
        </text>
        <text x={toX(-scale)} y={toY(0) + 16} textAnchor="middle">
          −{scale}
        </text>
        <text x={toX(scale)} y={toY(0) + 16} textAnchor="middle">
          {scale}
        </text>
        <text x={toX(0) + 5} y={toY(scale) + 3}>
          {scale}
        </text>
        <text x={toX(0) + 5} y={toY(-scale) + 3}>
          −{scale}
        </text>
        {!complex && (
          <line
            x1={toX(-scale * Math.cos(axisAngle))}
            y1={toY(-scale * Math.sin(axisAngle))}
            x2={toX(scale * Math.cos(axisAngle))}
            y2={toY(scale * Math.sin(axisAngle))}
            stroke={colors[1]}
            strokeDasharray="4 3"
          />
        )}
        <polyline
          points={data
            .flatMap((point) =>
              point[xKey] === null || point[yKey] === null
                ? []
                : [`${toX(point[xKey])},${toY(point[yKey])}`],
            )
            .join(' ')}
          fill="none"
          stroke={teal}
          strokeWidth="2"
        />
        {smith && first.re !== null && first.im !== null && (
          <circle
            cx={toX(first.re)}
            cy={toY(first.im)}
            r="5"
            fill="none"
            stroke={colors[1]}
            strokeWidth="2"
          />
        )}
        {complex && (
          <circle cx={toX(selectedX)} cy={toY(selectedY)} r="3" fill={white} />
        )}
      </svg>
      <div className="legend">
        {smith && <span style={{ color: colors[1] }}>○ Load plane</span>}
        <span>
          {complex
            ? smith
              ? '● Selected input plane'
              : '● Selected instrument plane'
            : `┊ Linear receive axis (${receiveAngle}°)`}
        </span>
      </div>
    </>
  );
}

function Heatmap({ data, target }: { data: Point[]; target: number }) {
  const clip = useId();
  const x = (value: number) => 170 + 104 * value;
  const y = (value: number) => 123 - 104 * value;
  const color = (power: number) => {
    const blend = Math.max(0, Math.min(1, power));
    return `rgb(${28 + 38 * blend} ${42 + 172 * blend} ${66 + 131 * blend})`;
  };
  return (
    <svg
      viewBox="0 0 420 265"
      role="img"
      aria-label={`Planar array normalized linear power in the visible u-v disk, target u ${target}, v zero`}
    >
      <defs>
        <clipPath id={clip}>
          <circle cx={x(0)} cy={y(0)} r={104} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        {data.map(
          (point) =>
            point.y !== null &&
            point.power !== null && (
              <rect
                key={`${point.x},${point.y}`}
                x={x(point.x) - 2.6}
                y={y(point.y) - 2.6}
                width={5.25}
                height={5.25}
                fill={color(point.power)}
              />
            ),
        )}
        <line x1={x(-1)} x2={x(1)} y1={y(0)} y2={y(0)} stroke={grid} />
        <line x1={x(0)} x2={x(0)} y1={y(-1)} y2={y(1)} stroke={grid} />
      </g>
      <circle cx={x(0)} cy={y(0)} r={104} fill="none" stroke={grid} />
      <text x={x(0)} y="12" textAnchor="middle">
        v
      </text>
      <text x={x(1) + 10} y={y(0) + 4}>
        u
      </text>
      <text x={x(-1)} y={y(0) + 16} textAnchor="end">
        −1
      </text>
      <text x={x(0) + 5} y={y(-1) + 14}>
        −1
      </text>
      <text x={x(0) + 5} y={y(1) + 12}>
        1
      </text>
      <text x={x(1) + 5} y={y(0) + 16}>
        1
      </text>
      <circle
        cx={x(target)}
        cy={y(0)}
        r="5"
        fill="none"
        stroke={white}
        strokeWidth="1.5"
      />
      {Array.from({ length: 40 }, (_, i) => (
        <rect
          key={i}
          x="322"
          y={205 - i * 4}
          width="14"
          height="4.1"
          fill={color(i / 39)}
        />
      ))}
      <text x="344" y="54">
        1
      </text>
      <text x="344" y="210">
        0
      </text>
      <text x="323" y="32">
        Normalized power
      </text>
      <text x="170" y="253" textAnchor="middle">
        ○ Steering target
      </text>
    </svg>
  );
}

function Patch({
  metrics,
  thickness,
}: {
  metrics: Metrics;
  thickness: number;
}) {
  const width = Number(metrics.W_mm);
  const length = Number(metrics.L_mm);
  const fringe = Number(metrics.fringe_mm);
  const effective = length + 2 * fringe;
  const scale = Math.min(
    218 / Math.max(effective, 15),
    120 / Math.max(width, 12),
  );
  const x = 200 - (length * scale) / 2,
    y = 103 - (width * scale) / 2;
  const h = scale * thickness;
  if (length <= 0) return null;
  return (
    <svg
      viewBox="0 0 420 265"
      role="img"
      aria-label="Dimensioned rectangular patch, effective fringing envelope, and substrate cross-section"
    >
      <text x="14" y="21">
        Patch top view
      </text>
      <rect
        x={x - fringe * scale}
        y={y}
        width={effective * scale}
        height={width * scale}
        fill="none"
        stroke={colors[1]}
        strokeDasharray="3 2"
      />
      <rect
        x={x}
        y={y}
        width={length * scale}
        height={width * scale}
        fill="#234b50"
        stroke={teal}
      />
      <line
        x1={x}
        x2={x + length * scale}
        y1={y - 7}
        y2={y - 7}
        stroke={teal}
      />
      <text x="200" y={y - 11} textAnchor="middle">
        L = {formatNumber(length)} mm
      </text>
      <line
        x1={x - 11}
        x2={x - 11}
        y1={y}
        y2={y + width * scale}
        stroke={teal}
      />
      <text x={x - 15} y="108" textAnchor="end">
        W = {formatNumber(width)} mm
      </text>
      <text x="200" y={y + width * scale + 17} textAnchor="middle">
        Effective L = {formatNumber(effective)} mm (dashed)
      </text>
      <text x="14" y="201">
        Substrate section through patch
      </text>
      <line
        x1={x}
        x2={x + length * scale}
        y1="219"
        y2="219"
        stroke={teal}
        strokeWidth="2"
      />
      <rect x={x} y="220" width={length * scale} height={h} fill={colors[2]} />
      <line
        x1={x}
        x2={x + length * scale}
        y1={220 + h}
        y2={220 + h}
        stroke={white}
      />
      <text x="200" y="251" textAnchor="middle">
        Substrate thickness h = {formatNumber(thickness)} mm
      </text>
    </svg>
  );
}

export function ExpansionChart({
  spec,
  input,
  metrics,
  series,
}: {
  spec: ExpansionSpec;
  input: Record<string, number>;
  metrics: Metrics;
  series: Point[];
}) {
  const { modelId, chart } = spec;
  const { x, y, marker, curves, categories, logX } = labPresentation[modelId];
  const selected = marker === undefined ? undefined : input[marker];
  const keys = Object.keys(series[0] ?? {}).filter((key) => key !== 'x');
  switch (chart) {
    case 'line':
    case 'stems':
    case 'bar':
      return (
        <Cartesian
          data={series}
          keys={keys}
          xLabel={x}
          yLabel={y!}
          mark={selected}
          names={curves}
          categories={categories}
          logX={logX}
          stems={chart === 'stems'}
          dashed={modelId === 'ip3'}
          overlap={modelId === 'wave'}
        />
      );
    case 'dual-line':
      return (
        <>
          {keys.map((key) => (
            <Cartesian
              key={key}
              data={series}
              keys={[key]}
              xLabel={x}
              yLabel={curves![key]}
            />
          ))}
        </>
      );
    case 'polar':
      return <Polar data={series} radialLabel={y!} target={selected} />;
    case 'xy':
    case 'complex':
      return (
        <Plane
          data={series}
          modelId={modelId}
          metrics={metrics}
          receiveAngle={input.rx}
        />
      );
    case 'heatmap':
      return <Heatmap data={series} target={input.u0} />;
    case 'geometry':
      return <Patch metrics={metrics} thickness={input.h} />;
  }
}

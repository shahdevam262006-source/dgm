import React from 'react';

interface ChartDataPoint {
  label: string;
  value: number;
}

interface LineChartProps {
  data: ChartDataPoint[];
  width?: number;
  height?: number;
  color?: string;
}

export const LineChart: React.FC<LineChartProps> = ({
  data,
  width = 600,
  height = 300,
  color = '#34d399', // emerald-400
}) => {
  if (!data || data.length === 0) {
    return <div style={{ width, height }} className="flex items-center justify-center text-gray-500">No data to display</div>;
  }

  const padding = 40;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;

  const maxValue = Math.max(...data.map(p => p.value), 0);
  const scaleY = maxValue > 0 ? chartHeight / maxValue : 0;
  const scaleX = data.length > 1 ? chartWidth / (data.length - 1) : chartWidth;

  const points = data.map((point, i) => {
    const x = i * scaleX + padding;
    const y = chartHeight - point.value * scaleY + padding;
    return `${x},${y}`;
  }).join(' ');

  const yAxisLabels = [];
  if (maxValue > 0) {
      for (let i = 0; i <= 4; i++) {
          const value = (maxValue / 4) * i;
          const y = chartHeight - value * scaleY + padding;
          yAxisLabels.push(
              <g key={`y-label-${i}`}>
                  <text x={padding - 10} y={y} textAnchor="end" alignmentBaseline="middle" className="text-xs fill-current text-gray-400">
                      {Math.round(value)}
                  </text>
                  <line x1={padding} y1={y} x2={width - padding} y2={y} className="stroke-current text-gray-700" strokeDasharray="2,2" />
              </g>
          );
      }
  }

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2"
        points={points}
      />
      {data.map((point, i) => (
        <circle
          key={`point-${i}`}
          cx={i * scaleX + padding}
          cy={chartHeight - point.value * scaleY + padding}
          r="4"
          fill={color}
        />
      ))}
       {yAxisLabels}
      {data.map((point, i) => (
        <text
          key={`x-label-${i}`}
          x={i * scaleX + padding}
          y={height - padding + 20}
          textAnchor="middle"
          className="text-xs fill-current text-gray-400"
        >
          {point.label}
        </text>
      ))}
    </svg>
  );
};

export default LineChart;

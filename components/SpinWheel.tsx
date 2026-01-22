
import React from 'react';
import { FormulaSlot } from '../types';

interface SpinWheelProps {
  formulas: FormulaSlot[];
  rotation: number;
  isSpinning: boolean;
}

const SpinWheel: React.FC<SpinWheelProps> = ({ formulas, rotation, isSpinning }) => {
  const radius = 180;
  const viewBoxSize = radius * 2 + 40;
  const center = radius + 20;
  const sliceAngle = 360 / formulas.length;

  const describeArc = (startAngle: number, endAngle: number) => {
    const start = polarToCartesian(center, center, radius, endAngle);
    const end = polarToCartesian(center, center, radius, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
    return [
      "M", center, center,
      "L", start.x, start.y,
      "A", radius, radius, 0, largeArcFlag, 0, end.x, end.y,
      "Z"
    ].join(" ");
  };

  const polarToCartesian = (centerX: number, centerY: number, radius: number, angleInDegrees: number) => {
    const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0;
    return {
      x: centerX + (radius * Math.cos(angleInRadians)),
      y: centerY + (radius * Math.sin(angleInRadians))
    };
  };

  return (
    <div className="relative w-[340px] h-[340px] sm:w-[500px] sm:h-[500px]">
      <svg
        className="w-full h-full drop-shadow-2xl overflow-visible"
        viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}
        style={{
          transform: `rotate(${rotation}deg)`,
          transition: isSpinning ? 'transform 4s cubic-bezier(0.15, 0, 0.15, 1)' : 'none',
        }}
      >
        <g>
          {formulas.map((formula, index) => {
            const startAngle = index * sliceAngle;
            const endAngle = (index + 1) * sliceAngle;
            const textAngle = startAngle + (sliceAngle / 2);
            // Push text slightly further out for better readability in thinner slices
            const textPos = polarToCartesian(center, center, radius * 0.72, textAngle);

            return (
              <g key={formula.id}>
                {/* Slice */}
                <path
                  d={describeArc(startAngle, endAngle)}
                  fill={formula.color}
                  stroke="#ffffff"
                  strokeWidth="2.5"
                />
                {/* Text Label */}
                <g transform={`translate(${textPos.x}, ${textPos.y})`}>
                  <text
                    transform={`rotate(${textAngle})`}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill="white"
                    fontSize="9.5"
                    fontWeight="900"
                    className="pointer-events-none font-fredoka uppercase tracking-tighter"
                    style={{ 
                      textShadow: '0px 1.5px 3px rgba(0,0,0,0.6)',
                      filter: 'drop-shadow(0 0 1px black)'
                    }}
                  >
                    {formula.name.length > 12 ? formula.name.substring(0, 10) + '..' : formula.name}
                  </text>
                </g>
              </g>
            );
          })}
        </g>
        
        {/* Decorative Center Circle */}
        <circle cx={center} cy={center} r="25" fill="white" stroke="#4F46E5" strokeWidth="6" className="shadow-lg" />
        <text 
          x={center} 
          y={center + 1} 
          textAnchor="middle" 
          dominantBaseline="middle" 
          fill="#4F46E5" 
          fontSize="10" 
          fontWeight="bold"
          className="font-fredoka"
        >
          GO
        </text>
      </svg>
    </div>
  );
};

export default SpinWheel;

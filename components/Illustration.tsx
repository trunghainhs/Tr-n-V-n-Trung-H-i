
import React from 'react';

interface IllustrationProps {
  type: string;
  className?: string;
}

const Illustration: React.FC<IllustrationProps> = ({ type, className = '' }) => {
  const containerClass = `w-full flex justify-center my-4 ${className}`;

  switch (type) {
    case 'atom-model':
      return (
        <div className={containerClass}>
          <svg width="300" height="300" viewBox="0 0 200 200" className="bg-white rounded-lg shadow-sm border border-gray-100">
            <circle cx="100" cy="100" r="10" fill="#dc3545" /> {/* Nucleus */}
            <text x="100" y="104" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold">+</text>
            {/* Orbit 1 */}
            <ellipse cx="100" cy="100" rx="35" ry="15" stroke="#00897b" strokeWidth="1" fill="none" transform="rotate(0 100 100)" />
            <circle cx="135" cy="100" r="4" fill="#00897b" />
            <circle cx="65" cy="100" r="4" fill="#00897b" />
            {/* Orbit 2 */}
            <ellipse cx="100" cy="100" rx="35" ry="15" stroke="#00897b" strokeWidth="1" fill="none" transform="rotate(60 100 100)" />
            <circle cx="117" cy="130" r="4" fill="#00897b" />
            <circle cx="83" cy="70" r="4" fill="#00897b" />
            {/* Orbit 3 */}
            <ellipse cx="100" cy="100" rx="35" ry="15" stroke="#00897b" strokeWidth="1" fill="none" transform="rotate(120 100 100)" />
            <circle cx="117" cy="70" r="4" fill="#00897b" />
            <circle cx="83" cy="130" r="4" fill="#00897b" />
            <text x="100" y="180" textAnchor="middle" fontSize="10" fill="#555">Mô hình nguyên tử Rutherford - Bohr</text>
          </svg>
        </div>
      );

    case 'speed-graph':
      return (
        <div className={containerClass}>
          <svg width="350" height="250" viewBox="0 0 350 250" className="bg-white rounded-lg shadow-sm border border-gray-100">
            {/* Grid */}
            <path d="M50 50 H300 M50 100 H300 M50 150 H300 M50 200 H300" stroke="#eee" strokeWidth="1" />
            <path d="M100 50 V200 M150 50 V200 M200 50 V200 M250 50 V200 M300 50 V200" stroke="#eee" strokeWidth="1" />
            
            {/* Axes */}
            <line x1="50" y1="200" x2="320" y2="200" stroke="black" strokeWidth="2" markerEnd="url(#arrow)" /> {/* t axis */}
            <line x1="50" y1="200" x2="50" y2="30" stroke="black" strokeWidth="2" markerEnd="url(#arrow)" /> {/* s axis */}
            
            {/* Line Graph */}
            <path d="M50 200 L150 150 L200 150 L300 50" stroke="#00897b" strokeWidth="3" fill="none" />
            <circle cx="150" cy="150" r="4" fill="#dc3545" />
            <circle cx="200" cy="150" r="4" fill="#dc3545" />
            <circle cx="300" cy="50" r="4" fill="#dc3545" />

            {/* Labels */}
            <text x="330" y="205" fontSize="12" fontStyle="italic">t (h)</text>
            <text x="40" y="20" fontSize="12" fontStyle="italic">s (km)</text>
            <text x="40" y="215" fontSize="10">0</text>
            <text x="150" y="215" fontSize="10" textAnchor="middle">2</text>
            <text x="200" y="215" fontSize="10" textAnchor="middle">3</text>
            <text x="300" y="215" fontSize="10" textAnchor="middle">5</text>
            <text x="30" y="155" fontSize="10" textAnchor="end">20</text>
            <text x="30" y="55" fontSize="10" textAnchor="end">60</text>

            <defs>
              <marker id="arrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                <path d="M0,0 L0,6 L9,3 z" fill="#000" />
              </marker>
            </defs>
            <text x="175" y="240" textAnchor="middle" fontSize="10" fill="#555">Đồ thị quãng đường - thời gian</text>
          </svg>
        </div>
      );

    case 'reflection-light':
      return (
        <div className={containerClass}>
          <svg width="300" height="200" viewBox="0 0 300 200" className="bg-white rounded-lg shadow-sm border border-gray-100">
            {/* Mirror */}
            <rect x="50" y="150" width="200" height="10" fill="#e0e0e0" stroke="#999" />
            <line x1="50" y1="150" x2="250" y2="150" stroke="#333" strokeWidth="2" />
            <text x="260" y="160" fontSize="10">Gương</text>

            {/* Normal Line */}
            <line x1="150" y1="150" x2="150" y2="50" stroke="#999" strokeDasharray="4" />
            <text x="155" y="60" fontSize="10">N (Pháp tuyến)</text>

            {/* Incident Ray */}
            <line x1="80" y1="80" x2="150" y2="150" stroke="#fdd835" strokeWidth="3" />
            <path d="M110 110 L120 120" stroke="#fdd835" strokeWidth="2" markerEnd="url(#arrow-yellow)" /> {/* Arrow */}
            <text x="70" y="75" fontSize="12">S (Tới)</text>

            {/* Reflected Ray */}
            <line x1="150" y1="150" x2="220" y2="80" stroke="#fdd835" strokeWidth="3" />
            <path d="M180 120 L190 110" stroke="#fdd835" strokeWidth="2" markerEnd="url(#arrow-yellow)" /> {/* Arrow */}
            <text x="230" y="75" fontSize="12">R (Phản xạ)</text>

            {/* Angles */}
            <path d="M140 140 Q150 130 160 140" fill="none" stroke="#555" />
            <text x="135" y="130" fontSize="10">i</text>
            <text x="160" y="130" fontSize="10">i'</text>

            <defs>
              <marker id="arrow-yellow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                <path d="M0,0 L0,6 L9,3 z" fill="#f57f17" />
              </marker>
            </defs>
            <text x="150" y="190" textAnchor="middle" fontSize="10" fill="#555">Sơ đồ phản xạ ánh sáng (i = i')</text>
          </svg>
        </div>
      );

    case 'magnetic-field':
      return (
        <div className={containerClass}>
          <svg width="300" height="200" viewBox="0 0 300 200" className="bg-white rounded-lg shadow-sm border border-gray-100">
            {/* Magnet */}
            <rect x="100" y="90" width="50" height="20" fill="#dc3545" stroke="none" />
            <text x="115" y="105" fill="white" fontSize="12" fontWeight="bold">N</text>
            <rect x="150" y="90" width="50" height="20" fill="#0d6efd" stroke="none" />
            <text x="165" y="105" fill="white" fontSize="12" fontWeight="bold">S</text>

            {/* Field Lines Top */}
            <path d="M110 90 C 110 40, 190 40, 190 90" fill="none" stroke="#888" strokeDasharray="2" />
            <path d="M125 90 C 125 60, 175 60, 175 90" fill="none" stroke="#888" strokeDasharray="2" />
            
            {/* Field Lines Bottom */}
            <path d="M110 110 C 110 160, 190 160, 190 110" fill="none" stroke="#888" strokeDasharray="2" />
            <path d="M125 110 C 125 140, 175 140, 175 110" fill="none" stroke="#888" strokeDasharray="2" />

            {/* Arrows (Ra Bac Vao Nam) */}
            <polygon points="150,40 145,35 145,45" fill="#555" />
            <polygon points="150,160 145,155 145,165" fill="#555" transform="rotate(180 150 160)" />

            <text x="150" y="180" textAnchor="middle" fontSize="10" fill="#555">Đường sức từ của thanh nam châm</text>
          </svg>
        </div>
      );
      
    case 'photosynthesis':
      return (
        <div className={containerClass}>
          <svg width="300" height="220" viewBox="0 0 300 220" className="bg-white rounded-lg shadow-sm border border-gray-100">
            {/* Sun */}
            <circle cx="40" cy="40" r="20" fill="#fdd835" />
            <line x1="40" y1="40" x2="80" y2="80" stroke="#fdd835" strokeWidth="2" strokeDasharray="4" />
            <text x="60" y="30" fontSize="10">Ánh sáng</text>

            {/* Plant */}
            <path d="M150 180 L150 100" stroke="#795548" strokeWidth="4" /> {/* Stem */}
            <path d="M150 100 Q 120 80 100 100 Q 120 120 150 100" fill="#4caf50" /> {/* Leaf L */}
            <path d="M150 120 Q 180 100 200 120 Q 180 140 150 120" fill="#4caf50" /> {/* Leaf R */}
            <path d="M120 200 Q 150 180 180 200" fill="#795548" /> {/* Soil */}

            {/* Arrows */}
            <text x="90" y="80" fontSize="10" fill="blue">CO₂ (Vào)</text>
            <path d="M90 85 L110 95" stroke="blue" markerEnd="url(#arrow-blue)" />
            
            <text x="210" y="100" fontSize="10" fill="red">O₂ (Ra)</text>
            <path d="M190 110 L210 105" stroke="red" markerEnd="url(#arrow-red)" />

            <text x="170" y="190" fontSize="10" fill="blue">Nước (Rễ hút)</text>
            <path d="M160 190 L155 180" stroke="blue" markerEnd="url(#arrow-blue)" />

            <defs>
              <marker id="arrow-blue" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6,3 z" fill="blue" />
              </marker>
              <marker id="arrow-red" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6,3 z" fill="red" />
              </marker>
            </defs>
            <text x="150" y="215" textAnchor="middle" fontSize="10" fill="#555">Sơ đồ quang hợp</text>
          </svg>
        </div>
      );

    default:
      return null;
  }
};

export default Illustration;

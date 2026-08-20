import React from 'react';

export const IslamicArch = ({ className = "text-emerald-800/20" }) => {
    return (
        <svg
            viewBox="0 0 400 800"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            {/* Outer Primary Arch Silhouette Curve */}
            <path
                d="M 20 800 V 320 Q 20 180, 120 130 Q 200 90, 200 20 Q 200 90, 280 130 Q 380 180, 380 320 V 800"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
            />
            {/* Inner Ornamental Accented Dashed Arch */}
            <path
                d="M 40 800 V 335 Q 40 205, 130 158 Q 200 120, 200 60 Q 200 120, 270 158 Q 360 205, 360 335 V 800"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="6 6"
            />
        </svg>
    );
};
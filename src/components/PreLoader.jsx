import { useState, useEffect } from "react"

const PreLoader = () => {

const [loading, setLoading] = useState(true);

useEffect(() => {
    setTimeout(() => setLoading(false), 3000)
},[]);

  return (
  loading && (
  <div className="w-screen h-screen fixed flex items-center justify-center bg-black z-50">
        <div className="flex items-center justify-center min-h-screen bg-black">
  <svg
    className="animate-spin h-16 w-16"
    viewBox="0 0 100 100"
    fill="none"
  >
    <defs>
  <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
    <stop offset="0%" stopColor="#a855f7" />
    <stop offset="100%" stopColor="#ec4899" />
  </linearGradient>

  <filter id="glow">
    <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
    <feMerge>
      <feMergeNode in="coloredBlur" />
      <feMergeNode in="SourceGraphic" />
    </feMerge>
  </filter>
</defs>

{/* Ring Abu */}
<circle
  cx="50"
  cy="50"
  r="40"
  stroke="#4b5563"
  strokeWidth="8"
  opacity="0.4"
/>

{/* Ring Gradient */}
<circle
  cx="50"
  cy="50"
  r="40"
  stroke="url(#grad)"
  strokeWidth="8"
  strokeLinecap="round"
  strokeDasharray="200"
  strokeDashoffset="150"
  filter="url(#glow)"
/>

  </svg>
</div>


    </div>
  )
    
  )
}

export default PreLoader
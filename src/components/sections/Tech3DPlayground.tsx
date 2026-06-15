"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ==========================================
// 1. DATA STRUCTURES & TECH CONFIGS
// ==========================================
interface TechBallConfig {
  name: string;
  tier: "large" | "medium" | "small";
  category: "Frontend" | "Backend & Data" | "Tools" | "Platform";
  level: "Expert" | "Advanced" | "Intermediate";
  duration: string;
  colorLight: string;
  colorDark: string;
  colorDeep: string;
  colorGlow: string;
  colorRgb: string;
  logo: React.ReactNode;
}

interface BallState {
  name: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  mass: number;
  baseZ: number;
  config: TechBallConfig;
}

const TECH_BALLS: TechBallConfig[] = [
  // --- LARGE NODES (Primary Expertise) ---
  {
    name: "React.js",
    tier: "large",
    category: "Frontend",
    level: "Expert",
    duration: "3.5 Years",
    colorLight: "#38bdf8",
    colorDark: "#0c4a6e",
    colorDeep: "#022c22",
    colorGlow: "rgba(56, 189, 248, 0.6)",
    colorRgb: "56, 189, 248",
    logo: (
      <svg viewBox="0 0 24 24" fill="#38bdf8" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style={{ objectFit: "contain" }}>
        <path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z" />
      </svg>
    )
  },
  {
    name: "Next.js",
    tier: "large",
    category: "Frontend",
    level: "Expert",
    duration: "2.5 Years",
    colorLight: "#f8fafc",
    colorDark: "#334155",
    colorDeep: "#0f172a",
    colorGlow: "rgba(255, 255, 255, 0.45)",
    colorRgb: "248, 250, 252",
    logo: (
      <svg viewBox="0 0 24 24" fill="#ffffff" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style={{ objectFit: "contain" }}>
        <path d="M18.665 21.978C16.758 23.255 14.465 24 12 24 5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251l9.85 12.727Zm-3.332-8.533 1.6 2.061V7.2h-1.6v6.245Z" />
      </svg>
    )
  },
  {
    name: "TypeScript",
    tier: "large",
    category: "Frontend",
    level: "Advanced",
    duration: "2 Years",
    colorLight: "#3178c6",
    colorDark: "#1e3a8a",
    colorDeep: "#172554",
    colorGlow: "rgba(49, 120, 198, 0.6)",
    colorRgb: "49, 120, 198",
    logo: (
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style={{ objectFit: "contain" }}>
        <rect width="24" height="24" fill="#ffffff" rx="1.5" />
        <path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="#3178c6" />
      </svg>
    )
  },
  {
    name: "JavaScript",
    tier: "large",
    category: "Frontend",
    level: "Expert",
    duration: "4 Years",
    colorLight: "#f7df1e",
    colorDark: "#ca8a04",
    colorDeep: "#422006",
    colorGlow: "rgba(250, 204, 21, 0.55)",
    colorRgb: "250, 204, 21",
    logo: (
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style={{ objectFit: "contain" }}>
        <rect width="24" height="24" fill="#f7df1e" rx="1.5" />
        <path d="m22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z" fill="#000000" />
      </svg>
    )
  },

  // --- MEDIUM NODES (Strong Working Skills) ---
  {
    name: "Tailwind CSS",
    tier: "medium",
    category: "Frontend",
    level: "Expert",
    duration: "2.5 Years",
    colorLight: "#06b6d4",
    colorDark: "#0891b2",
    colorDeep: "#0e7490",
    colorGlow: "rgba(6, 182, 212, 0.55)",
    colorRgb: "6, 182, 212",
    logo: (
      <svg viewBox="0 0 24 24" fill="#38bdf8" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style={{ objectFit: "contain" }}>
        <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zM6.001 12c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
      </svg>
    )
  },
  {
    name: "Firebase",
    tier: "medium",
    category: "Backend & Data",
    level: "Intermediate",
    duration: "2 Years",
    colorLight: "#f59e0b",
    colorDark: "#78350f",
    colorDeep: "#451a03",
    colorGlow: "rgba(245, 158, 11, 0.55)",
    colorRgb: "245, 158, 11",
    logo: (
      <svg viewBox="0 0 116 160" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style={{ objectFit: "contain" }}>
        <path fill="#FFC229" d="M11.5 125.7l13.3-84.5 14.4 27.2L11.5 125.7z" />
        <path fill="#FFA712" d="M82.8 16.3c-1.4-2.8-5.3-2.8-6.7 0L64.3 38.6l21.1-22.3H82.8z" />
        <path fill="#FF7C00" d="M0 135.5L78.1 14.3c1.4-2.8 5.3-2.8 6.7 0l21.1 121.2-5.4 5.4L0 135.5z" />
        <path fill="#DD2C00" d="M104.9 140.9L0 135.5l9.2 12.6c1.1 1.5 2.8 2.4 4.7 2.4h86.3c1.9 0 3.6-.9 4.7-2.4l9.2-12.6-9.2 5.4z" />
      </svg>
    )
  },
  {
    name: "PostgreSQL",
    tier: "medium",
    category: "Backend & Data",
    level: "Advanced",
    duration: "2.5 Years",
    colorLight: "#336791",
    colorDark: "#1e3b59",
    colorDeep: "#0f1e2e",
    colorGlow: "rgba(51, 103, 145, 0.6)",
    colorRgb: "51, 103, 145",
    logo: (
      <svg viewBox="0 0 24 24" fill="#336791" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style={{ objectFit: "contain" }}>
        <path d="M23.5594 14.7228a.5269.5269 0 0 0-.0563-.1191c-.139-.2632-.4768-.3418-1.0074-.2321-1.6533.3411-2.2935.1312-2.5256-.0191 1.342-2.0482 2.445-4.522 3.0411-6.8297.2714-1.0507.7982-3.5237.1222-4.7316a1.5641 1.5641 0 0 0-.1509-.235C21.6931.9086 19.8007.0248 17.5099.0005c-1.4947-.0158-2.7705.3461-3.1161.4794a9.449 9.449 0 0 0-.5159-.0816 8.044 8.044 0 0 0-1.3114-.1278c-1.1822-.0184-2.2038.2642-3.0498.8406-.8573-.3211-4.7888-1.645-7.2219.0788C.9359 2.1526.3086 3.8733.4302 6.3043c.0409.818.5069 3.334 1.2423 5.7436.4598 1.5065.9387 2.7019 1.4334 3.582.553.9942 1.1259 1.5933 1.7143 1.7895.4474.1491 1.1327.1441 1.8581-.7279.8012-.9635 1.5903-1.8258 1.9446-2.2069.4351.2355.9064.3625 1.39.3772a.0569.0569 0 0 0 .0004.0041 11.0312 11.0312 0 0 0-.2472.3054c-.3389.4302-.4094.5197-1.5002.7443-.3102.064-1.1344.2339-1.1464.8115-.0025.1224.0329.2309.0919.3268.2269.4231.9216.6097 1.015.6331 1.3345.3335 2.5044.092 3.3714-.6787-.017 2.231.0775 4.4174.3454 5.0874.2212.5529.7618 1.9045 2.4692 1.9043.2505 0 .5263-.0291.8296-.0941 1.7819-.3821 2.5557-1.1696 2.855-2.9059.1503-.8707.4016-2.8753.5388-4.1012.0169-.0703.0357-.1207.057-.1362.0007-.0005.0697-.0471.4272.0307a.3673.3673 0 0 0 .0443.0068l.2539.0223.0149.001c.8468.0384 1.9114-.1426 2.5312-.4308.6438-.2988 1.8057-1.0323 1.5951-1.6698z" />
      </svg>
    )
  },
  {
    name: "REST APIs",
    tier: "medium",
    category: "Backend & Data",
    level: "Expert",
    duration: "3 Years",
    colorLight: "#ef4444",
    colorDark: "#7f1d1d",
    colorDeep: "#450a0a",
    colorGlow: "rgba(239, 68, 68, 0.5)",
    colorRgb: "239, 68, 68",
    logo: (
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style={{ objectFit: "contain" }}>
        <circle cx="50" cy="50" r="16" stroke="#ef4444" strokeWidth="6" fill="#7f1d1d" fillOpacity="0.2" />
        <circle cx="20" cy="25" r="10" stroke="#ef4444" strokeWidth="5" />
        <circle cx="80" cy="25" r="10" stroke="#ef4444" strokeWidth="5" />
        <circle cx="50" cy="80" r="10" stroke="#ef4444" strokeWidth="5" />
        <line x1="30" y1="31" x2="40" y2="40" stroke="#ef4444" strokeWidth="4" strokeDasharray="4 2" />
        <line x1="70" y1="31" x2="60" y2="40" stroke="#ef4444" strokeWidth="4" strokeDasharray="4 2" />
        <line x1="50" y1="70" x2="50" y2="58" stroke="#ef4444" strokeWidth="4" strokeDasharray="4 2" />
      </svg>
    )
  },

  // --- SMALL NODES (Tools & Supporting Skills) ---
  {
    name: "GitHub",
    tier: "small",
    category: "Tools",
    level: "Advanced",
    duration: "3 Years",
    colorLight: "#94a3b8",
    colorDark: "#334155",
    colorDeep: "#0f172a",
    colorGlow: "rgba(148, 163, 184, 0.45)",
    colorRgb: "148, 163, 184",
    logo: (
      <svg viewBox="0 0 24 24" fill="#ffffff" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style={{ objectFit: "contain" }}>
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    )
  },
  {
    name: "Postman",
    tier: "small",
    category: "Tools",
    level: "Advanced",
    duration: "2.5 Years",
    colorLight: "#f97316",
    colorDark: "#c2410c",
    colorDeep: "#7c2d12",
    colorGlow: "rgba(249, 115, 22, 0.55)",
    colorRgb: "249, 115, 22",
    logo: (
      <svg viewBox="0 0 24 24" fill="#FF6C37" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style={{ objectFit: "contain" }}>
        <path d="M13.527 0.099C6.955 -0.744 0.942 3.9 0.099 10.473c-0.843 6.572 3.8 12.584 10.373 13.428 6.573 0.843 12.587 -3.801 13.428 -10.374C24.744 6.955 20.101 0.943 13.527 0.099zm2.471 7.485a0.855 0.855 0 0 0 -0.593 0.25l-4.453 4.453 -0.307 -0.307 -0.643 -0.643c4.389 -4.376 5.18 -4.418 5.996 -3.753zm-4.863 4.861l4.44 -4.44a0.62 0.62 0 1 1 0.847 0.903l-4.699 4.125 -0.588 -0.588zm0.33 0.694l-1.1 0.238a0.06 0.06 0 0 1 -0.067 -0.032a0.06 0.06 0 0 1 0.01 -0.073l0.645 -0.645 0.512 0.512zm-2.803 -0.459l1.172 -1.172 0.879 0.878 -1.979 0.426a0.074 0.074 0 0 1 -0.085 -0.039a0.072 0.072 0 0 1 0.013 -0.093zm-3.646 6.058a0.076 0.076 0 0 1 -0.069 -0.083a0.077 0.077 0 0 1 0.022 -0.046h0.002l0.946 -0.946 1.222 1.222 -2.123 -0.147zm2.425 -1.256a0.228 0.228 0 0 0 -0.117 0.256l.203 0.865a0.125 0.125 0 0 1 -0.211 0.117h-0.003l-0.934 -0.934 -.294 -.295 3.762 -3.758 1.82 -0.393 0.874 0.874c-1.255 1.102 -2.971 2.201 -5.1 3.268zm5.279 -3.428h-0.002l-0.839 -.839 4.699 -4.125a0.952 0.952 0 0 0 0.119 -.127c-0.148 1.345 -2.029 3.245 -3.977 5.091zm3.657 -6.46l-0.003 -.002a1.822 1.822 0 0 1 2.459 -2.684l-1.61 1.613a0.119 0.119 0 0 0 0 0.169l1.247 1.247a1.817 1.817 0 0 1 -2.093 -.343zm2.578 0a1.714 1.714 0 0 1 -0.271 0.218h-0.001l-1.207 -1.207 1.533 -1.533c0.661 0.72 0.637 1.832 -0.054 2.522zm-3.723 -1.332a0.143 0.143 0 0 0 -0.053 0.157a0.416 0.416 0 0 1 -0.053 0.45a0.14 0.14 0 0 0 0.023 0.197a0.141 0.141 0 0 0 0.084 0.03a0.14 0.14 0 0 0 0.106 -.05a0.691 0.691 0 0 0 0.087 -.751a0.138 0.138 0 0 0 -0.194 -.033z" />
      </svg>
    )
  },
  {
    name: "Figma",
    tier: "small",
    category: "Tools",
    level: "Intermediate",
    duration: "2 Years",
    colorLight: "#a855f7",
    colorDark: "#581c87",
    colorDeep: "#2e1065",
    colorGlow: "rgba(168, 85, 247, 0.5)",
    colorRgb: "168, 85, 247",
    logo: (
      <svg viewBox="0 0 100 150" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style={{ objectFit: "contain" }}>
        <path fill="#F24E1E" d="M25 0h25v50H25a25 25 0 0 1 0-50z" />
        <path fill="#A259FF" d="M25 50h25v50H25a25 25 0 0 1 0-50z" />
        <path fill="#0ACF83" d="M25 100a25 25 0 0 1 25 25 25 25 0 0 1-50 0 25 25 0 0 1 25-25z" />
        <path fill="#1ABC9C" d="M50 50h25v50H50V50z" />
        <path fill="#FF7262" d="M75 25a25 25 0 0 1-25 25H50V0h25a25 25 0 0 1 0 50z" />
      </svg>
    )
  },
  {
    name: "Canva",
    tier: "small",
    category: "Tools",
    level: "Intermediate",
    duration: "2 Years",
    colorLight: "#00C4CC",
    colorDark: "#0e7490",
    colorDeep: "#155e75",
    colorGlow: "rgba(0, 196, 204, 0.5)",
    colorRgb: "0, 196, 204",
    logo: (
      <svg viewBox="0 0 24 24" fill="#00C4CC" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style={{ objectFit: "contain" }}>
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zM6.962 7.68c.754 0 1.337.549 1.405 1.2.069.583-.171 1.097-.822 1.406-.343.171-.48.172-.549.069-.034-.069 0-.137.069-.206.617-.514.617-.926.548-1.508-.034-.378-.308-.618-.583-.618-1.2 0-2.914 2.674-2.674 4.629.103.754.549 1.646 1.509 1.646.308 0 .65-.103.96-.24.5-.264.799-.47 1.097-.8-.073-.885.704-2.046 1.851-2.046.515 0 .926.205.96.583.068.514-.377.582-.514.582s-.378-.034-.378-.17c-.034-.138.309-.07.275-.378-.035-.206-.24-.274-.446-.274-.72 0-1.131.994-1.029 1.611.035.275.172.549.447.549.205 0 .514-.31.617-.755.068-.308.343-.514.583-.514.102 0 .17.034.205.171v.138c-.034.137-.137.548-.102.651 0 .069.034.171.17.171.092 0 .436-.18.777-.459.117-.59.253-1.298.253-1.357.034-.24.137-.48.617-.48.103 0 .171.034.205.171v.138l-.136.617c.445-.583 1.097-.994 1.508-.994.172 0 .309.102.309.274 0 .103 0 .274-.069.446-.137.377-.309.96-.412 1.474 0 .137.035.274.207.274.171 0 .685-.206 1.096-.754l.007-.004c-.002-.068-.007-.134-.007-.202 0-.411.035-.754.104-.994.068-.274.411-.514.617-.514.103 0 .205.069.205.171 0 .035 0 .103-.034.137-.137.446-.24.857-.24 1.269 0 .24.034.582.102.788 0 .034.035.069.07.069.068 0 .548-.445.89-1.028-.308-.206-.48-.549-.48-.96 0-.72.446-1.097.858-1.097.343 0 .617.24.617.72 0 .308-.103.65-.274.96h.102a.77.77 0 0 0 .584-.24.293.293 0 0 1 .134-.117c.335-.425.83-.74 1.41-.74.48 0 .924.205.959.582.068.515-.378.618-.515.618l-.002-.002c-.138 0-.377-.035-.377-.172 0-.137.309-.068.274-.376-.034-.206-.24-.275-.446-.275-.686 0-1.13.891-1.028 1.611.034.275.171.583.445.583.206 0 .515-.308.652-.754.068-.274.343-.514.583-.514.103 0 .17.034.205.171 0 .069 0 .206-.137.652-.17.308-.171.48-.137.617.034.274.171.48.309.583.034.034.068.102.068.102 0 .069-.034.138-.137.138-.034 0-.068 0-.103-.035-.514-.205-.72-.548-.789-.891-.205.24-.445.377-.72.377-.445 0-.89-.411-.96-.926a1.609 1.609 0 0 1 .075-.649c-.203.13-.422.203-.623.203h-.17c-.447.652-.927 1.098-1.27 1.303a.896.896 0 0 1-.377.104c-.068 0-.171-.035-.205-.104-.095-.152-.156-.392-.193-.667-.481.527-1.145.805-1.453.805-.343 0-.548-.206-.582-.55v-.376c.102-.754.377-1.2.377-1.337a.074.074 0 0 0-.069-.07c-.24 0-1.028.824-1.166 1.373l-.103.445c-.068.309-.377.515-.582.515-.103 0-.172-.035-.206-.172v-.137l.046-.233c-.435.31-.87.508-1.075.508-.308 0-.48-.172-.514-.412-.206.274-.445.412-.754.412-.352 0-.696-.24-.862-.593-.244.275-.523.553-.852.764-.48.309-1.028.549-1.68.549-.582 0-1.097-.309-1.371-.583-.412-.377-.651-.96-.686-1.509-.205-1.68.823-3.84 2.4-4.8.378-.205.755-.343 1.132-.343zm9.77 3.291c-.104 0-.172.172-.172.343 0 .274.137.583.309.755a1.74 1.74 0 0 0 .102-.583c0-.343-.137-.515-.24-.515z" />
      </svg>
    )
  },
  {
    name: "Clerk",
    tier: "small",
    category: "Platform",
    level: "Advanced",
    duration: "1.5 Years",
    colorLight: "#6366f1",
    colorDark: "#3730a3",
    colorDeep: "#1e1b4b",
    colorGlow: "rgba(99, 102, 241, 0.6)",
    colorRgb: "99, 102, 241",
    logo: (
      <svg viewBox="0 0 24 24" fill="#6C47FF" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style={{ objectFit: "contain" }}>
        <path d="m21.47 20.829-2.881-2.881a.572.572 0 0 0-.7-.084 6.854 6.854 0 0 1-7.081 0 .576.576 0 0 0-.7.084l-2.881 2.881a.576.576 0 0 0-.103.69.57.57 0 0 0 .166.186 12 12 0 0 0 14.113 0 .58.58 0 0 0 .239-.423.576.576 0 0 0-.172-.453Zm.002-17.668-2.88 2.88a.569.569 0 0 1-.701.084A6.857 6.857 0 0 0 8.724 8.08a6.862 6.862 0 0 0-1.222 3.692 6.86 6.86 0 0 0 .978 3.764.573.573 0 0 1-.083.699l-2.881 2.88a.567.567 0 0 1-.864-.063A11.993 11.993 0 0 1 6.771 2.7a11.99 11.99 0 0 1 14.637-.405.566.566 0 0 1 .232.418.57.57 0 0 1-.168.448Zm-7.118 12.261a3.427 3.427 0 1 0 0-6.854 3.427 3.427 0 0 0 0 6.854Z" />
      </svg>
    )
  },
  {
    name: "Bootstrap",
    tier: "small",
    category: "Frontend",
    level: "Intermediate",
    duration: "2 Years",
    colorLight: "#7952b3",
    colorDark: "#563d7c",
    colorDeep: "#3b0764",
    colorGlow: "rgba(121, 82, 179, 0.5)",
    colorRgb: "121, 82, 179",
    logo: (
      <svg viewBox="0 0 24 24" fill="#7952b3" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style={{ objectFit: "contain" }}>
        <path d="M11.77 11.24H9.956V8.202h2.152c1.17 0 1.834.522 1.834 1.466 0 1.008-.773 1.572-2.174 1.572zm.324 1.206H9.957v3.348h2.231c1.459 0 2.232-.585 2.232-1.685s-.795-1.663-2.326-1.663zM24 11.39v1.218c-1.128.108-1.817.944-2.226 2.268-.407 1.319-.463 2.937-.42 4.186.045 1.3-.968 2.5-2.337 2.5H4.985c-1.37 0-2.383-1.2-2.337-2.5.043-1.249-.013-2.867-.42-4.186-.41-1.324-1.1-2.16-2.228-2.268V11.39c1.128-.108 1.819-.944 2.227-2.268.408-1.319.464-2.937.42-4.186-.045-1.3.968-2.5 2.338-2.5h14.032c1.37 0 2.382 1.2 2.337 2.5-.043 1.249.013 2.867.42 4.186.409 1.324 1.098 2.16 2.226 2.268zm-7.927 2.817c0-1.354-.953-2.333-2.368-2.488v-.057c1.04-.169 1.856-1.135 1.856-2.213 0-1.537-1.213-2.538-3.062-2.538h-4.16v10.172h4.181c2.218 0 3.553-1.086 3.553-2.876z" />
      </svg>
    )
  },
  {
    name: "ShadCN UI",
    tier: "small",
    category: "Platform",
    level: "Advanced",
    duration: "2 Years",
    colorLight: "#f1f5f9",
    colorDark: "#475569",
    colorDeep: "#1e293b",
    colorGlow: "rgba(241, 245, 249, 0.45)",
    colorRgb: "241, 245, 249",
    logo: (
      <svg viewBox="0 0 24 24" fill="#ffffff" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style={{ objectFit: "contain" }}>
        <path d="M22.219 11.784 11.784 22.219c-.407.407-.407 1.068 0 1.476.407.407 1.068.407 1.476 0L23.695 13.26c.407-.408.407-1.069 0-1.476-.408-.407-1.069-.407-1.476 0ZM20.132.305.305 20.132c-.407.407-.407 1.068 0 1.476.408.407 1.069.407 1.476 0L21.608 1.781c.407-.407.407-1.068 0-1.476-.408-.407-1.069-.407-1.476 0Z" />
      </svg>
    )
  },
  {
    name: "Gemini API",
    tier: "small",
    category: "Platform",
    level: "Advanced",
    duration: "1.5 Years",
    colorLight: "#c084fc",
    colorDark: "#6b21a8",
    colorDeep: "#3b0764",
    colorGlow: "rgba(192, 132, 252, 0.6)",
    colorRgb: "192, 132, 252",
    logo: (
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style={{ objectFit: "contain" }}>
        <defs>
          <linearGradient id="gemini-grad-new" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9bc5ff" />
            <stop offset="50%" stopColor="#2b68ff" />
            <stop offset="100%" stopColor="#ff9bf2" />
          </linearGradient>
        </defs>
        <path d="M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58 12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96 2.19.93 3.81 2.55t2.55 3.81" fill="url(#gemini-grad-new)" />
      </svg>
    )
  }
];

// ==========================================
// 2. MAIN TECHNOLOGY PLAYGROUND CONTAINER
// ==========================================
export default function Tech3DPlayground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [initialized, setInitialized] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  
  // Physics state array ref
  const ballsStateRef = useRef<BallState[]>([]);
  // DOM element refs
  const ballsDOMRef = useRef<(HTMLDivElement | null)[]>([]);
  
  // Drag variables refs
  const draggedIndexRef = useRef<number | null>(null);
  const dragOffsetRef = useRef({ x: 0, y: 0 });
  const lastDragTimeRef = useRef(0);
  
  const mouseRef = useRef({ x: 0, y: 0, active: false });
  const rafRef = useRef<number | null>(null);
  const loopRef = useRef<() => void>(() => {});
  const loopRunningRef = useRef(false);

  // Keep loopRef updated with the latest render's loop
  useEffect(() => {
    loopRef.current = loop;
  });

  const loop = () => {
    if (!loopRunningRef.current) return;
    if (!containerRef.current) return;
    const W = containerRef.current.clientWidth;
    const H = containerRef.current.clientHeight;
    
    // Guard: wait until container has size to prevent NaN divisions or oscillations
    if (W === 0 || H === 0) {
      return;
    }

    const isMobile = W < 640;

    // Premium visual sizing hierarchy: Large (150%), Medium (110%), Small (80%) of standard
    const rStd = isMobile ? 21.6 : 28.8;
    const rLarge = rStd * 1.5;
    const rMedium = rStd * 1.1;
    const rSmall = rStd * 0.8;

    const states = ballsStateRef.current;
    if (states.length === 0) {
      return;
    }

    const cx = W / 2;
    const cy = H / 2;
    const time = performance.now() * 0.0015;

    // 1. Solve Single Ball Kinematics & Float & Pointer Deflection
    states.forEach((ball, index) => {
      // Keep radius responsively synchronized
      ball.radius = ball.config.tier === "large" ? rLarge 
                  : ball.config.tier === "medium" ? rMedium
                  : rSmall;
      ball.mass = ball.radius * ball.radius;

      const visualRadius = ball.radius;

      if (index === draggedIndexRef.current) {
        // Enforce boundary logic when dragging
        ball.x = Math.max(visualRadius, Math.min(W - visualRadius, ball.x));
        ball.y = Math.max(visualRadius, Math.min(H - visualRadius, ball.y));
        return;
      }

      // Smooth inertia damping
      ball.vx *= 0.94;
      ball.vy *= 0.94;

      // Gentle Floating motion animation (floating wave drift)
      const floatAngle = (index * 17.3 + time * 1.4) % (Math.PI * 2);
      const floatForce = 0.045;
      ball.vx += Math.cos(floatAngle) * floatForce;
      ball.vy += Math.sin(floatAngle) * floatForce;

      // Spring attraction toward center (Rubber-band regrouping cluster)
      const gDx = cx - ball.x;
      const gDy = cy - ball.y;
      const gDist = Math.sqrt(gDx * gDx + gDy * gDy);
      if (gDist > 1) {
        const gravityStrength = 0.0028;
        ball.vx += gDx * gravityStrength;
        ball.vy += gDy * gravityStrength;
      }

      // Pointer deflection / Repulsive force (Cursor scatter glow repulsion)
      if (mouseRef.current.active) {
        const dx = ball.x - mouseRef.current.x;
        const dy = ball.y - mouseRef.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const deflectionRadius = isMobile ? 90 : 140;

        if (dist < deflectionRadius && dist > 0) {
          const force = Math.pow((deflectionRadius - dist) / deflectionRadius, 2) * 2.8;
          ball.vx += (dx / dist) * force;
          ball.vy += (dy / dist) * force;
        }
      }

      // Kinematics updates
      ball.x += ball.vx;
      ball.y += ball.vy;

      // Elastic Wall bounce
      const bounce = 0.6;
      if (ball.x - visualRadius < 0) {
        ball.x = visualRadius;
        ball.vx = -ball.vx * bounce;
      } else if (ball.x + visualRadius > W) {
        ball.x = W - visualRadius;
        ball.vx = -ball.vx * bounce;
      }
      
      if (ball.y - visualRadius < 0) {
        ball.y = visualRadius;
        ball.vy = -ball.vy * bounce;
      } else if (ball.y + visualRadius > H) {
        ball.y = H - visualRadius;
        ball.vy = -ball.vy * bounce;
      }
    });

    // 2. Solve Inter-Sphere Collisions, Overlap Prevention, and Magnetic Repulsion
    for (let i = 0; i < states.length; i++) {
      for (let j = i + 1; j < states.length; j++) {
        const bi = states[i];
        const bj = states[j];

        const dx = bj.x - bi.x;
        const dy = bj.y - bi.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        // Include a 22% safety margin to prevent visual overlap of logo bounding areas
        const minDist = (bi.radius + bj.radius) * 1.22;

        // A. Soft Magnetic Repulsion (push away gently before collision contact)
        const repulsionRadius = minDist * 1.55;
        if (dist < repulsionRadius && dist > 0) {
          const force = ((repulsionRadius - dist) / repulsionRadius) * 0.14;
          const rx = (dx / dist) * force;
          const ry = (dy / dist) * force;
          if (i !== draggedIndexRef.current) {
            bi.vx -= rx;
            bi.vy -= ry;
          }
          if (j !== draggedIndexRef.current) {
            bj.vx += rx;
            bj.vy += ry;
          }
        }

        // B. Hard Collision boundary resolution (Prevent Overlapping)
        if (dist < minDist && dist > 0) {
          const overlap = minDist - dist;
          const nx = dx / dist;
          const ny = dy / dist;

          const totalMass = bi.mass + bj.mass;
          const pushFactor = 0.65; // High push factor to resolve overlapping quickly
          
          if (i !== draggedIndexRef.current && j !== draggedIndexRef.current) {
            bi.x -= nx * overlap * pushFactor;
            bi.y -= ny * overlap * pushFactor;
            bj.x += nx * overlap * pushFactor;
            bj.y += ny * overlap * pushFactor;
          } else if (i === draggedIndexRef.current) {
            bj.x += nx * overlap * 0.95;
            bj.y += ny * overlap * 0.95;
          } else if (j === draggedIndexRef.current) {
            bi.x -= nx * overlap * 0.95;
            bi.y -= ny * overlap * 0.95;
          }

          // Elastic bounce momentum transfers
          const kx = bi.vx - bj.vx;
          const ky = bi.vy - bj.vy;
          const p = 2 * (nx * kx + ny * ky) / totalMass;
          const restitution = 0.5;

          if (i !== draggedIndexRef.current) {
            bi.vx -= p * bj.mass * nx * restitution;
            bi.vy -= p * bj.mass * ny * restitution;
          }
          if (j !== draggedIndexRef.current) {
            bj.vx += p * bi.mass * nx * restitution;
            bj.vy += p * bi.mass * ny * restitution;
          }
        }
      }
    }

    // 3. Update DOM positions
    states.forEach((ball, index) => {
      const el = ballsDOMRef.current[index];
      if (el) {
        const visualRadius = ball.radius;
        const cx = ball.x - visualRadius;
        const cy = ball.y - visualRadius;
        
        el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;

        // Dynamic depth layering
        const isDragged = index === draggedIndexRef.current;
        const isHovered = index === hoveredIndex;
        el.style.zIndex = isDragged || isHovered ? "999" : String(ball.baseZ);
      }
    });

    if (loopRunningRef.current) {
      rafRef.current = requestAnimationFrame(() => {
        loopRef.current?.();
      });
    }
  };

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;

    const startLoop = () => {
      if (loopRunningRef.current) return;
      loopRunningRef.current = true;
      rafRef.current = requestAnimationFrame(() => {
        loopRef.current?.();
      });
    };

    const stopLoop = () => {
      loopRunningRef.current = false;
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        if (width > 0 && height > 0) {
          const isMobile = width < 640;
          const rStd = isMobile ? 21.6 : 28.8;
          const rLarge = rStd * 1.5;
          const rMedium = rStd * 1.1;
          const rSmall = rStd * 0.8;

          // Responsively update size of elements
          ballsStateRef.current.forEach((ball, index) => {
            const el = ballsDOMRef.current[index];
            if (el) {
              const radius = ball.config.tier === "large" ? rLarge 
                           : ball.config.tier === "medium" ? rMedium
                           : rSmall;
              el.style.width = `${radius * 2}px`;
              el.style.height = `${radius * 2}px`;
            }
          });

          if (ballsStateRef.current.length === 0) {
            // Spawn 18 nodes in a wider spiral cluster layout (Apple Vision Pro cluster concept)
            const cx = width / 2;
            const cy = height / 2;

            const spawned = TECH_BALLS.map((ball, idx) => {
              const radius = ball.tier === "large" ? rLarge 
                           : ball.tier === "medium" ? rMedium
                           : rSmall;

              const angle = (idx / TECH_BALLS.length) * Math.PI * 2.5;
              // Spread distance based on spiral distribution
              const distance = (radius * 1.15) * Math.sqrt(idx + 1);
              const x = cx + Math.cos(angle) * distance + (Math.random() - 0.5) * 8;
              const y = cy + Math.sin(angle) * distance + (Math.random() - 0.5) * 8;
              
              const baseZ = 20 + Math.floor(Math.random() * 20);

              return {
                name: ball.name,
                x: Math.max(radius, Math.min(width - radius, x)),
                y: Math.max(radius, Math.min(height - radius, y)),
                vx: (Math.random() - 0.5) * 1.2,
                vy: (Math.random() - 0.5) * 1.2,
                radius,
                mass: radius * radius,
                baseZ,
                config: ball
              };
            });

            ballsStateRef.current = spawned;

            // Set visual dimensions of newly spawned elements in DOM
            spawned.forEach((ball, index) => {
              const el = ballsDOMRef.current[index];
              if (el) {
                el.style.width = `${ball.radius * 2}px`;
                el.style.height = `${ball.radius * 2}px`;
              }
            });

            setInitialized(true);
          }
          startLoop();
        } else {
          stopLoop();
        }
      }
    });

    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      stopLoop();
    };
  }, []);

  // Drag handles
  const handlePointerDown = (index: number, e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (!containerRef.current) return;
    
    const el = e.currentTarget;
    el.setPointerCapture(e.pointerId);

    draggedIndexRef.current = index;
    const rect = containerRef.current.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    const ball = ballsStateRef.current[index];
    dragOffsetRef.current = {
      x: mx - ball.x,
      y: my - ball.y
    };

    ball.vx = 0;
    ball.vy = 0;
    lastDragTimeRef.current = performance.now();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (draggedIndexRef.current === null || !containerRef.current) return;
    
    const index = draggedIndexRef.current;
    const ball = ballsStateRef.current[index];
    const rect = containerRef.current.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    const targetX = mx - dragOffsetRef.current.x;
    const targetY = my - dragOffsetRef.current.y;

    const now = performance.now();
    const dt = now - lastDragTimeRef.current;
    
    if (dt > 0) {
      const vx = (targetX - ball.x) / (dt * 0.06);
      const vy = (targetY - ball.y) / (dt * 0.06);
      ball.vx = ball.vx * 0.4 + vx * 0.6;
      ball.vy = ball.vy * 0.4 + vy * 0.6;
    }

    ball.x = targetX;
    ball.y = targetY;
    lastDragTimeRef.current = now;
  };

  const handlePointerUp = (index: number, e: React.PointerEvent<HTMLDivElement>) => {
    if (draggedIndexRef.current === index) {
      draggedIndexRef.current = null;
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleContainerPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseRef.current.x = e.clientX - rect.left;
    mouseRef.current.y = e.clientY - rect.top;
    mouseRef.current.active = true;
  };

  const handleContainerPointerLeave = () => {
    mouseRef.current.active = false;
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handleContainerPointerMove}
      onPointerLeave={handleContainerPointerLeave}
      className="w-full h-full min-h-[480px] relative overflow-hidden bg-white/[0.01] border border-white/5 backdrop-blur-xl rounded-3xl p-6 select-none cursor-default shadow-2xl"
    >
      <style>{`
        .ball-shadow {
          box-shadow: inset -3px -3px 8px rgba(0, 0, 0, 0.65), 
                      inset 3px 3px 8px rgba(255, 255, 255, 0.08);
        }
        .floor-shadow {
          opacity: 0.3;
          transform: translateX(-50%) scale(0.9);
          transition: opacity 0.3s ease, transform 0.3s ease;
        }
        .group:hover .floor-shadow {
          opacity: 0.6;
          transform: translateX(-50%) scale(1.15);
        }
        .logo-wrapper {
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .group:hover .logo-wrapper {
          transform: scale(1.1) translateY(-1px);
        }
        .group:active .logo-wrapper {
          transform: scale(0.92);
        }
        .glass-sphere {
          backdrop-filter: blur(8px);
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
        }
      `}</style>

      {/* Background blueprint grid schematic */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none -z-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85%] h-[85%] border border-white/[0.008] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[55%] h-[55%] border border-white/[0.005] rounded-full pointer-events-none" />

      {/* Ambient glassmorphic highlights */}
      <div className="absolute top-10 left-10 w-48 h-48 bg-primary/4 rounded-full blur-[80px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-48 h-48 bg-purple-500/4 rounded-full blur-[80px] pointer-events-none -z-10" />

      {/* Cluster Nodes */}
      <div className="w-full h-full absolute inset-0 overflow-hidden pointer-events-none z-10">
        {TECH_BALLS.map((ball, index) => (
          <BallItem
            key={ball.name}
            index={index}
            config={ball}
            initialized={initialized}
            isHovered={hoveredIndex === index}
            onHoverStart={setHoveredIndex}
            onHoverEnd={() => setHoveredIndex(null)}
            onDown={handlePointerDown}
            onMove={handlePointerMove}
            onUp={handlePointerUp}
            ref={(el) => {
              ballsDOMRef.current[index] = el;
            }}
          />
        ))}
      </div>
    </div>
  );
}

// ==========================================
// 3. INDIVIDUAL BALL ITEM (GLASS SPHERE)
// ==========================================
interface BallItemProps {
  index: number;
  config: TechBallConfig;
  initialized: boolean;
  isHovered: boolean;
  onHoverStart: (index: number) => void;
  onHoverEnd: () => void;
  onDown: (index: number, e: React.PointerEvent<HTMLDivElement>) => void;
  onMove: (e: React.PointerEvent<HTMLDivElement>) => void;
  onUp: (index: number, e: React.PointerEvent<HTMLDivElement>) => void;
}

const BallItem = React.forwardRef<HTMLDivElement, BallItemProps>(
  ({ index, config, initialized, isHovered, onHoverStart, onHoverEnd, onDown, onMove, onUp }, ref) => {
    return (
      <div
        ref={ref}
        onPointerDown={(e) => onDown(index, e)}
        onPointerMove={onMove}
        onPointerUp={(e) => onUp(index, e)}
        onPointerEnter={() => onHoverStart(index)}
        onPointerLeave={onHoverEnd}
        className="absolute select-none pointer-events-auto touch-none group"
        style={
          initialized 
            ? ({ 
                left: 0, 
                top: 0,
                "--ball-color-rgb": config.colorRgb,
                willChange: "transform"
              } as React.CSSProperties)
            : ({ 
                left: "50%", 
                top: "50%", 
                transform: "translate(-50%, -50%)",
                "--ball-color-rgb": config.colorRgb,
                willChange: "transform"
              } as React.CSSProperties)
        }
      >
        <div className="w-full h-full relative select-none pointer-events-none">
          {/* Apple Vision Pro Style Floating Details Tooltip popup */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.92 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="absolute left-1/2 -translate-x-1/2 bottom-full mb-3.5 z-50 w-44 bg-[#080812]/92 border border-white/10 backdrop-blur-2xl rounded-2xl p-3.5 shadow-[0_12px_36px_rgba(0,0,0,0.7),0_0_20px_rgba(var(--ball-color-rgb),0.15)] pointer-events-none select-none text-left"
              >
                {/* Tech Header */}
                <div className="flex items-center gap-1.5 border-b border-white/10 pb-1.5 mb-2">
                  <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: config.colorLight }} />
                  <span className="text-[10px] font-mono font-bold text-white uppercase tracking-wider truncate">{config.name}</span>
                </div>
                {/* Details list */}
                <div className="space-y-1 font-mono text-[9px] text-zinc-400">
                  <div className="flex justify-between">
                    <span>EXP_LEVEL:</span>
                    <span className="text-white font-bold" style={{ color: config.colorLight }}>{config.level}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>DURATION:</span>
                    <span className="text-white font-bold">{config.duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>CATEGORY:</span>
                    <span className="text-zinc-300 font-bold">{config.category}</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Interactive Glow Back-shadow overlay */}
          <div
            className="absolute inset-0 rounded-full opacity-10 transition-opacity duration-300 group-hover:opacity-50 pointer-events-none -z-10"
            style={{
              background: `radial-gradient(circle at center, rgba(${config.colorRgb}, 0.5) 0%, transparent 70%)`
            }}
          />

          {/* Ambient floor shadow */}
          <div 
            className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-[75%] h-1.5 pointer-events-none z-0 floor-shadow"
            style={{
              background: "radial-gradient(ellipse at center, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0) 75%)"
            }}
          />

          {/* Clean Glass Marble Sphere */}
          <div
            className="w-full h-full rounded-full relative flex items-center justify-center border overflow-hidden glass-sphere ball-shadow"
            style={{
              background: `linear-gradient(135deg, rgba(${config.colorRgb}, 0.12) 0%, rgba(10, 10, 20, 0.75) 100%)`,
              borderColor: isHovered ? config.colorLight : `rgba(${config.colorRgb}, 0.22)`,
              boxShadow: isHovered 
                ? `inset -3px -3px 8px rgba(0, 0, 0, 0.65), inset 3px 3px 8px rgba(255, 255, 255, 0.08), 0 0 15px rgba(${config.colorRgb}, 0.35)`
                : `inset -3px -3px 8px rgba(0, 0, 0, 0.65), inset 3px 3px 8px rgba(255, 255, 255, 0.08)`
            }}
          >
            {/* Inner bottom-right highlight reflection */}
            <div
              className="absolute inset-0 rounded-full pointer-events-none z-0"
              style={{
                background: `radial-gradient(circle at 75% 75%, rgba(${config.colorRgb}, 0.35) 0%, transparent 60%)`
              }}
            />

            {/* Crisp Vector SVG Logo inside glass */}
            <div 
              className="z-10 transition-transform duration-300 pointer-events-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)] flex items-center justify-center logo-wrapper"
              style={{
                width: config.tier === "large" ? "70%" : config.tier === "medium" ? "60%" : "55%",
                height: config.tier === "large" ? "70%" : config.tier === "medium" ? "60%" : "55%"
              }}
            >
              {config.logo}
            </div>

            {/* Volumetric Spherical Shading Overlay */}
            <div
              className="absolute inset-0 rounded-full pointer-events-none z-20"
              style={{
                background: "radial-gradient(circle at 35% 35%, rgba(255, 255, 255, 0.08) 0%, rgba(0, 0, 0, 0.25) 60%, rgba(0, 0, 0, 0.65) 100%)"
              }}
            />

            {/* Specular highlights for realistic reflections */}
            <div
              className="absolute top-[4%] left-[12%] right-[12%] h-[35%] rounded-t-full pointer-events-none z-20"
              style={{
                background: "linear-gradient(to bottom, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.02) 75%, transparent 100%)"
              }}
            />
            <div
              className="absolute top-[8%] left-[20%] w-[12%] h-[12%] pointer-events-none z-20"
              style={{
                background: "radial-gradient(circle at center, rgba(255, 255, 255, 0.5) 0%, rgba(255, 255, 255, 0) 70%)"
              }}
            />
          </div>
        </div>
      </div>
    );
  }
);

BallItem.displayName = "BallItem";

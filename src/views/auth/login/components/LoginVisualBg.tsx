import { motion } from 'framer-motion';
import styles from '../styles.module.css';

const CUBES = [
  { left: '6%', top: '10%', size: 40, delay: 0, rotate: 12 },
  { left: '68%', top: '14%', size: 32, delay: 0.6, rotate: -8 },
  { left: '78%', top: '52%', size: 36, delay: 1.1, rotate: 18 },
  { left: '12%', top: '62%', size: 28, delay: 0.3, rotate: -14 },
  { left: '52%', top: '74%', size: 24, delay: 0.9, rotate: 6 },
  { left: '38%', top: '22%', size: 20, delay: 1.4, rotate: -6 },
];

const HEX_RINGS = [
  { left: '18%', top: '22%', size: 280, opacity: 0.035, delay: 0 },
  { left: '8%', top: '30%', size: 360, opacity: 0.025, delay: 0.5 },
  { left: '28%', top: '38%', size: 220, opacity: 0.03, delay: 1 },
];

/** 全页科技背景（电路纹理 + 六边形 + 悬浮方块） */
export function LoginVisualBg() {
  return (
    <div className={styles.visualBg} aria-hidden>
      <div className={styles.bgGradient} />
      <div className={styles.circuitPattern} />

      <div className={styles.bgLinesFade}>
        <div className={styles.gridDots} />

        {HEX_RINGS.map((ring, i) => (
          <motion.svg
            key={i}
            className={styles.hexRing}
            style={{ left: ring.left, top: ring.top, width: ring.size, height: ring.size }}
            viewBox="0 0 200 200"
            animate={{ opacity: [ring.opacity * 0.6, ring.opacity, ring.opacity * 0.6], rotate: [0, 2, 0] }}
            transition={{ duration: 8 + i, repeat: Infinity, delay: ring.delay, ease: 'easeInOut' }}
          >
            <polygon
              points="100,10 185,55 185,145 100,190 15,145 15,55"
              fill="none"
              stroke="rgba(22,119,255,0.14)"
              strokeWidth="0.55"
            />
          </motion.svg>
        ))}

        <svg className={styles.circuitSvg} viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
          <path
            d="M60 100 H280 V180 H480 M480 100 V260 H680 M680 180 H900 V300 M180 380 H380 V500 H580 M580 420 H860 V540"
            stroke="rgba(22,119,255,0.07)"
            strokeWidth="0.75"
            fill="none"
          />
          <path
            d="M980 120 H1060 V220 H1140 M30 580 H150 V660 H270 M880 600 H1020 V700"
            stroke="rgba(22,119,255,0.05)"
            strokeWidth="0.75"
            fill="none"
          />
          <path
            d="M320 60 V140 M520 200 V320 M720 280 V400"
            stroke="rgba(22,119,255,0.04)"
            strokeWidth="0.55"
            strokeDasharray="3 10"
            fill="none"
          />
          {[
            [280, 100],
            [480, 180],
            [680, 260],
            [380, 380],
            [580, 420],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="2" fill="rgba(22,119,255,0.1)" />
          ))}
        </svg>

        {CUBES.map((cube, i) => (
          <motion.div
            key={i}
            className={styles.floatCube}
            style={{
              left: cube.left,
              top: cube.top,
              width: cube.size,
              height: cube.size,
              rotate: `${cube.rotate}deg`,
            }}
            animate={{ y: [0, -12, 0], opacity: [0.28, 0.55, 0.28] }}
            transition={{ duration: 5 + i * 0.5, repeat: Infinity, delay: cube.delay, ease: 'easeInOut' }}
          />
        ))}
      </div>
    </div>
  );
}

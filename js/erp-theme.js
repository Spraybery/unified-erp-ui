// Unified Utilitarian ERP 12-Theme Engine (ES Module)
// Includes 2026 harmonized minimalist semantic tokens (cool/warm/earth)
// https://github.com/Spraybery/unified-erp-ui

export const ERP_THEME_STORAGE_KEY = 'erp_theme_v1';

const SEM_COOL = {
  ok: '#065F46',   okBg: '#ECFDF5',   okBorder: '#A7F3D0',   okIcon: '#059669',
  warn: '#92400E', warnBg: '#FFFBEB', warnBorder: '#FDE68A', warnIcon: '#D97706',
  err: '#991B1B',  errBg: '#FEF2F2',  errBorder: '#FECACA',  errIcon: '#DC2626',
  info: '#075985', infoBg: '#F0F9FF', infoBorder: '#BAE6FD', infoIcon: '#0284C7',
};

const SEM_WARM = {
  ok: '#166534',   okBg: '#F0FDF4',   okBorder: '#BBF7D0',   okIcon: '#16A34A',
  warn: '#9A3412', warnBg: '#FFF7ED', warnBorder: '#FED7AA', warnIcon: '#EA580C',
  err: '#9F1239',  errBg: '#FFF1F2',  errBorder: '#FECDD3',  errIcon: '#E11D48',
  info: '#3730A3', infoBg: '#EEF2FF', infoBorder: '#C7D2FE', infoIcon: '#4F46E5',
};

const SEM_EARTH = {
  ok: '#3F6212',   okBg: '#F7FEE7',   okBorder: '#D9F99D',   okIcon: '#65A30D',
  warn: '#854D0E', warnBg: '#FEFCE8', warnBorder: '#FEF08A', warnIcon: '#CA8A04',
  err: '#9A3412',  errBg: '#FFF7ED',  errBorder: '#FED7AA',  errIcon: '#C2410C',
  info: '#115E59', infoBg: '#F0FDFA', infoBorder: '#99F6E4', infoIcon: '#0F766E',
};

export const ERP_THEMES = {
  cerulean: {
    label: 'Cerulean (Default)',
    bg: '#F2F7FA', topbar: '#FAFDFE', surfaceAlt: '#F5F9FC', headBg: '#E9F1F7',
    border: '#CFE0EC', btnBorder: '#BDD3E3', rowBorder: '#E7F0F6', tabsBg: '#DDE9F2',
    heading: '#112233', text: '#1B3045', muted: '#4E667D', mono: '#3C5369',
    rail: '#162636', railBorder: '#22394F', railText: '#E2EDF5', railMuted: '#92ADC4',
    railHover: '#1E3347', railActive: '#254059', railScroll: '#365B7D',
    accent: '#0369A1', accentHover: '#075985', accentDark: '#0C4A6E', accentLight: '#38BDF8',
    accentRing: 'rgba(3, 105, 161, 0.15)', ...SEM_COOL,
  },
  amber: {
    label: 'Amber Cocoa (LUZ)',
    bg: '#F5F2EB', topbar: '#FCFBF8', surfaceAlt: '#FAF8F3', headBg: '#F8F6F0',
    border: '#DFDAD0', btnBorder: '#D6D0C4', rowBorder: '#F2EFE8', tabsBg: '#E8E3D8',
    heading: '#1C1917', text: '#1C1917', muted: '#78716C', mono: '#57534E',
    rail: '#2B2520', railBorder: '#3B332C', railText: '#E7E5E4', railMuted: '#A8A29E',
    railHover: '#3B332C', railActive: '#3F362E', railScroll: '#574C43',
    accent: '#B45309', accentHover: '#92400E', accentDark: '#92400E', accentLight: '#F59E0B',
    accentRing: 'rgba(180, 83, 9, 0.14)', ...SEM_WARM,
  },
  navy: {
    label: 'Executive Navy',
    bg: '#F3F6FA', topbar: '#FBFCFE', surfaceAlt: '#F6F8FC', headBg: '#EBF0F7',
    border: '#D3DCE8', btnBorder: '#C2CFE0', rowBorder: '#E9EEF6', tabsBg: '#E0E7F2',
    heading: '#111B2E', text: '#1B2740', muted: '#52627D', mono: '#3F4F6B',
    rail: '#132038', railBorder: '#1E3254', railText: '#E3EAF5', railMuted: '#93A7C7',
    railHover: '#1B2D4D', railActive: '#22385E', railScroll: '#355385',
    accent: '#1D4ED8', accentHover: '#1E40AF', accentDark: '#1E3A8A', accentLight: '#EAB308',
    accentRing: 'rgba(29, 78, 216, 0.15)', ...SEM_COOL,
    info: '#1E40AF', infoBg: '#EFF6FF', infoBorder: '#BFDBFE', infoIcon: '#2563EB',
  },
  emerald: {
    label: 'Emerald Ledger',
    bg: '#F2F7F5', topbar: '#FCFDFD', surfaceAlt: '#F6FAF8', headBg: '#EAF3EF',
    border: '#CBD8D3', btnBorder: '#BBCBC5', rowBorder: '#E5EFEA', tabsBg: '#DDE9E4',
    heading: '#0F172A', text: '#1E293B', muted: '#475569', mono: '#334155',
    rail: '#0B0F19', railBorder: '#1E293B', railText: '#E2E8F0', railMuted: '#94A3B8',
    railHover: '#151E30', railActive: '#064E3B', railScroll: '#059669',
    accent: '#059669', accentHover: '#047857', accentDark: '#047857', accentLight: '#10B981',
    accentRing: 'rgba(5, 150, 105, 0.16)', ...SEM_COOL,
  },
  teal: {
    label: 'Teal Slate',
    bg: '#F1F7F7', topbar: '#FAFCFC', surfaceAlt: '#F5FAFA', headBg: '#E8F2F2',
    border: '#CCE0E0', btnBorder: '#BAD3D3', rowBorder: '#E6F0F0', tabsBg: '#DCEAEA',
    heading: '#0F2429', text: '#193238', muted: '#4D6B70', mono: '#3B575C',
    rail: '#112A30', railBorder: '#1B3E47', railText: '#E1F0F2', railMuted: '#8FB6BD',
    railHover: '#183840', railActive: '#1F4752', railScroll: '#2E616E',
    accent: '#0F766E', accentHover: '#115E59', accentDark: '#115E59', accentLight: '#2DD4BF',
    accentRing: 'rgba(15, 118, 110, 0.15)', ...SEM_COOL,
    info: '#115E59', infoBg: '#F0FDFA', infoBorder: '#99F6E4', infoIcon: '#0D9488',
  },
  sage: {
    label: 'Sage Forest',
    bg: '#F2F6F3', topbar: '#FAFCFB', surfaceAlt: '#F5F9F6', headBg: '#EDF3EE',
    border: '#D2DDD5', btnBorder: '#C3D1C7', rowBorder: '#E9F0EB', tabsBg: '#E1EAE4',
    heading: '#13261F', text: '#1C2E27', muted: '#55695F', mono: '#43574E',
    rail: '#1B3028', railBorder: '#264237', railText: '#E3EFE9', railMuted: '#9AB8AA',
    railHover: '#243F34', railActive: '#2B4C3F', railScroll: '#3B6353',
    accent: '#276749', accentHover: '#1E5039', accentDark: '#1C4A35', accentLight: '#34D399',
    accentRing: 'rgba(39, 103, 73, 0.15)', ...SEM_EARTH,
  },
  terracotta: {
    label: 'Terracotta',
    bg: '#F7F2EE', topbar: '#FCF9F7', surfaceAlt: '#FAF6F3', headBg: '#F4ECE6',
    border: '#E2D6CE', btnBorder: '#D5C6BC', rowBorder: '#F2EAE4', tabsBg: '#EAE0D8',
    heading: '#241612', text: '#2D1D18', muted: '#6E5A50', mono: '#59463D',
    rail: '#3A1F16', railBorder: '#4F2B1F', railText: '#F4EAE4', railMuted: '#C7A89A',
    railHover: '#4A281D', railActive: '#572F22', railScroll: '#73402F',
    accent: '#C2410C', accentHover: '#9A3412', accentDark: '#9A3412', accentLight: '#FB923C',
    accentRing: 'rgba(194, 65, 12, 0.15)', ...SEM_WARM,
  },
  burgundy: {
    label: 'Burgundy',
    bg: '#F7F2F4', topbar: '#FCFAFB', surfaceAlt: '#FAF5F7', headBg: '#F3EAEF',
    border: '#E1D4D9', btnBorder: '#D4C3CA', rowBorder: '#F1E8EC', tabsBg: '#E8DCE1',
    heading: '#24131B', text: '#2D1922', muted: '#6E5761', mono: '#57424B',
    rail: '#361724', railBorder: '#4B2132', railText: '#F3E6EB', railMuted: '#C5A0AE',
    railHover: '#461F2F', railActive: '#542538', railScroll: '#6F344C',
    accent: '#9F1239', accentHover: '#831030', accentDark: '#831030', accentLight: '#FB7185',
    accentRing: 'rgba(159, 18, 57, 0.15)', ...SEM_WARM,
    err: '#881337', errBg: '#FFF1F2', errBorder: '#FECDD3', errIcon: '#BE123C',
  },
  indigo: {
    label: 'Indigo',
    bg: '#F3F5FA', topbar: '#FBFCFE', surfaceAlt: '#F6F8FC', headBg: '#ECEFF7',
    border: '#D5DCE8', btnBorder: '#C5CEE0', rowBorder: '#EAEEF6', tabsBg: '#E1E6F0',
    heading: '#151B33', text: '#1E253E', muted: '#56617D', mono: '#424D69',
    rail: '#1B213B', railBorder: '#283157', railText: '#E4E8F5', railMuted: '#9CA7C9',
    railHover: '#252E52', railActive: '#2E3966', railScroll: '#435087',
    accent: '#4338CA', accentHover: '#3730A3', accentDark: '#312E81', accentLight: '#818CF8',
    accentRing: 'rgba(67, 56, 202, 0.15)', ...SEM_COOL,
    info: '#3730A3', infoBg: '#EEF2FF', infoBorder: '#C7D2FE', infoIcon: '#4F46E5',
  },
  violet: {
    label: 'Violet',
    bg: '#F6F4FA', topbar: '#FCFBFD', surfaceAlt: '#F8F6FC', headBg: '#EFEBF7',
    border: '#DCD5E8', btnBorder: '#CEC5E0', rowBorder: '#EEEAF6', tabsBg: '#E5E0F0',
    heading: '#1E142E', text: '#2A1D3D', muted: '#62547A', mono: '#4E4166',
    rail: '#251836', railBorder: '#36244F', railText: '#ECE6F5', railMuted: '#B09FC9',
    railHover: '#312047', railActive: '#3D2859', railScroll: '#563A7D',
    accent: '#6D28D9', accentHover: '#5B21B6', accentDark: '#4C1D95', accentLight: '#C084FC',
    accentRing: 'rgba(109, 40, 217, 0.15)', ...SEM_COOL,
    info: '#5B21B6', infoBg: '#F5F3FF', infoBorder: '#DDD6FE', infoIcon: '#7C3AED',
  },
  olive: {
    label: 'Olive Grove',
    bg: '#F6F6F0', topbar: '#FCFBF8', surfaceAlt: '#F9F9F4', headBg: '#EFF0E6',
    border: '#DCDED0', btnBorder: '#CED1BF', rowBorder: '#EFEFE7', tabsBg: '#E6E8DA',
    heading: '#1D2116', text: '#282E1F', muted: '#606852', mono: '#4C5440',
    rail: '#24291C', railBorder: '#343B28', railText: '#ECEEE6', railMuted: '#A8B097',
    railHover: '#2F3624', railActive: '#3A422D', railScroll: '#525E3F',
    accent: '#4D6B2A', accentHover: '#3D5521', accentDark: '#364B1D', accentLight: '#B5C95A',
    accentRing: 'rgba(77, 107, 42, 0.15)', ...SEM_EARTH,
  },
  graphite: {
    label: 'Graphite',
    bg: '#F4F5F6', topbar: '#FCFCFD', surfaceAlt: '#F7F8F9', headBg: '#ECEEF0',
    border: '#D7DBE0', btnBorder: '#C6CCD4', rowBorder: '#EBEEF2', tabsBg: '#E2E5EA',
    heading: '#111827', text: '#1F2937', muted: '#5A6473', mono: '#444E5C',
    rail: '#1B1E23', railBorder: '#2A2F37', railText: '#E5E7EB', railMuted: '#9CA3AF',
    railHover: '#252A32', railActive: '#303640', railScroll: '#4B5563',
    accent: '#334155', accentHover: '#1E293B', accentDark: '#0F172A', accentLight: '#CBD5E1',
    accentRing: 'rgba(51, 65, 85, 0.14)', ...SEM_COOL,
  },
};

export function getSavedErpTheme(fallback = 'cerulean', storageKey = ERP_THEME_STORAGE_KEY) {
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved && Object.prototype.hasOwnProperty.call(ERP_THEMES, saved)) {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return Object.prototype.hasOwnProperty.call(ERP_THEMES, fallback) ? fallback : 'cerulean';
}

export function applyErpTheme(themeKey, persist = true, storageKey = ERP_THEME_STORAGE_KEY) {
  const key = Object.prototype.hasOwnProperty.call(ERP_THEMES, themeKey) ? themeKey : 'cerulean';
  const t = ERP_THEMES[key];
  const root = document.documentElement;
  if (!root) return key;

  root.style.setProperty('--erp-bg', t.bg);
  root.style.setProperty('--erp-topbar', t.topbar);
  root.style.setProperty('--erp-surface', '#FFFFFF');
  root.style.setProperty('--erp-surface-alt', t.surfaceAlt);
  root.style.setProperty('--erp-head-bg', t.headBg);
  root.style.setProperty('--erp-border', t.border);
  root.style.setProperty('--erp-btn-border', t.btnBorder);
  root.style.setProperty('--erp-row-border', t.rowBorder);
  root.style.setProperty('--erp-tabs-bg', t.tabsBg);
  root.style.setProperty('--erp-heading', t.heading);
  root.style.setProperty('--erp-text', t.text);
  root.style.setProperty('--erp-muted', t.muted);
  root.style.setProperty('--erp-mono', t.mono);
  root.style.setProperty('--erp-rail', t.rail);
  root.style.setProperty('--erp-rail-border', t.railBorder);
  root.style.setProperty('--erp-rail-text', t.railText);
  root.style.setProperty('--erp-rail-muted', t.railMuted);
  root.style.setProperty('--erp-rail-hover', t.railHover);
  root.style.setProperty('--erp-rail-active', t.railActive);
  root.style.setProperty('--erp-rail-scroll', t.railScroll);
  root.style.setProperty('--erp-accent', t.accent);
  root.style.setProperty('--erp-accent-hover', t.accentHover);
  root.style.setProperty('--erp-accent-dark', t.accentDark);
  root.style.setProperty('--erp-accent-light', t.accentLight);
  root.style.setProperty('--erp-accent-ring', t.accentRing);
  root.style.setProperty('--erp-on-accent', '#FFFFFF');
  root.style.setProperty('--erp-ok', t.ok);
  root.style.setProperty('--erp-ok-bg', t.okBg);
  root.style.setProperty('--erp-ok-border', t.okBorder);
  root.style.setProperty('--erp-ok-icon', t.okIcon);
  root.style.setProperty('--erp-warn', t.warn);
  root.style.setProperty('--erp-warn-bg', t.warnBg);
  root.style.setProperty('--erp-warn-border', t.warnBorder);
  root.style.setProperty('--erp-warn-icon', t.warnIcon);
  root.style.setProperty('--erp-err', t.err);
  root.style.setProperty('--erp-err-bg', t.errBg);
  root.style.setProperty('--erp-err-border', t.errBorder);
  root.style.setProperty('--erp-err-icon', t.errIcon);
  root.style.setProperty('--erp-info', t.info);
  root.style.setProperty('--erp-info-bg', t.infoBg);
  root.style.setProperty('--erp-info-border', t.infoBorder);
  root.style.setProperty('--erp-info-icon', t.infoIcon);
  root.setAttribute('data-erp-theme', key);

  if (persist) {
    try {
      localStorage.setItem(storageKey, key);
    } catch {
      // ignore storage errors
    }
  }
  return key;
}

export function initErpTheme(fallback = 'cerulean', storageKey = ERP_THEME_STORAGE_KEY) {
  return applyErpTheme(getSavedErpTheme(fallback, storageKey), false, storageKey);
}

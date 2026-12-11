import Chip from '@mui/material/Chip';

/**
 * Chip semántico con los colores institucionales del dominio.
 */
const TagChip = ({ label, color = '#17427A', background = '#E9F1FB', icon, size = 'small', sx = {} }) => (
  <Chip
    label={label}
    size={size}
    icon={icon}
    sx={{
      color,
      backgroundColor: background,
      fontWeight: 700,
      fontSize: size === 'small' ? 11.5 : 13,
      border: `1px solid ${color}22`,
      '& .MuiChip-icon': { color, fontSize: 15 },
      ...sx,
    }}
  />
);

export default TagChip;

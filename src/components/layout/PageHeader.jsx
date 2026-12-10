import { Box, Typography } from '@mui/material';

/**
 * Encabezado de página reutilizable: eyebrow, título, descripción y acción.
 */
const PageHeader = ({ eyebrow, title, description, action, sx = {} }) => (
  <Box sx={{ mb: { xs: 3, md: 3.5 }, ...sx }}>
    <Box
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        justifyContent: 'space-between',
        alignItems: { xs: 'flex-start', sm: 'flex-end' },
        gap: 2,
      }}
    >
      <Box sx={{ minWidth: 0 }}>
        {eyebrow && (
          <Typography
            variant="overline"
            sx={{ color: 'primary.main', fontSize: 11, display: 'block', mb: 0.6 }}
          >
            {eyebrow}
          </Typography>
        )}
        <Typography
          variant="h3"
          component="h1"
          sx={{ fontSize: { xs: '1.7rem', sm: '2.15rem' }, lineHeight: 1.16 }}
        >
          {title}
        </Typography>
        {description && (
          <Typography
            color="text.secondary"
            sx={{ mt: 1, maxWidth: 760, fontSize: { xs: 13.5, sm: 14.5 } }}
          >
            {description}
          </Typography>
        )}
      </Box>
      {action && (
        <Box
          sx={{
            flexShrink: 0,
            width: { xs: '100%', sm: 'auto' },
            '& > .MuiButton-root, & > .MuiStack-root': {
              width: { xs: '100%', sm: 'auto' },
            },
          }}
        >
          {action}
        </Box>
      )}
    </Box>
  </Box>
);

export default PageHeader;

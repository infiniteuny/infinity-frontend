import { Theme } from '@mui/material';

export function getRichTextContentSx(theme: Theme) {
  return {
    color: theme.vars?.palette.onSurface.main,
    lineHeight: 1.75,
    wordBreak: 'break-word',
    '& p': {
      m: 0,
      mb: 1.75,
      '&:last-child': {
        mb: 0,
      },
    },
    '& h1': {
      fontSize: '1.5rem',
      fontWeight: 700,
      lineHeight: 1.3,
      mt: 3,
      mb: 1.25,
      '&:first-of-type': {
        mt: 0,
      },
    },
    '& h2': {
      fontSize: '1.25rem',
      fontWeight: 700,
      lineHeight: 1.35,
      mt: 2.5,
      mb: 1,
      '&:first-of-type': {
        mt: 0,
      },
    },
    '& h3': {
      fontSize: '1.125rem',
      fontWeight: 600,
      lineHeight: 1.4,
      mt: 2,
      mb: 0.75,
      '&:first-of-type': {
        mt: 0,
      },
    },
    '& ul': {
      listStyleType: 'disc',
      pl: 3,
      my: 1.5,
    },
    '& ol': {
      listStyleType: 'decimal',
      pl: 3,
      my: 1.5,
    },
    '& li': {
      my: 0.5,
      '& > p': {
        mb: 0.5,
      },
    },
    '& blockquote': {
      borderLeft: '3px solid',
      borderColor: theme.vars?.palette.primary.main,
      pl: 2.5,
      ml: 0,
      mr: 0,
      my: 2,
      color: theme.vars?.palette.onSurfaceVariant.main,
      fontStyle: 'italic',
    },
    '& code': {
      bgcolor: theme.vars?.palette.surfaceContainerHigh.main,
      px: 0.75,
      py: 0.25,
      borderRadius: 1,
      fontFamily: 'var(--font-source-code-pro), monospace',
      fontSize: '0.875em',
    },
    '& pre': {
      bgcolor: theme.vars?.palette.surfaceContainerHigh.main,
      p: 2,
      borderRadius: 2,
      overflowX: 'auto',
      my: 2,
      '& code': {
        bgcolor: 'transparent',
        p: 0,
        borderRadius: 0,
        fontSize: '0.875rem',
      },
    },
    '& a': {
      color: theme.vars?.palette.primary.main,
      fontWeight: 500,
      textDecoration: 'underline',
      textUnderlineOffset: '3px',
    },
    '& hr': {
      border: 0,
      borderTop: '1px solid',
      borderColor: theme.vars?.palette.outlineVariant,
      my: 2.5,
    },
  };
}

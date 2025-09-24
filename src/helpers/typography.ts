export const FONT_SIZES = {
  heading: 28,
  subheading: 20,
  body: 16,
  small: 14,
  tiny: 12,
} as const;

export const FONT_WEIGHTS = {
  regular: '400',
  medium: '500',
  bold: '700',
} as const;

export const FONT_FAMILY = {
  regular: 'Roboto',
  medium: 'Roboto',
  bold: 'Roboto',
} as const;

export const TYPO = {
  heading: {
    fontSize: FONT_SIZES.heading,
    fontWeight: FONT_WEIGHTS.bold,
    fontFamily: FONT_FAMILY.bold,
  },
  subheading: {
    fontSize: FONT_SIZES.subheading,
    fontWeight: FONT_WEIGHTS.medium,
    fontFamily: FONT_FAMILY.medium,
  },
  body: {
    fontSize: FONT_SIZES.body,
    fontWeight: FONT_WEIGHTS.regular,
    fontFamily: FONT_FAMILY.regular,
  },
  small: {
    fontSize: FONT_SIZES.small,
    fontWeight: FONT_WEIGHTS.regular,
    fontFamily: FONT_FAMILY.regular,
  },
  tiny: {
    fontSize: FONT_SIZES.tiny,
    fontWeight: FONT_WEIGHTS.regular,
    fontFamily: FONT_FAMILY.regular,
  },
};
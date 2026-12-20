// SportClub visual system. Components consume tokens here and never write hex values.
import { StyleSheet } from 'react-native'
import tokens from './design-tokens.json'

export const colors = tokens
export const layout = { pageGutter: 20 }

export const s = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: tokens.canvas,
  },
  frame: {
    flex: 1,
    width: '100%',
    backgroundColor: tokens.canvas,
  },
  content: {
    flexGrow: 1,
    gap: 18,
    paddingHorizontal: layout.pageGutter,
    paddingTop: 12,
    paddingBottom: 28,
  },
  status: { display: 'none' },
  statusText: { display: 'none' },
  header: {
    gap: 5,
    paddingBottom: 4,
  },
  id: {
    color: tokens.primary,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  title: {
    color: tokens.ink,
    fontSize: 34,
    lineHeight: 39,
    fontWeight: '800',
    letterSpacing: -0.8,
  },
  subtitle: {
    color: tokens.ink,
    fontSize: 16,
    lineHeight: 23,
  },
  muted: {
    color: tokens.muted,
    fontSize: 13,
    lineHeight: 19,
  },
  label: {
    color: tokens.ink,
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 7,
  },
  input: {
    minHeight: 52,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: tokens.line,
    backgroundColor: tokens.surface,
    color: tokens.ink,
    fontSize: 16,
    paddingHorizontal: 16,
  },
  inputError: {
    borderColor: tokens.error,
  },
  errorText: {
    color: tokens.error,
    fontSize: 13,
    lineHeight: 18,
    marginTop: 6,
  },
  button: {
    minHeight: 54,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: tokens.primary,
    paddingHorizontal: 18,
  },
  buttonSecondary: {
    backgroundColor: tokens.surface,
    borderWidth: 1,
    borderColor: tokens.line,
  },
  buttonDanger: {
    backgroundColor: tokens.error,
  },
  buttonLink: {
    backgroundColor: 'transparent',
  },
  buttonText: {
    color: tokens.onPrimary,
    fontSize: 16,
    fontWeight: '800',
  },
  secondaryText: {
    color: tokens.primary,
  },
  dangerText: {
    color: tokens.onError,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 68,
    borderRadius: 18,
    backgroundColor: tokens.surface,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: tokens.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: tokens.primary,
    fontWeight: '800',
    fontSize: 14,
  },
  pill: {
    borderRadius: 999,
    backgroundColor: tokens.accentSoft,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  tabs: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: tokens.surface,
    borderTopWidth: 1,
    borderTopColor: tokens.line,
    paddingTop: 8,
    paddingBottom: 10,
  },
  tabText: {
    fontSize: 11,
    color: tokens.primary,
    fontWeight: '700',
  },
  tabInactive: {
    color: tokens.muted,
  },
  footer: {
    backgroundColor: tokens.canvas,
    borderTopWidth: 1,
    borderTopColor: tokens.line,
    paddingHorizontal: layout.pageGutter,
    paddingTop: 12,
    paddingBottom: 14,
    gap: 10,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: tokens.scrim,
  },
  modalCard: {
    width: '100%',
    backgroundColor: tokens.surface,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 28,
    gap: 12,
  },
  circleCheck: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: tokens.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tile: {
    minHeight: 142,
    borderRadius: 20,
    backgroundColor: tokens.surface,
    borderWidth: 1,
    borderColor: tokens.line,
    padding: 10,
    gap: 5,
  },
  tileAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: tokens.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 8,
    width: '100%',
  },
  pulsingCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: tokens.accentSoft,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderWidth: 1,
    borderColor: tokens.line,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxOn: {
    backgroundColor: tokens.primary,
    borderColor: tokens.primary,
  },
  banner: {
    backgroundColor: tokens.accentSoft,
    borderRadius: 20,
    padding: 16,
    gap: 10,
  },
  tooltip: {
    backgroundColor: tokens.ink,
    borderRadius: 20,
    padding: 18,
    maxWidth: 320,
    gap: 12,
  },
  tooltipTextColor: tokens.surface,
  demoToolbar: {
    display: 'none',
  },
  toolButton: {
    display: 'none',
  },
  toolButtonText: {
    display: 'none',
  },
})

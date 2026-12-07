import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

addons.setConfig({
  layoutCustomisations: {
    showPanel: ({ storyId }, visible) =>
      storyId?.startsWith('design-system--') || storyId?.startsWith('сценарии-') || /--(all-states|chip-matrix|week-states|parts|anatomy|cards|complex|lists|player|feedback|dock|misc)$/.test(storyId ?? '') ? false : visible,
  },
  theme: create({
    base: 'light',
    brandTitle: 'Тренировки · VK Mini App',
    colorPrimary: '#0077ff',
    colorSecondary: '#0077ff',
    appBg: '#f4f4f4',
    appContentBg: '#ffffff',
    appBorderColor: '#e6e6e8',
    textColor: '#0d0d0d',
    barBg: '#ffffff',
    barTextColor: '#4d4d53',
    fontBase: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', Inter, system-ui, sans-serif",
  }),
});

export default () => ({
  'users-permissions': {
    enabled: true,
    config: {
      signUp: {
        roles: ['authenticated'],
      },
    },
  },
  i18n: {
    enabled: true,
    config: {
      defaultLocale: 'en',
      locales: ['en', 'zh'],
    },
  },
});
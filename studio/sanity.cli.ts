import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'kc38tbiy',
    dataset: 'production',
  },
  studioHost: 'une-ecole-et-des-reves',
  deployment: {
    appId: 'eb3gnq4u6sp7f6dijw0qftxd',
    autoUpdates: true,
  },
  typegen: {
    enabled: true,
    path: '../web/src/**/*.{ts,tsx,js,jsx}',
    schema: 'schema.json',
    generates: '../web/sanity.types.ts',
    overloadClientMethods: true,
  },
})

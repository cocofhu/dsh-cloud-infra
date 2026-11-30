/** Node-side test surface of the client, bundled into lib/tests/client-under-test.cjs. */
export { ViewRenderer } from './renderer/index.js'
export { chartOption } from './renderer/chart-option.js'
export { formatValue } from './format.js'
export { CallToolView, GenericToolView, VisualizeToolView } from './toolviews.js'
export { setDefaultLang, setLocaleRuntime, currentLang } from './i18n.js'
export { SettingsCard } from './settings.js'
export { apply, inject } from './index.js'
export { cardDefinition, CloudViewCard } from './chat-card.js'

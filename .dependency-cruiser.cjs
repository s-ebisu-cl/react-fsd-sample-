/**
 * dependency-cruiser 設定：FSD（Feature-Sliced Design）の依存ルールを機械的に検査する。
 * 口約束の規約は崩れるので、「CI で落とす」ためにここへ codify する。
 *
 * レイヤーの上下関係（上が上位）：
 *   app > pages > widgets > features > entities > shared
 */
const layers = ['app', 'pages', 'widgets', 'features', 'entities', 'shared']
const slicedLayers = ['pages', 'widgets', 'features', 'entities']

// 「from 層が to 層を import したら違反」というルールを生成する
function higherLayerRules() {
  const rules = []
  for (let i = 0; i < layers.length; i++) {
    const lower = layers.slice(0, i) // 自分より上の層
    if (lower.length === 0) continue
    rules.push({
      name: `no-import-from-higher-layer-${layers[i]}`,
      comment: `${layers[i]} は上位層（${lower.join(', ')}）を import できない`,
      severity: 'error',
      from: { path: `^src/${layers[i]}/` },
      to: { path: `^src/(${lower.join('|')})/` },
    })
  }
  return rules
}

/** @type {import('dependency-cruiser').IConfiguration} */
module.exports = {
  forbidden: [
    ...higherLayerRules(),
    {
      name: 'no-cross-slice-imports',
      comment: '同じ層の別スライスを直接 import できない（連携は上の層で組み立てる）',
      severity: 'error',
      from: { path: `^src/(${slicedLayers.join('|')})/([^/]+)/` },
      to: {
        path: `^src/$1/`,
        pathNot: `^src/$1/$2/`,
      },
    },
    {
      name: 'only-via-public-api',
      comment: '他スライスの内部（ui/api/model 配下）へ直接 import できない。スライスの index.ts（公開API）経由のみ',
      severity: 'error',
      from: { path: `^src/(${slicedLayers.join('|')})/([^/]+)/` },
      to: {
        path: `^src/$1/[^/]+/(ui|api|model)/`,
        pathNot: `^src/$1/$2/`,
      },
    },
    {
      name: 'only-via-public-api-from-app',
      comment: 'app 層からも、スライス内部への直接 import は禁止（公開API経由のみ）',
      severity: 'error',
      from: { path: '^src/(app|main\\.tsx)' },
      to: { path: `^src/(${slicedLayers.join('|')})/[^/]+/(ui|api|model)/` },
    },
    {
      name: 'no-circular',
      comment: '循環依存は禁止',
      severity: 'error',
      from: {},
      to: { circular: true },
    },
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
    tsConfig: { fileName: 'tsconfig.json' },
    tsPreCompilationDeps: true,
    exclude: { path: 'src/shared/api/generated' },
  },
}

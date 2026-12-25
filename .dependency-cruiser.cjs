/**
 * dependency-cruiser 設定：フォルダ構成の依存ルールを機械的に検査する。
 * 口約束の規約は崩れるので、「CI で落とす」ためにここへ codify する。
 *
 * レイヤーの上下関係（上が上位）：
 *   app > feature（画面ごと。業務ごとの共通は feature/<業務>-common） > common（全体共通）
 * フォルダ名は複数形・過去形を使わない（feature / common は単数形）。
 */
const layers = ['app', 'feature', 'common']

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
      name: 'no-cross-screen-imports',
      comment: '画面フォルダ同士は直接 import できない（共用は <業務>-common か common へ）',
      severity: 'error',
      from: { path: '^src/feature/(?![^/]+-common/)([^/]+)/' },
      to: {
        path: '^src/feature/(?![^/]+-common/)',
        pathNot: '^src/feature/$1/',
      },
    },
    {
      name: 'no-screen-import-from-business-common',
      comment: '<業務>-common（業務ごとの共通）は画面フォルダを import できない',
      severity: 'error',
      from: { path: '^src/feature/[^/]+-common/' },
      to: { path: '^src/feature/(?![^/]+-common/)' },
    },
    {
      name: 'no-cross-business-imports',
      comment: '<業務>-common フォルダ同士は直接 import できない',
      severity: 'error',
      from: { path: '^src/feature/([^/]+-common)/' },
      to: {
        path: '^src/feature/[^/]+-common/',
        pathNot: '^src/feature/$1/',
      },
    },
    {
      name: 'only-via-public-api',
      comment: '業務フォルダの内部（ui/api/model 配下）へ直接 import できない。index.ts（公開API）経由のみ',
      severity: 'error',
      from: { path: '^src/feature/(?![^/]+-common/)[^/]+/' },
      to: { path: '^src/feature/[^/]+-common/(ui|api|model)/' },
    },
    {
      name: 'only-via-public-api-from-app',
      comment: 'app 層からも、画面・業務フォルダ内部への直接 import は禁止（公開API経由のみ）',
      severity: 'error',
      from: { path: '^src/(app|main\\.tsx)' },
      to: { path: '^src/feature/[^/]+/(ui|api|model)/' },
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
    exclude: { path: 'src/common/api/openapi' },
  },
}

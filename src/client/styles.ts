export const STYLE_ID = 'dsh-cloud-infra-style'

/** Colors for every plugin surface and the ECharts theme, light and dark. */
export const TOKENS_LIGHT = `--ci-primary:#006eff;--ci-text:rgba(0,0,0,0.9);--ci-strong:#000;--ci-label:rgba(0,0,0,0.4);--ci-weak:rgba(0,0,0,0.25);
--ci-bg:#fff;--ci-bg-sub:#f3f4f7;--ci-hover:#f3f4f7;--ci-border:#e7eaef;--ci-border-strong:#cfd5de;
--ci-success:#0abf5b;--ci-warning:#ff7200;--ci-danger:#e54545;
--ci-info-bg:#d5e7ff;--ci-info-fg:#002da0;--ci-success-bg:#d8f5e4;--ci-success-fg:#077a3c;
--ci-warning-bg:#ffe8d5;--ci-warning-fg:#b04c00;--ci-danger-bg:#fde1e1;--ci-danger-fg:#b42323;
--ci-shadow:0 2px 4px 0 rgba(54,58,80,0.32)`

const TOKENS_DARK = `--ci-primary:#2684ff;--ci-text:rgba(211,222,235,0.9);--ci-strong:#fff;--ci-label:rgba(211,222,235,0.6);--ci-weak:rgba(211,222,235,0.4);
--ci-bg:#1e222d;--ci-bg-sub:#262f3e;--ci-hover:#262f3e;--ci-border:#344158;--ci-border-strong:#435373;
--ci-success:#2fc78a;--ci-warning:#f59a3e;--ci-danger:#d27c7e;
--ci-info-bg:#0c2a66;--ci-info-fg:#6eadff;--ci-success-bg:#0d3b25;--ci-success-fg:#4ed591;
--ci-warning-bg:#4a2a0b;--ci-warning-fg:#ffa75c;--ci-danger-bg:#4a1d1f;--ci-danger-fg:#f08a8c;
--ci-shadow:0 0 1px 0 #000`

export const CSS = `
[data-step-process-body]:has(.ci-view){max-height:none;overflow:visible}
.ci-root{${TOKENS_LIGHT};color:var(--ci-text);font-size:12px;line-height:1.5;min-width:0}
body[data-ds-dark-theme] .ci-root{${TOKENS_DARK}}
.ci-root *{box-sizing:border-box;corner-shape:round}
.ci-tool{border-radius:8px;overflow:hidden;margin:4px 0 8px;border:1px solid var(--ci-border);background:var(--ci-bg)}
.ci-tool-head{display:flex;align-items:center;gap:8px;height:36px;padding:0 12px;cursor:pointer;user-select:none;min-width:0;background:transparent;border:0;width:100%;font:inherit;color:inherit;text-align:left}
.ci-tool-head:hover{background:var(--ci-hover)}
.ci-tool-title{font-weight:700;color:var(--ci-strong);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ci-tool-sub{color:var(--ci-label);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;flex:1}
.ci-tool-body{border-top:1px solid var(--ci-border);padding:12px}
.ci-chev{width:12px;height:12px;flex:none;color:var(--ci-label);transition:transform .15s}
.ci-chev.open{transform:rotate(90deg)}
.ci-meta{display:flex;flex-wrap:wrap;gap:6px 20px;color:var(--ci-label);margin-bottom:10px}
.ci-meta b{color:var(--ci-text);font-weight:400;margin-left:8px}
.ci-pre{border-radius:6px;margin:0;padding:10px 12px;background:var(--ci-bg-sub);color:var(--ci-text);font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px;line-height:1.6;white-space:pre-wrap;word-break:break-all}
.ci-more{appearance:none;border:0;background:transparent;color:var(--ci-primary);cursor:pointer;font:inherit;padding:6px 0 0}
.ci-more:hover{text-decoration:underline}
.ci-err{color:var(--ci-danger);white-space:pre-wrap;word-break:break-word}
.ci-hint{margin:0;color:var(--ci-label)}
.ci-view{padding:2px 0}
.ci-view-title{font-size:16px;font-weight:700;color:var(--ci-strong);margin:2px 0 12px}
.ci-col{display:flex;flex-direction:column;gap:16px;min-width:0}
.ci-grow{flex:1}
.ci-nowrap{white-space:nowrap}
.ci-note{color:var(--ci-label);margin-top:8px}
.ci-empty{text-align:center;color:var(--ci-label);padding:20px 0}
[data-approval-scroll] [class*=_headline]{white-space:pre-line}

.ci-t-strong{color:var(--ci-strong)}
.ci-t-label{color:var(--ci-label)}
.ci-t-weak{color:var(--ci-weak)}
.ci-t-primary{color:var(--ci-primary)}
.ci-t-success{color:var(--ci-success)}
.ci-t-warning{color:var(--ci-warning)}
.ci-t-danger{color:var(--ci-danger)}

.ci-card{background:var(--ci-bg);border:1px solid var(--ci-border);border-radius:8px;padding:16px 20px;min-width:0}
.ci-card-head{margin-bottom:12px}
.ci-card-title{font-size:14px;font-weight:700;color:var(--ci-strong)}
.ci-card-sub{color:var(--ci-label);margin-top:4px}

.ci-tag{display:inline-flex;align-items:center;height:20px;padding:0 8px;margin:1px 4px 1px 0;border-radius:4px;white-space:nowrap;flex:none;background:var(--ci-bg-sub);color:var(--ci-text)}
.ci-tag-info{background:var(--ci-info-bg);color:var(--ci-info-fg)}
.ci-tag-success{background:var(--ci-success-bg);color:var(--ci-success-fg)}
.ci-tag-warning{background:var(--ci-warning-bg);color:var(--ci-warning-fg)}
.ci-tag-danger{background:var(--ci-danger-bg);color:var(--ci-danger-fg)}
.ci-status{display:inline-flex;align-items:center;gap:6px;white-space:nowrap}
.ci-dot{width:6px;height:6px;border-radius:50%;flex:none;background:var(--ci-weak)}
.ci-dot-info{background:var(--ci-primary)}
.ci-dot-success{background:var(--ci-success)}
.ci-dot-warning{background:var(--ci-warning)}
.ci-dot-danger{background:var(--ci-danger)}
.ci-spin{display:inline-block;width:12px;height:12px;flex:none;vertical-align:-2px;border:1.5px solid currentColor;border-right-color:transparent;border-radius:50%;opacity:.7;animation:ci-spin .8s linear infinite}
@keyframes ci-spin{to{transform:rotate(360deg)}}

.ci-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:30px;padding:0 16px;border:1px solid var(--ci-border-strong);border-radius:4px;background:var(--ci-bg);color:var(--ci-text);font:inherit;white-space:nowrap;cursor:pointer}
.ci-btn:hover:not(:disabled){border-color:var(--ci-primary);color:var(--ci-primary)}
.ci-btn:disabled{opacity:.5;cursor:not-allowed}
.ci-btn-primary,.ci-btn-primary:hover:not(:disabled){background:var(--ci-primary);border-color:var(--ci-primary);color:#fff}
.ci-btn-danger,.ci-btn-danger:hover:not(:disabled){background:var(--ci-danger);border-color:var(--ci-danger);color:#fff}
.ci-btn-primary:hover:not(:disabled),.ci-btn-danger:hover:not(:disabled){filter:brightness(1.1)}
.ci-btn-link{height:auto;padding:0;border:0;background:none;color:var(--ci-primary)}
.ci-btn-link:hover:not(:disabled){text-decoration:underline}
.ci-btn-link+.ci-btn-link{margin-left:12px}
.ci-btn-link.ci-danger{color:var(--ci-danger)}
.ci-btns{display:flex;gap:8px;flex-wrap:wrap}

.ci-input{height:30px;width:320px;max-width:100%;padding:0 10px;border:1px solid var(--ci-border-strong);border-radius:4px;background:var(--ci-bg);color:var(--ci-text);font:inherit;outline:none}
.ci-input:focus{border-color:var(--ci-primary)}
.ci-input::placeholder{color:var(--ci-weak)}
.ci-search{position:relative;display:inline-flex;align-items:center}
.ci-search .ci-input{width:220px;padding-right:28px}
.ci-search-clear{position:absolute;right:4px;width:20px;height:20px;border:0;background:none;color:var(--ci-label);font-size:14px;line-height:1;cursor:pointer}
.ci-check{display:inline-flex;align-items:center;gap:6px;min-height:30px;cursor:pointer}
.ci-check input{margin:0;accent-color:var(--ci-primary)}
.ci-radios{display:flex;flex-wrap:wrap;gap:0 20px}
.ci-cfg-item{list-style:none;margin:0;padding:0;min-width:0}
.ci-form{border-radius:8px;background:var(--ci-bg-sub);padding:16px 20px}
.ci-field{display:flex;align-items:flex-start;gap:12px;margin-bottom:14px}
.ci-field-label{flex:none;width:100px;line-height:30px;color:var(--ci-label)}
.ci-req{margin-left:2px;color:var(--ci-danger)}
.ci-field-ctl{flex:1;min-width:0}
.ci-form-actions{padding-left:112px}

.ci-tbar{display:flex;justify-content:flex-end;margin-bottom:10px}
.ci-table-scroll{overflow-x:auto;overflow-y:hidden}
.ci-table{width:100%;border-collapse:collapse}
.ci-table th,.ci-table td{padding:10px 12px;text-align:left;vertical-align:middle;border-bottom:1px solid var(--ci-border)}
.ci-table th{font-weight:400;color:var(--ci-label);white-space:nowrap}
.ci-table tbody tr:hover{background:var(--ci-hover)}
.ci-table-fixed{table-layout:fixed}
.ci-table-fixed th,.ci-table-fixed td{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ci-sort{display:inline-flex;align-items:center;gap:4px;max-width:100%;padding:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer}
.ci-sort:hover{color:var(--ci-text)}
.ci-sort-icon{display:inline-flex;flex-direction:column;gap:2px;flex:none}
.ci-sort-icon::before,.ci-sort-icon::after{content:"";border:4px solid transparent;opacity:.35}
.ci-sort-icon::before{border-top:0;border-bottom-color:currentColor}
.ci-sort-icon::after{border-bottom:0;border-top-color:currentColor}
.ci-sort.is-asc .ci-sort-icon::before,.ci-sort.is-desc .ci-sort-icon::after{opacity:1;color:var(--ci-primary)}
.ci-pager{display:flex;align-items:center;gap:8px;margin-top:12px;color:var(--ci-label)}
.ci-pager-btn{width:24px;height:24px;padding:0;border:1px solid var(--ci-border-strong);border-radius:4px;background:var(--ci-bg);color:var(--ci-text);font:inherit;line-height:1;cursor:pointer}
.ci-pager-btn:disabled{opacity:.4;cursor:not-allowed}
.ci-pager-num{min-width:48px;text-align:center;color:var(--ci-text)}

.ci-tabs-bar{display:flex;gap:24px;margin-bottom:16px;box-shadow:inset 0 -1px 0 var(--ci-border);overflow-x:auto;overflow-y:hidden}
.ci-tab{padding:8px 0;border:0;border-bottom:2px solid transparent;background:none;color:var(--ci-text);font:inherit;font-size:14px;white-space:nowrap;cursor:pointer}
.ci-tab:hover{color:var(--ci-primary)}
.ci-tab.is-active{color:var(--ci-primary);border-bottom-color:var(--ci-primary)}

.ci-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:16px 0;margin:0 -20px;overflow:hidden}
.ci-metric{min-width:0;padding:0 20px;margin-left:-1px;border-left:1px solid var(--ci-border)}
.ci-metric-label{color:var(--ci-label);line-height:20px}
.ci-metric-value{margin-top:4px;font-size:24px;line-height:32px;color:var(--ci-strong);overflow-wrap:anywhere}
.ci-metric-unit{margin-left:4px;font-size:12px;color:var(--ci-label)}

.ci-kv{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:0 24px;margin:0}
.ci-kv-item{display:flex;min-width:0;padding:6px 0}
.ci-kv dt{flex:none;width:88px;padding-right:12px;color:var(--ci-label);overflow-wrap:anywhere}
.ci-kv dd{margin:0;min-width:0;word-break:break-all}

.ci-chart{width:100%;min-height:120px;position:relative}
.ci-chart-ph{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:8px;color:var(--ci-label)}
`

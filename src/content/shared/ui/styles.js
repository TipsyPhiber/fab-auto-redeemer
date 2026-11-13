(function() {
  'use strict';
  var ns = (window.__fabGrabber ??= {});

  var CSS_TEXT = [
    /* SVG filter for glass effect */
    '#fab-grab-filter { position: absolute; width: 0; height: 0; }',
    
    /* ── Dynamic Island (collapsed) ───────────────────────── */
    '#fab-grab-island {',
    '  position: fixed;',
    '  top: 14px;',
    '  left: 50%;',
    '  transform: translateX(-50%);',
    '  z-index: 2147483647;',
    '  display: flex;',
    '  align-items: center;',
    '  gap: 10px;',
    '  background: linear-gradient(135deg, rgba(16, 12, 34, 0.92) 0%, rgba(8, 8, 20, 0.96) 100%);',
    '  backdrop-filter: blur(28px) saturate(220%);',
    '  -webkit-backdrop-filter: blur(28px) saturate(220%);',
    '  border: 1px solid rgba(168, 85, 247, 0.35);',
    '  border-radius: 60px;',
    '  padding: 7px 18px;',
    '  font-family: "Space Grotesk", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;',
    '  font-size: 13px;',
    '  color: #f1f5f9;',
    '  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.75), 0 0 20px rgba(147, 51, 234, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.2);',
    '  cursor: pointer;',
    '  user-select: none;',
    '  transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);',
    '  min-width: 200px;',
    '  pointer-events: auto;',
    '}',
    
    '#fab-grab-island:hover {',
    '  transform: translateX(-50%) translateY(-2px);',
    '  border-color: rgba(0, 242, 254, 0.6);',
    '  box-shadow: 0 16px 50px rgba(0, 0, 0, 0.85), 0 0 30px rgba(0, 242, 254, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.3);',
    '}',
    
    /* Status indicator dot */
    '#fab-grab-dot {',
    '  width: 9px;',
    '  height: 9px;',
    '  border-radius: 50%;',
    '  background: linear-gradient(135deg, #00f5a0, #00d9f5);',
    '  box-shadow: 0 0 10px #00f5a0;',
    '  flex-shrink: 0;',
    '  transition: all 0.3s;',
    '}',
    
    '#fab-grab-dot.running {',
    '  background: linear-gradient(135deg, #ff0844, #ffb199);',
    '  box-shadow: 0 0 14px #ff0844;',
    '  animation: fab-grab-pulse 1.1s ease-in-out infinite;',
    '}',
    
    '#fab-grab-dot.error {',
    '  background: #ef4444;',
    '  box-shadow: 0 0 10px #ef4444;',
    '}',
    
    '@keyframes fab-grab-pulse {',
    '  0%, 100% { opacity: 1; transform: scale(1); filter: brightness(1.2); }',
    '  50% { opacity: 0.6; transform: scale(0.75); filter: brightness(0.8); }',
    '}',
    
    /* Status text */
    '#fab-grab-status {',
    '  font-size: 12px;',
    '  font-weight: 600;',
    '  letter-spacing: 0.3px;',
    '  color: #e2e8f0;',
    '  white-space: nowrap;',
    '  overflow: hidden;',
    '  text-overflow: ellipsis;',
    '  max-width: 220px;',
    '}',
    
    /* Asset count badge */
    '#fab-grab-count {',
    '  background: linear-gradient(135deg, rgba(0, 245, 160, 0.15), rgba(0, 217, 245, 0.15));',
    '  color: #00f5a0;',
    '  border: 1px solid rgba(0, 245, 160, 0.4);',
    '  font-size: 11px;',
    '  font-weight: 700;',
    '  font-family: "JetBrains Mono", "Courier New", monospace;',
    '  padding: 2px 9px;',
    '  border-radius: 30px;',
    '  white-space: nowrap;',
    '  letter-spacing: 0.5px;',
    '}',
    
    /* Expand button */
    '#fab-grab-expand {',
    '  background: rgba(255, 255, 255, 0.06);',
    '  border: 1px solid rgba(255, 255, 255, 0.1);',
    '  color: rgba(255, 255, 255, 0.6);',
    '  cursor: pointer;',
    '  font-size: 12px;',
    '  padding: 4px 6px;',
    '  border-radius: 8px;',
    '  transition: all 0.2s;',
    '  display: flex;',
    '  align-items: center;',
    '  justify-content: center;',
    '}',
    
    '#fab-grab-expand:hover {',
    '  color: #fff;',
    '  background: rgba(168, 85, 247, 0.3);',
    '  border-color: rgba(168, 85, 247, 0.6);',
    '  transform: scale(1.1);',
    '}',
    
    /* ── Expanded Panel ───────────────────────────────────── */
    '#fab-grab-panel {',
    '  position: fixed;',
    '  top: 14px;',
    '  left: 50%;',
    '  transform: translateX(-50%);',
    '  z-index: 2147483647;',
    '  width: 440px;',
    '  max-height: 82vh;',
    '  background: linear-gradient(145deg, rgba(18, 13, 38, 0.96) 0%, rgba(9, 9, 22, 0.98) 100%);',
    '  backdrop-filter: blur(36px) saturate(220%);',
    '  -webkit-backdrop-filter: blur(36px) saturate(220%);',
    '  border: 1px solid rgba(168, 85, 247, 0.3);',
    '  border-radius: 24px;',
    '  padding: 0;',
    '  font-family: "Space Grotesk", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;',
    '  font-size: 13px;',
    '  color: #e2e8f0;',
    '  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.85), 0 0 40px rgba(147, 51, 234, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.15);',
    '  overflow: hidden;',
    '  display: none;',
    '  flex-direction: column;',
    '  transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);',
    '  pointer-events: auto;',
    '}',
    
    '#fab-grab-panel.visible {',
    '  display: flex;',
    '  animation: fab-panel-pop 0.35s cubic-bezier(0.16, 1, 0.3, 1);',
    '}',
    
    '@keyframes fab-panel-pop {',
    '  0% { opacity: 0; transform: translateX(-50%) scale(0.95) translateY(-8px); }',
    '  100% { opacity: 1; transform: translateX(-50%) scale(1) translateY(0); }',
    '}',
    
    /* Panel header */
    '.fab-grab-panel-header {',
    '  display: flex;',
    '  align-items: center;',
    '  justify-content: space-between;',
    '  padding: 18px 22px 14px;',
    '  border-bottom: 1px solid rgba(168, 85, 247, 0.15);',
    '  background: linear-gradient(180deg, rgba(168, 85, 247, 0.08) 0%, transparent 100%);',
    '  cursor: grab;',
    '}',
    
    '.fab-grab-panel-header:active { cursor: grabbing; }',
    
    '.fab-grab-panel-title {',
    '  font-size: 15px;',
    '  font-weight: 700;',
    '  color: #fff;',
    '  display: flex;',
    '  align-items: center;',
    '  gap: 10px;',
    '  letter-spacing: 0.4px;',
    '  background: linear-gradient(135deg, #ffffff 0%, #cbd5e1 100%);',
    '  -webkit-background-clip: text;',
    '  -webkit-text-fill-color: transparent;',
    '}',
    
    '.fab-grab-panel-close {',
    '  background: rgba(255, 255, 255, 0.05);',
    '  border: 1px solid rgba(255, 255, 255, 0.08);',
    '  color: rgba(255, 255, 255, 0.5);',
    '  cursor: pointer;',
    '  font-size: 15px;',
    '  width: 28px;',
    '  height: 28px;',
    '  display: flex;',
    '  align-items: center;',
    '  justify-content: center;',
    '  border-radius: 50%;',
    '  transition: all 0.2s;',
    '}',
    
    '.fab-grab-panel-close:hover {',
    '  color: #fff;',
    '  background: rgba(239, 68, 68, 0.3);',
    '  border-color: rgba(239, 68, 68, 0.5);',
    '  transform: rotate(90deg);',
    '}',
    
    /* Panel body */
    '.fab-grab-panel-body {',
    '  padding: 18px 22px;',
    '  overflow-y: auto;',
    '  flex: 1;',
    '  cursor: default;',
    '}',
    
    '.fab-grab-panel-body::-webkit-scrollbar { width: 5px; }',
    '.fab-grab-panel-body::-webkit-scrollbar-thumb { background: rgba(168, 85, 247, 0.35); border-radius: 10px; }',
    '.fab-grab-panel-body::-webkit-scrollbar-track { background: transparent; }',
    
    /* ── Controls Section ─────────────────────────────────── */
    '.fab-grab-controls {',
    '  display: flex;',
    '  gap: 10px;',
    '  margin-bottom: 14px;',
    '  flex-wrap: wrap;',
    '}',
    
    '.fab-grab-btn {',
    '  padding: 10px 18px;',
    '  border: none;',
    '  border-radius: 12px;',
    '  font-size: 12px;',
    '  font-weight: 700;',
    '  letter-spacing: 0.5px;',
    '  cursor: pointer;',
    '  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);',
    '  color: #fff;',
    '  font-family: inherit;',
    '  display: inline-flex;',
    '  align-items: center;',
    '  justify-content: center;',
    '  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.3);',
    '}',
    
    '.fab-grab-btn:active { transform: scale(0.96); }',
    
    '.fab-grab-btn-primary {',
    '  background: linear-gradient(135deg, #6366f1 0%, #a855f7 100%);',
    '  border: 1px solid rgba(255, 255, 255, 0.2);',
    '  box-shadow: 0 4px 18px rgba(99, 102, 241, 0.45);',
    '  flex: 1;',
    '}',
    
    '.fab-grab-btn-primary:hover {',
    '  background: linear-gradient(135deg, #4f46e5 0%, #9333ea 100%);',
    '  box-shadow: 0 6px 24px rgba(168, 85, 247, 0.55);',
    '  transform: translateY(-1px);',
    '}',
    
    '#fab-grab-turbo {',
    '  width: 100% !important;',
    '  background: linear-gradient(135deg, #ff0844 0%, #ff4b1f 100%) !important;',
    '  border: 1px solid rgba(255, 255, 255, 0.3) !important;',
    '  box-shadow: 0 6px 22px rgba(255, 8, 68, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.3) !important;',
    '  font-weight: 800 !important;',
    '  letter-spacing: 0.8px !important;',
    '  text-transform: uppercase !important;',
    '  padding: 12px 18px !important;',
    '  border-radius: 14px !important;',
    '  animation: turbo-glow 3s ease-in-out infinite !important;',
    '}',
    
    '#fab-grab-turbo:hover {',
    '  background: linear-gradient(135deg, #f5003d 0%, #ff3b10 100%) !important;',
    '  box-shadow: 0 8px 30px rgba(255, 8, 68, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.5) !important;',
    '  transform: translateY(-2px) !important;',
    '}',
    
    '@keyframes turbo-glow {',
    '  0%, 100% { box-shadow: 0 6px 22px rgba(255, 8, 68, 0.45); }',
    '  50% { box-shadow: 0 6px 32px rgba(255, 75, 31, 0.7); }',
    '}',
    
    '.fab-grab-btn-secondary {',
    '  background: rgba(255, 255, 255, 0.05);',
    '  border: 1px solid rgba(255, 255, 255, 0.12);',
    '  color: #cbd5e1;',
    '}',
    
    '.fab-grab-btn-secondary:hover {',
    '  background: rgba(255, 255, 255, 0.1);',
    '  border-color: rgba(255, 255, 255, 0.25);',
    '  color: #fff;',
    '  transform: translateY(-1px);',
    '}',
    
    '.fab-grab-btn-danger {',
    '  background: linear-gradient(135deg, #ef4444 0%, #b91c1c 100%);',
    '  border: 1px solid rgba(255, 255, 255, 0.15);',
    '  box-shadow: 0 4px 14px rgba(239, 68, 68, 0.35);',
    '}',
    
    '.fab-grab-btn-danger:hover {',
    '  background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%);',
    '  box-shadow: 0 6px 20px rgba(239, 68, 68, 0.5);',
    '  transform: translateY(-1px);',
    '}',
    
    '.fab-grab-btn:disabled {',
    '  opacity: 0.35;',
    '  cursor: not-allowed;',
    '  transform: none !important;',
    '  box-shadow: none !important;',
    '}',
    
    /* ── Config Section ───────────────────────────────────── */
    '.fab-grab-config {',
    '  background: rgba(255, 255, 255, 0.02);',
    '  border: 1px solid rgba(168, 85, 247, 0.16);',
    '  border-radius: 16px;',
    '  padding: 12px 18px;',
    '  margin-bottom: 16px;',
    '  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.03);',
    '}',
    
    '.fab-grab-config-row {',
    '  display: flex;',
    '  justify-content: space-between;',
    '  align-items: center;',
    '  padding: 10px 0;',
    '}',
    
    '.fab-grab-config-row + .fab-grab-config-row {',
    '  border-top: 1px solid rgba(255, 255, 255, 0.05);',
    '}',
    
    '.fab-grab-config-label {',
    '  font-size: 12px;',
    '  font-weight: 500;',
    '  color: #94a3b8;',
    '  letter-spacing: 0.2px;',
    '}',
    
    '.fab-grab-config-value {',
    '  display: flex;',
    '  align-items: center;',
    '  gap: 6px;',
    '}',
    
    '.fab-grab-select {',
    '  background: rgba(16, 12, 34, 0.85);',
    '  border: 1px solid rgba(168, 85, 247, 0.3);',
    '  border-radius: 10px;',
    '  color: #f1f5f9;',
    '  font-size: 12px;',
    '  font-weight: 500;',
    '  padding: 6px 10px;',
    '  font-family: inherit;',
    '  cursor: pointer;',
    '  outline: none;',
    '  transition: all 0.2s;',
    '}',
    
    '.fab-grab-select:focus {',
    '  border-color: #a855f7;',
    '  box-shadow: 0 0 10px rgba(168, 85, 247, 0.4);',
    '}',
    
    '.fab-grab-select option {',
    '  background: #0f0a1e;',
    '  color: #f1f5f9;',
    '}',
    
    '.fab-grab-input {',
    '  background: rgba(16, 12, 34, 0.85);',
    '  border: 1px solid rgba(168, 85, 247, 0.3);',
    '  border-radius: 10px;',
    '  color: #00f5a0;',
    '  font-size: 12px;',
    '  font-weight: 700;',
    '  font-family: "JetBrains Mono", monospace;',
    '  padding: 6px 10px;',
    '  width: 75px;',
    '  text-align: center;',
    '  outline: none;',
    '  transition: all 0.2s;',
    '}',
    
    '.fab-grab-input:focus {',
    '  border-color: #00f5a0;',
    '  box-shadow: 0 0 10px rgba(0, 245, 160, 0.3);',
    '}',
    
    /* ── Search ───────────────────────────────────────────── */
    '.fab-grab-search {',
    '  position: relative;',
    '  margin-bottom: 14px;',
    '}',
    
    '.fab-grab-search input {',
    '  width: 100%;',
    '  background: rgba(255, 255, 255, 0.03);',
    '  border: 1px solid rgba(168, 85, 247, 0.2);',
    '  border-radius: 12px;',
    '  color: #f1f5f9;',
    '  font-size: 12px;',
    '  padding: 9px 14px 9px 34px;',
    '  font-family: inherit;',
    '  outline: none;',
    '  transition: all 0.25s;',
    '  box-sizing: border-box;',
    '}',
    
    '.fab-grab-search input:focus {',
    '  border-color: #a855f7;',
    '  box-shadow: 0 0 14px rgba(168, 85, 247, 0.35);',
    '  background: rgba(255, 255, 255, 0.05);',
    '}',
    
    '.fab-grab-search input::placeholder { color: rgba(255, 255, 255, 0.35); }',
    
    '.fab-grab-search-icon {',
    '  position: absolute;',
    '  left: 12px;',
    '  top: 50%;',
    '  transform: translateY(-50%);',
    '  color: #a855f7;',
    '  font-size: 13px;',
    '  pointer-events: none;',
    '}',
    
    /* ── Assets List ──────────────────────────────────────── */
    '.fab-grab-assets-header {',
    '  display: flex;',
    '  justify-content: space-between;',
    '  align-items: center;',
    '  margin-bottom: 10px;',
    '}',
    
    '.fab-grab-assets-title {',
    '  font-size: 13px;',
    '  font-weight: 700;',
    '  color: #cbd5e1;',
    '  letter-spacing: 0.3px;',
    '}',
    
    '.fab-grab-assets-count {',
    '  font-size: 11px;',
    '  font-weight: 700;',
    '  font-family: "JetBrains Mono", monospace;',
    '  color: #a855f7;',
    '}',
    
    '.fab-grab-assets-list {',
    '  display: flex;',
    '  flex-direction: column;',
    '  gap: 6px;',
    '  max-height: 220px;',
    '  overflow-y: auto;',
    '  margin-bottom: 16px;',
    '  padding-right: 4px;',
    '}',
    
    '.fab-grab-assets-list::-webkit-scrollbar { width: 4px; }',
    '.fab-grab-assets-list::-webkit-scrollbar-thumb { background: rgba(168, 85, 247, 0.3); border-radius: 4px; }',
    
    '.fab-grab-asset-item {',
    '  display: flex;',
    '  align-items: center;',
    '  gap: 10px;',
    '  padding: 9px 12px;',
    '  background: rgba(255, 255, 255, 0.025);',
    '  border: 1px solid rgba(255, 255, 255, 0.05);',
    '  border-radius: 10px;',
    '  transition: all 0.2s;',
    '}',
    
    '.fab-grab-asset-item:hover {',
    '  background: rgba(168, 85, 247, 0.08);',
    '  border-color: rgba(168, 85, 247, 0.25);',
    '  transform: translateX(2px);',
    '}',
    
    '.fab-grab-asset-status {',
    '  width: 7px;',
    '  height: 7px;',
    '  border-radius: 50%;',
    '  flex-shrink: 0;',
    '  background: rgba(255, 255, 255, 0.2);',
    '}',
    
    '.fab-grab-asset-status.claimed { background: #00f5a0; box-shadow: 0 0 8px rgba(0, 245, 160, 0.6); }',
    '.fab-grab-asset-status.failed { background: #ef4444; box-shadow: 0 0 8px rgba(239, 68, 68, 0.6); }',
    '.fab-grab-asset-status.pending { background: #38bdf8; box-shadow: 0 0 8px rgba(56, 189, 248, 0.6); }',
    '.fab-grab-asset-status.skipped { background: #facc15; box-shadow: 0 0 8px rgba(250, 204, 21, 0.6); }',
    
    '.fab-grab-asset-name {',
    '  font-size: 12px;',
    '  font-weight: 500;',
    '  color: #cbd5e1;',
    '  flex: 1;',
    '  overflow: hidden;',
    '  text-overflow: ellipsis;',
    '  white-space: nowrap;',
    '}',
    
    '.fab-grab-asset-license {',
    '  font-size: 10px;',
    '  font-weight: 600;',
    '  color: #a855f7;',
    '  background: rgba(168, 85, 247, 0.12);',
    '  border: 1px solid rgba(168, 85, 247, 0.25);',
    '  padding: 2px 7px;',
    '  border-radius: 6px;',
    '  white-space: nowrap;',
    '  text-transform: uppercase;',
    '}',
    
    '.fab-grab-empty {',
    '  text-align: center;',
    '  padding: 24px;',
    '  color: #64748b;',
    '  font-size: 12px;',
    '  font-style: italic;',
    '}',
    
    /* ── Tip Text ─────────────────────────────────────────── */
    '.fab-grab-tip {',
    '  text-align: center;',
    '  font-size: 11px;',
    '  color: #64748b;',
    '  margin-bottom: 12px;',
    '  letter-spacing: 0.2px;',
    '}',
    
    /* ── Drag Handle ──────────────────────────────────────── */
    '#fab-grab-drag-handle {',
    '  width: 22px;',
    '  height: 22px;',
    '  display: flex;',
    '  align-items: center;',
    '  justify-content: center;',
    '  cursor: grab;',
    '  color: #a855f7;',
    '  flex-shrink: 0;',
    '  opacity: 0.7;',
    '  transition: opacity 0.2s;',
    '}',
    
    '#fab-grab-drag-handle:hover { opacity: 1; }',
    '#fab-grab-drag-handle:active { cursor: grabbing; }',
    
    '#fab-grab-drag-handle svg {',
    '  width: 14px;',
    '  height: 14px;',
    '  fill: currentColor;',
    '}',
    
    /* ── Panel Footer ─────────────────────────────────────── */
    '.fab-grab-panel-footer {',
    '  padding: 14px 22px;',
    '  border-top: 1px solid rgba(168, 85, 247, 0.15);',
    '  background: linear-gradient(0deg, rgba(168, 85, 247, 0.05) 0%, transparent 100%);',
    '  display: flex;',
    '  justify-content: space-between;',
    '  align-items: center;',
    '  cursor: default;',
    '}',
    
    '.fab-grab-version {',
    '  font-size: 11px;',
    '  font-weight: 600;',
    '  font-family: "JetBrains Mono", monospace;',
    '  color: #64748b;',
    '  letter-spacing: 0.3px;',
    '}',
    
    '.fab-grab-dot-icon {',
    '  color: #00f5a0;',
    '  text-shadow: 0 0 8px #00f5a0;',
    '}',
    
    /* ── Toggle Switch ─────────────────────────────────────── */
    '.fab-grab-toggle {',
    '  position: relative;',
    '  display: inline-block;',
    '  width: 40px;',
    '  height: 22px;',
    '  cursor: pointer;',
    '}',
    
    '.fab-grab-toggle input {',
    '  opacity: 0;',
    '  width: 0;',
    '  height: 0;',
    '}',
    
    '.fab-grab-toggle-slider {',
    '  position: absolute;',
    '  top: 0; left: 0; right: 0; bottom: 0;',
    '  background: rgba(255, 255, 255, 0.12);',
    '  border: 1px solid rgba(255, 255, 255, 0.15);',
    '  border-radius: 22px;',
    '  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);',
    '}',
    
    '.fab-grab-toggle-slider:before {',
    '  content: "";',
    '  position: absolute;',
    '  height: 16px; width: 16px;',
    '  left: 2px; bottom: 2px;',
    '  background: #fff;',
    '  border-radius: 50%;',
    '  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.4);',
    '  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);',
    '}',
    
    '.fab-grab-toggle input:checked + .fab-grab-toggle-slider {',
    '  background: linear-gradient(135deg, #6366f1, #a855f7);',
    '  border-color: rgba(168, 85, 247, 0.6);',
    '  box-shadow: 0 0 12px rgba(168, 85, 247, 0.5);',
    '}',
    
    '.fab-grab-toggle input:checked + .fab-grab-toggle-slider:before {',
    '  transform: translateX(18px);',
    '}'
  ].join('\n');

  function injectSvgFilter() {
    if (document.getElementById('fab-grab-filter')) return;
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.id = 'fab-grab-filter';
    svg.style.cssText = 'position: absolute; width: 0; height: 0;';
    var filter = document.createElementNS('http://www.w3.org/2000/svg', 'filter');
    filter.id = 'fab-glass-blur';
    var blur = document.createElementNS('http://www.w3.org/2000/svg', 'feGaussianBlur');
    blur.setAttribute('in', 'SourceGraphic');
    blur.setAttribute('stdDeviation', '0.5');
    filter.appendChild(blur);
    svg.appendChild(filter);
    document.body.appendChild(svg);
  }

  function injectStyles(shadowRoot) {
    if (shadowRoot) {
      try {
        var sheet = new CSSStyleSheet();
        sheet.replaceSync(CSS_TEXT);
        shadowRoot.adoptedStyleSheets = [sheet];
      } catch (e) {
        var style = document.createElement('style');
        style.textContent = CSS_TEXT;
        shadowRoot.appendChild(style);
      }
    } else {
      if (document.getElementById('fab-grab-styles')) return;
      var style = document.createElement('style');
      style.id = 'fab-grab-styles';
      style.textContent = CSS_TEXT;
      document.head.appendChild(style);
    }

    injectSvgFilter();
  }

  ns.ui = ns.ui || {};
  ns.ui.styles = {
    inject: injectStyles,
    CSS_TEXT: CSS_TEXT
  };
})();

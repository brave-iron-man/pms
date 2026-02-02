import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ mode, command }) => {
  return {
    plugins: [react(),],
    resolve: {
      alias: [
        {
          find: "@", // 别名
          replacement: path.resolve(__dirname, "src"), // 别名对应地址
        },
      ],
      extensions: [".js", ".ts", ".mjs", ".mts", ".jsx", ".tsx", ".json"],
    },
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: '@import "@/styles/var.scss";',
        },
      },
    },
    build: {
      outDir: "build",
      sourcemap: "inline",
      rollupOptions: {
        output: {
          manualChunks(id) {
            // Univer 按模块分割
            if (id.includes('@univerjs')) {
              if (id.includes('@univerjs/presets')) return 'presets';
              if (id.includes('@univerjs/preset-sheets-core')) return 'preset-sheets-core';
              if (id.includes('@univerjs/preset-sheets-core/locales/zh-CN')) return 'preset-sheets-core-locales-zh-CN';
              if (id.includes('@univerjs/preset-sheets-filter')) return 'preset-sheets-filter';
              if (id.includes('@univerjs/preset-sheets-filter/locales/zh-CN')) return 'preset-sheets-filter-locales-zh-CN';
              if (id.includes('@univerjs/preset-sheets-sort')) return 'preset-sheets-sort';
              if (id.includes('@univerjs/preset-sheets-sort/locales/zh-CN')) return 'preset-sheets-sort-locales-zh-CN';
              if (id.includes('@univerjs/preset-sheets-find-replace')) return 'preset-sheets-find-replace';
              if (id.includes('@univerjs/preset-sheets-find-replace/locales/zh-CN')) return 'preset-sheets-find-replace-locales-zh-CN';
              if (id.includes('@univerjs/core/lib/es/index')) return 'core-lib-es-index';
              if (id.includes('@univerjs/core/lib/es/facade')) return 'core-lib-es-facade';
              if (id.includes('@univerjs/design/lib/es/index')) return 'design-lib-es-index';
              if (id.includes('@univerjs/themes/lib/es/index')) return 'themes-lib-es-index';
              if (id.includes('@univerjs/sheets-filter/lib/es/index')) return 'sheets-filter-lib-es-index';
              if (id.includes('@univerjs/sheets-filter-ui/lib/es/index')) return 'sheets-filter-ui-lib-es-index';
              if (id.includes('@univerjs/sheets-filter/lib/es/facade')) return 'sheets-filter-lib-es-facade';
              if (id.includes('@univerjs/design/lib/es/locale/zh-CN')) return 'design-lib-es-locale-zh-CN';
              if (id.includes('@univerjs/docs-ui/lib/es/locale/zh-CN')) return 'docs-ui-lib-es-locale-zh-CN';
              if (id.includes('@univerjs/sheets/lib/es/locale/zh-CN')) return 'sheets-lib-es-locale-zh-CN';
              if (id.includes('@univerjs/sheets-formula/lib/es/locale/zh-CN')) return 'sheets-formula-lib-es-locale-zh-CN';
              if (id.includes('@univerjs/sheets-formula-ui/lib/es/locale/zh-CN')) return 'sheets-formula-ui-lib-es-locale-zh-CN';
              if (id.includes('@univerjs/sheets-numfmt-ui/lib/es/locale/zh-CN')) return 'sheets-numfmt-ui-lib-es-locale-zh-CN';
              if (id.includes('@univerjs/sheets-ui/lib/es/locale/zh-CN')) return 'sheets-ui-lib-es-locale-zh-CN';
              if (id.includes('@univerjs/ui/lib/es/locale/zh-CN')) return 'ui-lib-es-locale-zh-CN';
              if (id.includes('@univerjs/sheets-filter-ui/lib/es/locale/zh-CN')) return 'sheets-filter-ui-lib-es-locale-zh-CN';
              if (id.includes('@univerjs/docs/lib/es/index')) return 'docs-lib-es-index';
              if (id.includes('@univerjs/docs-ui/lib/es/index')) return 'docs-ui-lib-es-index';
              if (id.includes('@univerjs/engine-formula/lib/es/index')) return 'engine-formula-lib-es-index';
              if (id.includes('@univerjs/engine-render/lib/es/index')) return 'engine-render-lib-es-index';
              if (id.includes('@univerjs/network/lib/es/index')) return 'network-lib-es-index';
              if (id.includes('@univerjs/rpc/lib/es/index')) return 'rpc-lib-es-index';
              if (id.includes('@univerjs/sheets/lib/es/index')) return 'sheets-lib-es-index';
              if (id.includes('@univerjs/sheets-formula/lib/es/index')) return 'sheets-formula-lib-es-index';
              if (id.includes('@univerjs/sheets-formula-ui/lib/es/index')) return 'sheets-formula-ui-lib-es-index';
              if (id.includes('@univerjs/sheets-numfmt/lib/es/index')) return 'sheets-numfmt-lib-es-index';
              if (id.includes('@univerjs/sheets-numfmt-ui/lib/es/index')) return 'sheets-numfmt-ui-lib-es-index';
              if (id.includes('@univerjs/sheets-ui/lib/es/index')) return 'sheets-ui-lib-es-index';
              if (id.includes('@univerjs/ui/lib/es/index')) return 'ui-lib-es-index';
              if (id.includes('@univerjs/network/lib/es/facade')) return 'network-lib-es-facade';
              if (id.includes('@univerjs/sheets/lib/es/facade')) return 'sheets-lib-es-facade';
              if (id.includes('@univerjs/ui/lib/es/facade')) return 'ui-lib-es-facade';
              if (id.includes('@univerjs/docs-ui/lib/es/facade')) return 'docs-ui-lib-es-facade';
              if (id.includes('@univerjs/sheets-ui/lib/es/facade')) return 'sheets-ui-lib-es-facade';
              if (id.includes('@univerjs/engine-formula/lib/es/facade')) return 'engine-formula-lib-es-facade';
              if (id.includes('@univerjs/sheets-formula/lib/es/facade')) return 'sheets-formula-lib-es-facade';
              if (id.includes('@univerjs/sheets-numfmt/lib/es/facade')) return 'sheets-numfmt-lib-es-facade';
              if (id.includes('@univerjs/sheets-formula-ui/lib/es/facade')) return 'sheets-formula-ui-lib-es-facade';
              if (id.includes('@univerjs/sheets-sort/lib/es/locale/zh-CN')) return 'sheets-sort-lib-es-locale-zh-CN';
              if (id.includes('@univerjs/sheets-sort-ui/lib/es/locale/zh-CN')) return 'sheets-sort-ui-lib-es-locale-zh-CN';
              if (id.includes('@univerjs/sheets-sort/lib/es/index')) return 'sheets-sort-lib-es-index';
              if (id.includes('@univerjs/sheets-sort-ui/lib/es/index')) return 'sheets-sort-ui-lib-es-index';
              if (id.includes('@univerjs/sheets-sort/lib/es/facade')) return 'sheets-sort-lib-es-facade';
              if (id.includes('@univerjs/find-replace/lib/es/index')) return 'find-replace-lib-es-index';
              if (id.includes('@univerjs/sheets-find-replace/lib/es/index')) return 'sheets-find-replace-lib-es-index';
              if (id.includes('@univerjs/sheets-find-replace/lib/es/facade')) return 'sheets-find-replace-lib-es-facade';
              if (id.includes('@univerjs/find-replace/lib/es/locale/zh-CN')) return 'find-replace-lib-es-locale-zh-CN';
              if (id.includes('@univerjs/sheets-find-replace/lib/es/locale/zh-CN')) return 'sheets-find-replace-lib-es-locale-zh-CN';
              if (id.includes('@univerjs/drawing/lib/es/index')) return 'drawing-lib-es-index';
              if (id.includes('@univerjs/telemetry/lib/es/index')) return 'telemetry-lib-es-index';
              console.log(id);
              return 'univer-other';
            }
          },
          entryFileNames: "js/pms/[name].js",
          chunkFileNames: "js/pms/[name]-[hash].js",
          assetFileNames: "static/pms/[ext]/[name].[hash].[ext]",
        },
      },
      chunkSizeWarningLimit: 5000,
      assetsDir: "assets",
      minify: "terser",
      terserOptions: {
        compress: {
          drop_console: mode !== "development",
          drop_debugger: mode !== "development",
        },
      },
    },
    server: {
      host: true,
      port: 8080,
      open: true,
      cors: true,
    },
  };
});

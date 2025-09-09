import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ mode, command }) => {
  return {
    plugins: [react()],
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
          entryFileNames: "js/pms/[name].js",
          chunkFileNames: "js/pms/[name]-[hash].js",
          assetFileNames: "static/pms/[ext]/[name].[hash].[ext]",
          manualChunks(id) {
            if (id.includes('node_modules')) {
              // return 'vendor';
              return id.toString().split('node_modules/')[1].split('/')[0].toString()
            }
            return null;
          }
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

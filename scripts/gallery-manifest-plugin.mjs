import fs from "node:fs";
import path from "node:path";

const IMAGE = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"]);
const VIDEO = new Set([".mp4", ".webm", ".mov", ".m4v"]);

function rank(file) {
  if (/^coperta\./i.test(file)) return 0;
  if (file.startsWith("_")) return 2;
  return 1;
}

export function writeGalleryManifest(root) {
  const galerie = path.join(root, "public/galerie");
  const manifest = {};

  if (fs.existsSync(galerie)) {
    for (const service of fs.readdirSync(galerie, { withFileTypes: true })) {
      if (!service.isDirectory() || service.name.startsWith(".")) continue;
      const serviceDir = path.join(galerie, service.name);
      for (const item of fs.readdirSync(serviceDir, { withFileTypes: true })) {
        if (!item.isDirectory() || item.name.startsWith(".")) continue;
        const itemDir = path.join(serviceDir, item.name);
        const assets = fs
          .readdirSync(itemDir, { withFileTypes: true })
          .filter((entry) => entry.isFile())
          .map((entry) => entry.name)
          .flatMap((file) => {
            const ext = path.extname(file).toLowerCase();
            const kind = IMAGE.has(ext) ? "image" : VIDEO.has(ext) ? "video" : null;
            if (!kind) return [];
            return [
              {
                src: `/galerie/${encodeURIComponent(service.name)}/${encodeURIComponent(item.name)}/${encodeURIComponent(file)}`,
                file,
                kind,
                placeholder: file.startsWith("_"),
              },
            ];
          })
          .sort((a, b) => rank(a.file) - rank(b.file) || a.file.localeCompare(b.file, "ro"));
        manifest[`${service.name}/${item.name}`] = assets;
      }
    }
  }

  const outDir = path.join(root, "src/generated");
  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, "gallery-manifest.json");
  const next = `${JSON.stringify(manifest, null, 2)}\n`;
  const prev = fs.existsSync(outFile) ? fs.readFileSync(outFile, "utf8") : "";
  if (prev !== next) fs.writeFileSync(outFile, next);
  return manifest;
}

export function galleryManifestPlugin() {
  let root = process.cwd();
  let timer;

  const generate = () => writeGalleryManifest(root);

  return {
    name: "gallery-manifest",
    configResolved(config) {
      root = config.root;
    },
    buildStart() {
      generate();
    },
    configureServer(server) {
      generate();
      const galerie = path.join(root, "public/galerie");
      fs.mkdirSync(galerie, { recursive: true });
      server.watcher.add(galerie);
      const onChange = (file) => {
        if (!file.includes(`${path.sep}public${path.sep}galerie${path.sep}`)) return;
        clearTimeout(timer);
        timer = setTimeout(() => {
          generate();
          server.ws.send({ type: "full-reload" });
        }, 120);
      };
      server.watcher.on("add", onChange);
      server.watcher.on("unlink", onChange);
      server.watcher.on("change", onChange);
    },
  };
}

# tusk.tutla.net

The home page of [TuSK](https://github.com/Tutla-Studios/Tusk), built with Next.js and [@tutla/design](https://github.com/Tutla-Studios/tutla-design).

The docs are not here. They are written in the TuSK repository's [docs/](https://github.com/Tutla-Studios/Tusk/tree/main/docs) folder, where `docs/generate.py` builds the reference from TuSK's source, and Tutla Wiki syncs them to [wiki.tutla.net/tusk](https://wiki.tutla.net/tusk). The old `/docs/...` addresses on this site send readers to the same page there.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in build/
```

`npm run build` exports a static site and moves it to `build/`, which is the folder the server publishes. Every link the site makes is in `app/links.ts`.

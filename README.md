# moodspace web

a basic web app for exploring cozy interior moods.
i like pinterest and wanted something similar but on a much simpler level.
it is built with typescript, vite, and modular design principles.
so explore and save spaces that inspire you ✨

---

## features

* responsive feed layout
* image generation via **loremflickr** api
* hover to like or unlike a photo
* saved moods list that updates live
* "load more" button to extend the feed

---

## structure

```
src/
  app.ts
  main.ts
  styles.css
  ui/
  feed/
  store/
  design/
```

---

## run locally

```bash
npm install
npm run dev
```

then open:
`http://localhost:5173`

---

## testing

run all tests (smoke, unit, integration):

```bash
npm run test
```

---

## example

![moodspace web screenshot](/public/images/screenshot.png)

a feed of interiors like calm corners, soft studios, quiet desks, and warm shelves.
hover any photo to save it to your “moods” section.

<p align="center">
  <img src="./public/images/image.png" alt="moodspace hover example 1" width="30%">
  <img src="./public/images/image_2.png" alt="moodspace hover example 2" width="30%">
  <img src="./public/images/image_3.png" alt="moodspace hover example 3" width="30%">
</p>
---

## technologies

* **typescript**
* **vite**
* **vitest + jsdom**
* **vanilla css** 
* **localstorage**
* **loremflickr api** 

---
made with calm energy • moodspace ✨

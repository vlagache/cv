// Ouvre la page servie par `npm run dev` et l'enregistre en PDF dans public/,
// d'où elle est proposée au téléchargement sur le site.
import puppeteer from "puppeteer"

const fileName = "cv-vincent-lagache.pdf"

// Sur GitHub Actions (Ubuntu 24.04), le bac à sable de Chrome est bloqué :
// on le désactive uniquement là-bas. La page ouverte est la nôtre, en local.
const browser = await puppeteer.launch({
    args: process.env.CI ? ["--no-sandbox"] : [],
})
const page = await browser.newPage()
await page.goto("http://localhost:5173/cv/", { waitUntil: "networkidle0" })
await page.evaluate(() => document.fonts.ready)

await page.pdf({
    path: `./public/${fileName}`,
    preferCSSPageSize: true,
})

await browser.close()

console.log(`PDF généré : ${fileName}`)

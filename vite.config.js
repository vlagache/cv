import { defineConfig } from "vite"

// Date du jour à Paris, au format 27/11/2026.
function today() {
    return new Intl.DateTimeFormat("fr-FR", {
        timeZone: "Europe/Paris",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
    }).format(new Date())
}

// Remplace les repères de date dans index.html : la date de mise en ligne
// en bas de page, et la date dans le nom du PDF téléchargé.
const insertDates = {
    name: "insert-dates",
    transformIndexHtml(html) {
        const date = today()
        return html
            .replaceAll("__LAST_UPDATE__", date)
            .replaceAll("__PDF_DATE__", date.replaceAll("/", "-"))
    },
}

export default defineConfig({
    base: "/cv/",
    plugins: [insertDates],
})

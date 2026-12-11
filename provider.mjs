const kinds = ["audio"];
const title = "Audio de archivo";
const acceptedLicenses = new Set(["CC0-1.0", "PDM-1.0", "CC-BY-4.0", "CC-BY-SA-4.0", "CC-BY-3.0"]);
function items(catalog) {
    if (!Array.isArray(catalog.items)) throw new TypeError("El catálogo requiere items");
    return catalog.items.filter((item) => {
        if (typeof item?.id !== "string" || typeof item.title !== "string" ||
            !Array.isArray(item.genres) || !kinds.includes(item.kind)) return false;
        try {
            const url = new URL(item.videoUrl);
            return url.protocol === "https:" && !url.username && !url.password
                && (url.hostname === "archive.org" || url.hostname.endsWith(".archive.org"))
                && acceptedLicenses.has(item.license) && typeof item.credit === "string" && item.credit.trim().length > 0;
        } catch {
            return false;
        }
    }).map((item) => ({ ...item, ref: "cuytv-plugin-archive-audio/" + item.id }));
}

const normalize = (text) => text.normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase("es");

export const doors = {
    "home.getRows": (_params, catalog) => [{ id: "cuytv-plugin-archive-audio", title, items: items(catalog) }],
    "catalog.search": ({ query }, catalog) => {
        if (typeof query !== "string") throw new TypeError("La consulta debe ser texto");
        const text = normalize(query.trim());
        return items(catalog).filter((item) => [item.title, ...item.genres]
            .some((field) => typeof field === "string" && normalize(field).includes(text)));
    }
};


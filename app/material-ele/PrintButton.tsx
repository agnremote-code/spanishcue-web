"use client";

import styles from "./print.module.css";

/** «La galería de los artículos» → «la-galeria-de-los-articulos». */
const slugify = (text: string) => text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

/**
 * Opens every answer key, then the browser's print dialog ("Guardar como PDF"). The browser names the PDF after
 * document.title, so for the dialog the title becomes a descriptive file name (`fileName`, or «spanishcue-» plus the
 * page's last URL segment) and goes back afterwards.
 */
export default function PrintButton({ label = "Descargar ficha en PDF", fileName }: { label?: string; fileName?: string }) {
  const print = () => {
    document.querySelectorAll("main details").forEach((item) => item.setAttribute("open", ""));
    const title = document.title;
    const segment = window.location.pathname.split("/").filter(Boolean).pop() ?? "ficha";
    document.title = slugify(fileName ?? `spanishcue-${segment}`) || title;
    const restore = () => { document.title = title; window.removeEventListener("afterprint", restore); };
    window.addEventListener("afterprint", restore);
    window.print();
    // Some browsers never fire afterprint; the title must not stay as a file name.
    window.setTimeout(restore, 1500);
  };
  return (
    <button type="button" className={styles.printButton} onClick={print}>
      {label}
    </button>
  );
}

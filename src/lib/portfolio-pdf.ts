const pointers = import.meta.glob<{ url: string }>("/src/assets/portfolio/*.pdf.asset.json", {
  eager: true,
  import: "default",
});

/** The prebuilt PDF of the whole portfolio, when one has been generated. */
export const portfolioPdfUrl: string | undefined = Object.values(pointers)[0]?.url;

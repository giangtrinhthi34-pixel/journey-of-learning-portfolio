import { describe, expect, it } from "vitest";

import { findProject, projects, projectsIn } from "@/data/projects";
import { skills } from "@/data/skills";
import { asset, pageImage } from "@/lib/assets";

const slugs = (category: "academic" | "extended" | "supplementary") => projectsIn(category).map((p) => p.slug);

describe("owner's project classification", () => {
  it("lists Bài 1 to Bài 6 as academic, with Bài 6 an empty placeholder", () => {
    expect(projectsIn("academic").map((p) => p.code)).toEqual(["Bài 1", "Bài 2", "Bài 3", "Bài 4", "Bài 5", "Bài 6"]);
    const six = findProject("bai-6");
    expect(six?.pages).toBe(0);
    expect(six?.figures).toEqual([]);
    expect(six?.product.source).toBe("missing");
  });

  it("keeps Phú Yên and the survey as extended, data organisation as supplementary", () => {
    expect(slugs("extended")).toEqual(["phu-yen-da-phuong-tien", "mang-xa-hoi-sinh-vien"]);
    expect(slugs("supplementary")).toEqual(["du-lieu-ca-nhan"]);
  });

  it("does not present the AI ethics case anywhere", () => {
    expect(JSON.stringify(projects)).not.toContain("Hoàng Anh");
  });
});

describe("content safety and evidence", () => {
  it("publishes no student ID and marks the simulated survey data", () => {
    expect(JSON.stringify([projects, skills])).not.toContain("25030355");
    expect(findProject("mang-xa-hoi-sinh-vien")?.caveat).toContain("giả định");
  });

  it("has every document, page preview and figure it links to", () => {
    for (const project of projects) {
      if (project.pages) {
        expect(() => asset(`${project.slug}.pdf`)).not.toThrow();
        expect(() => asset(`${project.slug}.docx`)).not.toThrow();
      }
      for (let page = 1; page <= project.pages; page++) expect(() => pageImage(project.slug, page)).not.toThrow();
      for (const figure of project.figures) expect(() => asset(figure.file)).not.toThrow();
    }
    for (const skill of skills) {
      for (const item of skill.evidence) expect(findProject(item.slug)).toBeDefined();
    }
  });
});

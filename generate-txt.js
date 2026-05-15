const fs = require("fs");
const path = require("path");

const resume = JSON.parse(fs.readFileSync(path.resolve(__dirname, "resume.json"), "utf8"));

function formatDate(yyyymm) {
  const [year, month] = yyyymm.split("-");
  return new Date(parseInt(year), parseInt(month) - 1).toLocaleString("en-US", {
    month: "short",
    year: "numeric",
  });
}

const lines = [];

const p = resume.personal;
lines.push(
  [p.name, p.phone, p.email, p.linkedin, p.github, p.residency].join(" | ")
);
lines.push("");

lines.push("PROFESSIONAL EXPERIENCE");
for (const job of resume.experience) {
  const title = `${job.title}${job.project ? ` (${job.project})` : ""} - ${job.company}`;
  const date = `${formatDate(job.start)} - ${formatDate(job.end)}`;
  lines.push(`${title}  [${date}]`);
  lines.push(`Technology: ${job.technologies.join(" • ")}`);
  for (const bullet of job.bullets) {
    lines.push(`• ${bullet}`);
  }
  lines.push("");
}

lines.push("EDUCATION");
for (const edu of resume.education) {
  const date = `${formatDate(edu.start)} - ${formatDate(edu.end)}`;
  lines.push(`${edu.institution} (${edu.mode})  [${date}]`);
  lines.push(edu.degree);
  lines.push("");
}

lines.push("SKILLS");
lines.push(`Technical Skills: ${resume.skills.technical.join(" • ")}`);
lines.push(
  `Languages: ${resume.skills.languages.map((l) => `${l.language} (${l.proficiency})`).join(", ")}`
);
lines.push(`Certifications: ${resume.skills.certifications.join(", ")}`);

fs.writeFileSync(path.resolve(__dirname, "output.txt"), lines.join("\n"), "utf8");
console.log("TXT saved to output.txt");

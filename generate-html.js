const fs = require("fs");

const resume = JSON.parse(fs.readFileSync("resume.json", "utf-8"));

function formatDate(yyyymm) {
  const [year, month] = yyyymm.split("-");
  const date = new Date(parseInt(year), parseInt(month) - 1);
  return date.toLocaleString("en-US", { month: "short", year: "numeric" });
}

function buildHeader(personal) {
  return `<header>
    <span>${personal.name}</span>
    <span class="sep">|</span>
    <span>${personal.phone}</span>
    <span class="sep">|</span>
    <a href="mailto:${personal.email}">${personal.email}</a>
    <span class="sep">|</span>
    <a href="${personal.linkedin}" target="_blank">LinkedIn</a>
    <span class="sep">|</span>
    <a href="${personal.github}" target="_blank">Github</a>
    <span class="sep">|</span>
    <span>${personal.residency}</span>
  </header>`;
}

function buildExperience(experience) {
  const jobs = experience
    .map(
      (job) => `
        <div class="job">
          <div class="job-header">
            <span class="job-title">${job.title}${job.project ? ` - ${job.project}` : ""} - ${job.company}</span>
            <span class="job-date">${formatDate(job.start)} - ${formatDate(job.end)}</span>
          </div>
          <p class="tech">Technology: ${job.technologies.join(" • ")}</p>
          <ul>
            ${job.bullets.map((b) => `<li>${b}</li>`).join("\n            ")}
          </ul>
        </div>`,
    )
    .join("\n");

  return `<section>
        <h2>Professional Experience</h2>
        ${jobs}
      </section>`;
}

function buildEducation(education) {
  const entries = education
    .map(
      (edu) => `
        <div class="job">
          <div class="job-header">
            <span class="job-title">${edu.institution} (${edu.mode})</span>
            <span class="job-date">${formatDate(edu.start)} - ${formatDate(edu.end)}</span>
          </div>
          <p class="degree">${edu.degree}</p>
        </div>`,
    )
    .join("\n");

  return `<section>
        <h2>Education</h2>
        ${entries}
      </section>`;
}

function buildSkills(skills) {
  const languages = skills.languages
    .map((l) => `${l.language} (${l.proficiency})`)
    .join(", ");

  return `<section>
        <h2>Skills</h2>
        <div class="skills">
          <p><strong>Technical Skills:</strong> ${skills.technical.join(" • ")}</p>
          <p><strong>Languages:</strong> ${languages}</p>
          <p><strong>Certifications:</strong> ${skills.certifications.join(", ")}</p>
        </div>
      </section>`;
}

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${resume.personal.name} - Resume</title>
    <link rel="stylesheet" href="styles.css" />
  </head>
  <body>
    <div class="resume">
      ${buildHeader(resume.personal)}

      ${buildExperience(resume.experience)}

      ${buildEducation(resume.education)}

      ${buildSkills(resume.skills)}
    </div>
  </body>
</html>
`;

fs.writeFileSync("output.html", html);
console.log("output.html generated");

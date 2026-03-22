import data from "./data.json";

// Expected values (copied verbatim from data.json)
const expected = [
  138.64661140304366,
  114.35143799257997,
  104.61834129161124,
  120.46208811014057,
  406.31486713248995,
  333.97189575898085,
  465.65202119092083,
  206.87910286098676,
];

const output = document.getElementById("output");
const lines = [];

lines.push("Float precision test: JSON import vs inline literals\n");

let failures = 0;
for (let i = 0; i < expected.length; i++) {
  const fromJson = data.values[i];
  const inline = expected[i];
  const match = fromJson === inline;
  if (!match) failures++;
  lines.push(
    `[${match ? "PASS" : "FAIL"}] values[${i}]: json=${fromJson.toPrecision(20)} inline=${inline.toPrecision(20)}${match ? "" : ` diff=${(fromJson - inline).toExponential()}`}`
  );
}

lines.push(`\n${expected.length - failures}/${expected.length} passed`);
output.textContent = lines.join("\n");

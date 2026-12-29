"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type Answers = {
  roofAge: string;
  roofCondition: string;
  water: string;
  mold: string;
  moisture: string;
  gutters: string;
  foundation: string;
  hvac: string;
};

const questions: { key: keyof Answers; label: string; options: { value: string; label: string }[] }[] = [
  {
    key: "roofAge",
    label: "How old is the roof?",
    options: [
      { value: "under-10", label: "Under 10 years" },
      { value: "10-14", label: "10 to 14 years" },
      { value: "15-20", label: "15 to 20 years" },
      { value: "over-20", label: "Over 20 years" },
      { value: "unsure", label: "Not sure" },
    ],
  },
  {
    key: "roofCondition",
    label: "How does the roof look?",
    options: [
      { value: "sound", label: "No obvious damage" },
      { value: "worn", label: "Worn, curling, or missing shingles" },
      { value: "leaking", label: "It is leaking now" },
    ],
  },
  {
    key: "water",
    label: "Any past leaks or water damage?",
    options: [
      { value: "none", label: "None that I know of" },
      { value: "repaired", label: "Yes, and it was repaired" },
      { value: "open", label: "Yes, and it is not fully repaired" },
    ],
  },
  {
    key: "mold",
    label: "Any mold or a lasting musty smell?",
    options: [
      { value: "no", label: "No" },
      { value: "yes", label: "Yes" },
    ],
  },
  {
    key: "moisture",
    label: "Crawl space or basement moisture?",
    options: [
      { value: "dry", label: "Dry, or no crawl space" },
      { value: "damp", label: "Damp or musty" },
      { value: "water", label: "Standing water" },
    ],
  },
  {
    key: "gutters",
    label: "Gutters",
    options: [
      { value: "clear", label: "Cleaned this year" },
      { value: "clogged", label: "Clogged or overflowing" },
      { value: "none", label: "No gutters" },
    ],
  },
  {
    key: "foundation",
    label: "Foundation cracks, sticking doors, or uneven floors?",
    options: [
      { value: "no", label: "No" },
      { value: "yes", label: "Yes" },
    ],
  },
  {
    key: "hvac",
    label: "Heating or cooling trouble?",
    options: [
      { value: "none", label: "No current trouble" },
      { value: "repair", label: "Needs repair or a tune-up" },
      { value: "out", label: "No heat or no AC now" },
    ],
  },
];

const empty: Answers = {
  roofAge: "",
  roofCondition: "",
  water: "",
  mold: "",
  moisture: "",
  gutters: "",
  foundation: "",
  hvac: "",
};

export function ReadinessCheck() {
  const [answers, setAnswers] = useState<Answers>(empty);
  const [show, setShow] = useState(false);

  const result = useMemo(() => {
    let score = 100;
    const fixes: { href: string; label: string }[] = [];
    if (answers.roofAge === "over-20") score -= 18;
    else if (answers.roofAge === "15-20") score -= 10;
    else if (answers.roofAge === "10-14") score -= 4;
    else if (answers.roofAge === "unsure") score -= 6;
    if (answers.roofCondition === "worn") score -= 12;
    if (answers.roofCondition === "leaking") score -= 22;
    if (answers.water === "repaired") score -= 6;
    if (answers.water === "open") score -= 16;
    if (answers.mold === "yes") score -= 14;
    if (answers.moisture === "damp") score -= 8;
    if (answers.moisture === "water") score -= 16;
    if (answers.gutters === "clogged") score -= 8;
    if (answers.gutters === "none") score -= 3;
    if (answers.foundation === "yes") score -= 12;
    if (answers.hvac === "repair") score -= 8;
    if (answers.hvac === "out") score -= 16;
    score = Math.max(0, score);

    if (answers.roofAge !== "under-10" || answers.roofCondition !== "sound") {
      fixes.push({ href: "/roofing", label: "Roof age or condition" });
    }
    if (answers.water !== "none" || answers.mold === "yes") {
      fixes.push({ href: "/water-damage", label: "Water damage or mold" });
    }
    if (answers.moisture !== "dry" || answers.foundation === "yes") {
      fixes.push({ href: "/foundation", label: "Foundation or crawl space" });
    }
    if (answers.hvac !== "none") fixes.push({ href: "/hvac", label: "HVAC" });
    if (answers.gutters !== "clear") fixes.push({ href: "/gutters", label: "Gutters" });
    if (fixes.length === 0) fixes.push({ href: "/home-cleaning", label: "Home cleaning" });

    const band =
      score >= 80 ? "Few issues reported" : score >= 55 ? "Some items to address" : "Several items to address";
    return { band, fixes };
  }, [answers]);

  const complete = questions.every((question) => answers[question.key]);

  return (
    <div className="card readiness">
      {questions.map((question) => (
        <fieldset className="field" key={question.key}>
          <legend>{question.label}</legend>
          <div className="choices">
            {question.options.map((option) => (
              <label className="choice" key={option.value}>
                <input
                  type="radio"
                  name={question.key}
                  value={option.value}
                  checked={answers[question.key] === option.value}
                  onChange={() => setAnswers((current) => ({ ...current, [question.key]: option.value }))}
                />
                {option.label}
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      <button className="button" type="button" disabled={!complete} onClick={() => setShow(true)}>
        See the readiness summary
      </button>
      {show ? (
        <div className="result">
          <p className="eyebrow">Checklist summary</p>
          <h2>{result.band}</h2>
          <p>
            This summary only restates the answers above. It is not an inspection or a quote. An old roof or
            past water damage can matter to insurers, but this check does not sell insurance.
          </p>
          <ul>
            {result.fixes.map((fix) => (
              <li key={fix.href}>
                <Link href={fix.href}>{fix.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

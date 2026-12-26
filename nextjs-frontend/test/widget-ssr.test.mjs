import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import contract from "../src/app/reactedge/contracts/categoryfaq/home.json" with { type: "json" };

test("homepage renders all five FAQ disclosures once outside script payloads", () => {
  const page = readFileSync(".next/server/app/index.html", "utf8").replace(/<script\b[^>]*>.*?<\/script>/gs, "");
  const items = [...page.matchAll(/<details><summary>(.*?)<\/summary><p class="categoryfaq__answer">(.*?)<\/p><\/details>/gs)];
  assert.equal(items.length, 5);
  assert.deepEqual(items.map(([, question, answer]) => ({ question, answer })), contract.data.faqs);
});

test("homepage includes one banner, selling points panel and consultation form before JavaScript", () => {
  const html = readFileSync(".next/server/app/index.html", "utf8").replace(/<script\b[^>]*>.*?<\/script>/gs, "");
  for (const attr of ["data-banner-slide", "data-usp-widget", "data-contact-form"]) {
    assert.equal(html.split(attr).length, 2, attr);
  }
  assert.match(html, /Build strength\./);
  assert.match(html, /href="#services">Explore services/);
  assert.match(html, /I’m an independent personal trainer based in Poole/);
  assert.match(html, /data-field-name="message"/);
  assert.match(html, /mailto:/);
});

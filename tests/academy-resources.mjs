import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {collections,resources,published,listening} from "../app/data/academy.ts";
import {product} from "../app/academy/pdf-test/checks.ts";

test("Versioned Academy resources keep the checkout demonstration isolated",()=>{
  assert.equal(Object.keys(collections).length,6);
  assert.equal(new Set(resources.map(r=>r.id)).size,resources.length);
  assert.equal(listening.productId,product.id);
  assert.ok(!published.includes(listening));
  for(const item of resources){
    assert.ok(item.version>0&&item.chapters.length&&collections[item.collection]);
    if(item.access==="test")assert.ok(!("file" in item));
    else assert.equal(readFileSync("public"+item.file).subarray(0,5).toString(),"%PDF-");
  }
});

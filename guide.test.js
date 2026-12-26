import test from "node:test";
import assert from "node:assert/strict";
import { classify } from "./src/guide.js";
for(const [message, expected] of [
 ["Comparer deux emballages",0],["life cycle assessment",0],
 ["bilan carbone",1],["annual emissions",1],["déclaration environnementale",2],["We need an EPD",2],
 ["CO2 par bouteille",3],["carbon footprint per T-shirt",3],["carbone",-1],["hello",-1]
]) test(message,()=>assert.equal(classify(message),expected));

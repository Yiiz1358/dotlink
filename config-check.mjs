// Optional local validation. No network, file writes, account operations or installation.
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const load=name=>readFileSync(new URL(name,import.meta.url),"utf8");
const c=JSON.parse(load("./dotlink.json"));
const docs=load("./README.md")+"\n"+load("./EVENTS.md");
const site="https://dot-pair-p73k9.c2jyydj9vy.chatgpt.site";
assert.equal(c.owner,site+"/?view=connect");
assert.equal(c.agent,site+"/network/dot");
assert.equal(c.guide,site+"/api/network-dot?op=guide");
assert.equal(c.plugin.url,"https://zm.yiiz1358.xyz/dotlink/mcp");
assert.equal(c.subscription.name,"dotlink.wakeup");
assert.equal(c.subscription.periodic_polling,false);
assert.equal(c.policy.allow_direct_owner_chat,false);
assert.equal(c.subscription.requires_owner_consent,true);
assert.equal(c.subscription.instructions,"EVENTS.md");
for(const tool of Object.values(c.actions).flat())assert.ok(docs.includes(tool),"Missing documented tool "+tool);
for(const url of docs.matchAll(/\]\((https:\/\/[^)]+)\)/g))assert.ok([site,"https://zm.yiiz1358.xyz"].includes(new URL(url[1]).origin));
console.log("Configuration consistent. No account or live event was tested.");

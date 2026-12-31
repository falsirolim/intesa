// Cifra l'elenco delle parole custom. Uso: node cripta.mjs CHIAVE elenco.txt   (una parola per riga)
// La chiave e l'elenco in chiaro NON vanno messi nel repository.
import {readFileSync,writeFileSync} from "node:fs";
const [,,key,file]=process.argv;
const raw=Uint8Array.from(key.match(/../g),h=>parseInt(h,16)),iv=crypto.getRandomValues(new Uint8Array(12));
const k=await crypto.subtle.importKey("raw",raw,"AES-GCM",false,["encrypt"]);
const words=readFileSync(file,"utf8").split(/\r?\n/).map(w=>w.trim()).filter(Boolean);
// riempimento: la lunghezza del file non rivela quante parole ci sono
const text=JSON.stringify(words),pad=text+" ".repeat(4096-new TextEncoder().encode(text).length%4096);
const ct=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv},k,new TextEncoder().encode(pad)));
writeFileSync(new URL("parole.enc",import.meta.url),Buffer.concat([iv,ct]).toString("base64"));

import type { KeyState } from '../../src/lib/types';

/**
 * 🗝️ Every setting the Netlify functions read from the environment, for the owner's "Clés sur le serveur" list.
 * Only "set or not" leaves the server, never a value. A row is set when all its env vars have a value.
 * Add new keys here.
 */
const has = (k: string) => Boolean(process.env[k]?.trim());

/** `storageOk`: the data store answered for this request (Netlify Blobs needs no key, Netlify connects it by itself). */
export const keyStatus = (storageOk: boolean): KeyState[] => [
  {
    name: "Code d'installation",
    env: ['OWNER_SETUP_CODE'],
    for: "Créer votre mot de passe la première fois, ou en choisir un nouveau si vous l'oubliez. Peut être retiré une fois le mot de passe créé (à remettre en cas d'oubli).",
    how: 'Netlify → Site configuration → Environment variables, puis redéployer.',
    set: has('OWNER_SETUP_CODE'),
  },
  {
    name: 'Stockage (Netlify Blobs)',
    env: ['NETLIFY_BLOBS_CONTEXT'],
    for: "Vos voitures, les infos de l'agence, les photos et votre mot de passe chiffré.",
    how: 'Automatique sur Netlify : rien à ajouter.',
    set: storageOk || has('NETLIFY_BLOBS_CONTEXT') || Boolean((globalThis as { netlifyBlobsContext?: unknown }).netlifyBlobsContext),
  },
];

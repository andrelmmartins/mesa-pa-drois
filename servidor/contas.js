// Guarda e busca partidas longas na conta de quem está jogando. Sem conta, a partida vive só na memória
const URL_CONTAS = process.env.CONTAS || 'https://br-hidden-bread-blhdhkq1-contas.compute.c-17.us-east-1.aws.neon.tech';
const chama = async (rota, chave, corpo) => { try { const r = await fetch(`${URL_CONTAS}/${rota}`, { method: 'POST', signal: AbortSignal.timeout(9000), headers: { authorization: 'Bearer ' + chave }, body: JSON.stringify(corpo) }); return r.ok ? await r.json() : null } catch { return null } };
export const guarda = (codigo, dados, chave) => chama('guardar', chave, { codigo, dados });
export const busca = async (codigo, chave) => (await chama('sala', chave, { codigo }))?.dados || null;

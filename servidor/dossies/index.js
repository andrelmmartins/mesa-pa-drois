import corrida from './corrida.js'; import apagao from './apagao.js'; import botija from './botija.js'; import maresia from './maresia.js';
import { prepara } from '../dossie.js';
export const DOSSIES = [corrida, apagao, botija, maresia].map(prepara);

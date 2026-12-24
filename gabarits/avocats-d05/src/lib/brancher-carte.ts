// Importé par les pages à fiches ou à onglets : un seul enregistrement, même après navigation côté client.
import { onPage } from '../engine';
import { carte } from './interactions-carte';
onPage(() => carte());

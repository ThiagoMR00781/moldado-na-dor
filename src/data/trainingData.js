/**
 * Dados do programa de treino.
 * Cada exercício: musculo, nome, series, reps, descanso, metodo, observação.
 */

function ex(m, e, s, r, d, method, obs) {
  return { m, e, s, r, d, method, obs: obs || '' };
}
function cardio(nome, dur, obs) {
  return { m: 'CARDIO', e: nome, s: '', r: '', d: dur, method: '', obs: obs || '', isCardio: true };
}

const OBS_CARGA = 'A cada série, aumenta a carga em todos os exercícios.';
const OBS_PROGREDIR = 'Progredir carga por série.';

/* ---------- SEMANA 1 A 3 ---------- */
const S1_A = {
  foco: 'Dorsal, Bíceps, Abdômen',
  obsGeral: OBS_CARGA,
  exs: [
    ex('Dorsal', 'Barra fixa pegada neutra', '1 aquecimento + 4', 'MAX', '2 a 3 min', 'Non Stop', 'Fazer o máximo de reps possíveis'),
    ex('Dorsal', 'Pulley frente pegada pronada', '5', '15 a 20', '2 a 3 min', 'Convencional'),
    ex('Dorsal', 'Remada curvada com barra pronada', '5', '15 a 20', '2 a 3 min', 'Isometria', '2 seg de pico de contração'),
    ex('Dorsal', 'Remada serrote', '4', '15 a 20', '2 a 3 min', 'Convencional'),
    ex('Dorsal', 'Remada cavalinho', '4', '15 a 20', '1 a 2 min', 'Convencional'),
    ex('Bíceps', 'Rosca inclinada com halter', '4', '15 a 20', '1 a 2 min', 'Isometria', '2 seg de pico de contração'),
    ex('Bíceps', 'Rosca alternada', '4', '15 a 20', '1 a 2 min', 'Convencional'),
    ex('Abs', 'Abdominal reto na polia', '4', '15 a 20', '1 min', 'Convencional'),
    cardio('Cardio', '30 min', 'Intensidade moderada · 130bpm'),
  ],
};
const S1_B = {
  foco: 'Peitoral, Ombro, Tríceps',
  obsGeral: OBS_CARGA,
  exs: [
    ex('Peitoral', 'Supino inclinado com halter', '1 aquecimento + 4', '15,12,10,10,8', '2 a 3 min', 'Pirâmide crescente', 'Subir carga a cada série'),
    ex('Peitoral', 'Crucifixo inclinado com halteres', '4', '12,10,10,8', '2 a 3 min', 'Pirâmide crescente', 'Subir carga a cada série'),
    ex('Peitoral', 'Supino reto com halter', '5', '12,10,10,8,8', '2 a 3 min', 'Pirâmide crescente', 'Subir carga a cada série'),
    ex('Peitoral', 'Cross over polia alta', '5', '8 a 10', '2 a 3 min', 'Isometria', '2 seg de pico de contração'),
    ex('Ombro', 'Desenvolvimento Arnold', '4', '10 a 12', '1 a 2 min', 'Convencional'),
    ex('Ombro', 'Elevação lateral', '5', '10 a 12', '1 a 2 min', 'Drop-set', 'Pós última série: -20% carga e fazer até a falha'),
    ex('Ombro', 'Elevação frontal com corda na polia', '4', '10 a 12', '1 a 2 min', 'Negativa', 'Segurar 3 seg negativa'),
    ex('Tríceps', 'Tríceps francês no cross', '3', '12', '1 a 2 min', 'Convencional'),
    ex('Tríceps', 'Tríceps corda', '3', '12', '1 a 2 min', 'Convencional'),
    cardio('Cardio · esteira', '30 min', 'Intensidade moderada · 130bpm'),
  ],
};
const S1_C = {
  foco: 'Membro Inferior',
  obsGeral: OBS_CARGA,
  exs: [
    ex('MI', 'Banco adutor', '3', '15', '1 a 2 min', 'Convencional'),
    ex('MI', 'Agachamento livre com barra', '3', '10,10,8', '2 a 4 min', 'Pirâmide crescente', 'Subir carga a cada série'),
    ex('MI', 'Leg press 45°', '3', '12,12,10', '2 a 4 min', 'Pirâmide crescente', 'Subir carga a cada série'),
    ex('MI', 'Mesa flexora', '6', '10 a 12', '1 a 4 min', 'Convencional'),
    ex('MI', 'Stiff com barra', '6', '12', '1 a 3 min', 'Negativa', 'Segurar 5 seg negativa'),
    ex('MI', 'Elevação pélvica com barra', '4', '8,8,8,6', '2 a 4 min', 'Pirâmide crescente', 'Subir carga a cada série'),
    ex('MI', 'Banco extensor', '4', '12,12,10,3/20', '2 a 4 min', 'Cluster set', 'Fazer 20 reps em 3 blocos com carga alta'),
    ex('MI', 'Banco abdutor', '3', '10 a 12', '1 a 3 min', 'Convencional'),
    ex('MI', 'Panturrilha sentado', '5', '15 a 20', '1 min', 'Convencional'),
    cardio('Cardio · esteira', '30 min', 'Intensidade moderada · 130bpm'),
  ],
};
const S1_D = {
  foco: 'Dorsais, Ombro, Bíceps',
  obsGeral: OBS_CARGA,
  exs: [
    ex('Dorsais', 'Pulldown corda', '1 aquecimento + 4', '15,12,12,10,10', '1 a 3 min', 'Pirâmide crescente', 'Subir carga a cada série'),
    ex('Dorsais', 'Remada curvada com barra no Smith', '5', '10 a 12', '1 a 4 min', 'Isometria', 'Pegada pronada · 2 seg de pico de contração'),
    ex('Dorsais', 'Puxada alta unilateral', '5', '8 a 10', '1 a 3 min', 'Isometria', '3 seg de pico de contração'),
    ex('Dorsais', 'Pulley frente pegada neutra', '5', '10,10,10,8,8', '2 a 3 min', 'Pirâmide crescente', 'Subir carga a cada série'),
    ex('Dorsais', 'Pulley frente pegada supinada', '4', '10 a 12', '2 a 3 min', 'Convencional'),
    ex('Ombro', 'Crucifixo inverso na polia', '5', '12', '1 a 2 min', 'Convencional'),
    ex('Bíceps', 'Rosca direta com barra W', '4', '10 a 12', '1 a 3 min', 'Negativa', '3 seg negativa'),
    ex('Bíceps', 'Rosca com corda polia baixa', '4', '10 a 12', '1 a 3 min', 'Convencional'),
    cardio('Cardio · esteira', '30 min', 'Intensidade moderada · 130bpm'),
  ],
};
const S1_E = {
  foco: 'Peitoral, Ombro, Tríceps, Abs',
  obsGeral: '',
  exs: [
    ex('Peitoral', 'Supino inclinado no Smith', '1 aquecimento + 4', '15,10,10,8,8', '2 a 4 min', 'Pirâmide crescente', 'Subir carga a cada série'),
    ex('Peitoral', 'Crucifixo 45°', '4', '10,10,8,8', '2 a 4 min', 'Pirâmide crescente', 'Inclinado na polia'),
    ex('Peitoral', 'Supino reto no Smith', '5', '12,12,10,10,8', '2 a 4 min', 'Pirâmide crescente', 'Subir carga a cada série'),
    ex('Peitoral', 'Voador peitoral aberto', '4', '10 a 12', '1 a 3 min', 'Isometria', '2 seg de pico de contração'),
    ex('Ombro', 'Elevação frontal com barra na polia', '5', '12', '1 a 2 min', 'Negativa', '3 seg negativa'),
    ex('Ombro', 'Elevação lateral no cross', '5', '12', '1 a 3 min', 'Convencional'),
    ex('Ombro', 'Elevação lateral', '5', '12', '1 a 3 min', 'Drop-set', 'Reduzir 20% carga e fazer até a falha'),
    ex('Tríceps', 'Tríceps corda', '3', '10 a 12', '1 a 3 min', 'Convencional'),
    ex('Tríceps', 'Tríceps testa no cross', '3', '10 a 12', '1 a 3 min', 'Convencional'),
    ex('Abs', 'Abdominal prancha solo', '4', '15 a 20', '1 min', 'Convencional'),
  ],
};

/* ---------- SEMANA 4 CHOQUE (reaproveitada na Semana 8) ---------- */
const SC_A = {
  foco: 'Dorsais, Bíceps',
  obsGeral: '',
  exs: [
    ex('Dorsais', 'Pulley frente pegada pronada', '4', '20/18/15/12', '1 a 2 min', 'Pirâmide crescente', OBS_PROGREDIR),
    ex('Dorsais', 'Remada cavalinho', '4', '20/18/15/12', '1 a 2 min', 'Pirâmide crescente', OBS_PROGREDIR),
    ex('Dorsais', 'Remada baixa no triângulo', '3', '15 a 20', '1 a 2 min', 'Método', OBS_PROGREDIR),
    ex('Dorsais', 'Remada baixa aberta neutra', '3', '15 a 20', '1 a 2 min', 'Convencional', OBS_PROGREDIR),
    ex('Bíceps', 'Rosca martelo alternada', '4', '15 a 20', '1 a 2 min', 'Método', OBS_PROGREDIR),
    ex('Bíceps', 'Rosca concentrada', '5', '15 a 20', '1 a 2 min', 'Convencional', OBS_PROGREDIR),
    cardio('Esteira', '20 min'),
  ],
};
const SC_B = {
  foco: 'Peitoral, Ombros',
  obsGeral: '',
  exs: [
    ex('Peitoral', 'Supino inclinado na máquina', '3', '20/18/15', '1 a 2 min', 'Pirâmide crescente', OBS_PROGREDIR),
    ex('Peitoral', 'Supino reto na máquina', '4', '20/18/15/12', '1 a 2 min', 'Pirâmide crescente', OBS_PROGREDIR),
    ex('Peitoral', 'Cross over polia média', '3', '15 a 20', '1 a 2 min', 'Método', OBS_PROGREDIR),
    ex('Ombros', 'Desenvolvimento com halter', '3', '6 a 10', '1 a 2 min', 'Convencional', OBS_PROGREDIR),
    ex('Ombros', 'Elevação lateral', '4', '15 a 20', '1 a 2 min', 'Rest-pause', OBS_PROGREDIR),
    ex('Ombros', 'Elevação frontal alternada', '3', '20', '1 a 2 min', 'Convencional', OBS_PROGREDIR),
    cardio('Esteira', '20 min'),
  ],
};
const SC_C = {
  foco: 'Membro Inferior',
  obsGeral: '',
  exs: [
    ex('MI', 'Banco extensor', '3', '50', '1 a 2 min', 'Pré-exaustão', '10 reps, segura 10s em cima + 10 reps, assim até completar 50 reps'),
    ex('MI', 'Agachamento no Smith', '4', '15 a 20', '2 a 3 min', 'Convencional', OBS_PROGREDIR),
    ex('MI', 'Leg press 45°', '4', '30', '2 a 3 min', 'Rest-pause', '10 reps, segura 10s em isometria + 10 reps, assim até completar 30 reps'),
    ex('MI', 'Banco extensor', '4', '15 a 20', '1 a 2 min', 'Método', OBS_PROGREDIR),
    ex('MI', 'Passada', '3', 'Até a falha', '1 a 2 min', 'Método', OBS_PROGREDIR),
    ex('MI', 'Panturrilha vertical', '4', '15 a 20', '45 seg', 'Rest-pause', OBS_PROGREDIR),
    cardio('Bicicleta', '20 min'),
  ],
};
const SC_D = {
  foco: 'Dorsais, Tríceps',
  obsGeral: '',
  exs: [
    ex('Dorsais', 'Pulley frente pegada neutra', '4', '15 a 20', '1 a 2 min', 'Rest-pause', OBS_PROGREDIR),
    ex('Dorsais', 'Remada baixa supinada', '4', '15 a 20', '1 a 2 min', 'Convencional', OBS_PROGREDIR),
    ex('Dorsais', 'Remada baixa no triângulo', '4', '20/18/15/12', '1 a 2 min', 'Método', OBS_PROGREDIR),
    ex('Dorsais', 'Meio terra', '3', '15/12/10', '1 a 2 min', 'Pirâmide crescente', OBS_PROGREDIR),
    ex('Tríceps', 'Tríceps francês com barra', '5', '20', '1 a 2 min', 'Convencional', OBS_PROGREDIR),
    ex('Tríceps', 'Tríceps testa barra W', '4', '15 a 20', '1 a 2 min', 'Método', OBS_PROGREDIR),
    cardio('Esteira', '20 min'),
  ],
};
const SC_E = {
  foco: 'Ombros, Peitoral',
  obsGeral: '',
  exs: [
    ex('Ombros', 'Elevação lateral no cross', '5', '15 a 20', '1 a 2 min', 'Método', OBS_PROGREDIR),
    ex('Ombros', 'Crucifixo inverso na polia', '4', '15 a 20', '1 a 2 min', 'Convencional', OBS_PROGREDIR),
    ex('Ombros', 'Desenvolvimento com halter', '4', '20/18/15/12', '1 a 2 min', 'Pirâmide crescente', OBS_PROGREDIR),
    ex('Peitoral', 'Crucifixo inclinado cross', '4', '20/18/15/12', '1 a 2 min', 'Pirâmide crescente', OBS_PROGREDIR),
    ex('Peitoral', 'Supino reto na máquina', '3', '15 a 20', '1 a 2 min', 'Método', OBS_PROGREDIR),
    ex('Peitoral', 'Flexão de braços solo', '3', 'Falha', '1 a 2 min', 'Convencional', OBS_PROGREDIR),
    cardio('Esteira', '20 min'),
  ],
};
const SC_F = {
  foco: 'Membro Inferior (posterior)',
  obsGeral: '',
  exs: [
    ex('MI', 'Banco flexor', '4', '50', '2 a 3 min', 'Pré-exaustão', '10 reps, segura 10s em cima + 10 reps, assim até completar 50 reps'),
    ex('MI', 'Stiff', '3', '20/18/15', '2 a 3 min', 'Pirâmide crescente', OBS_PROGREDIR),
    ex('MI', 'Mesa flexora', '3', '30', '1 a 2 min', 'Método', '10 reps, segura 10s em isometria + 10 reps, assim até completar 30 reps'),
    ex('MI', 'Elevação pélvica', '3', '20/18/15', '2 a 3 min', 'Método', OBS_PROGREDIR),
    ex('MI', 'Agachamento no hack', '3', '15 a 20', '1 a 2 min', 'Pirâmide crescente', OBS_PROGREDIR),
    ex('MI', 'Banco abdutor', '3', '15 a 20', '2 a 3 min', 'Convencional', OBS_PROGREDIR),
    ex('MI', 'Panturrilha vertical', '4', '15 a 20', '45 seg', 'Rest-pause', OBS_PROGREDIR),
    cardio('Bicicleta', '20 min'),
  ],
};

/* ---------- SEMANA 5 A 7 ---------- */
const S57_A = {
  foco: 'Costas, Abdômen',
  obsGeral: OBS_CARGA,
  exs: [
    ex('Costas', 'Remada curvada com barra pronada', '5', '1x15-20 / 3x8-12 / 1x4-6', '1 a 2 min', 'Convencional'),
    ex('Costas', 'Remada serrote', '5', '3x8-12 / 2x4-6', '1 a 2 min', 'Convencional'),
    ex('Costas', 'Remada baixa aberta pronada', '4', '3x8-12 / 1 rest', '1 a 2 min', 'Rest-pause', 'Rest na última série: 8 reps + 20 seg de descanso + reps até a falha'),
    ex('Costas', 'Pulley frente pegada supinada', '4', '3x8-12 / 1x4-8', '1 a 2 min', 'Convencional'),
    ex('Costas', 'Pulldown corda', '4', '3x8-12 / 1x4-8', '1 a 2 min', 'Máximo de amplitude', 'Fazer maior amplitude e segurar pico de contração por 2 segundos'),
    ex('Costas', 'Hiperextensão de tronco (mesa romana)', '4', '15 a 20', '1 min', 'Convencional'),
    ex('Abdômen', 'Abdominal infra na paralela', '4', '15 a 20', '—', 'Convencional'),
    cardio('Cardio · esteira', '35 min', 'Intensidade média · 130bpm'),
  ],
};
const S57_B = {
  foco: 'Peitoral, Abdômen',
  obsGeral: OBS_CARGA,
  exs: [
    ex('Peitoral', 'Supino inclinado na máquina', '6', '1x15-20 / 3x8-12 / 1x4-6', '1 a 2 min', 'Convencional'),
    ex('Peitoral', 'Crucifixo inclinado na polia', '4', '8 a 12', '1 a 2 min', 'Pico de contração', '2 seg de pico de contração'),
    ex('Peitoral', 'Supino declinado máquina', '4', '8 a 12', '1 a 2 min', 'Convencional'),
    ex('Peitoral', 'Cross over polia alta', '4', '3x8-12 / 1x4-8', '1 a 2 min', 'Convencional'),
    ex('Peitoral', 'Crucifixo', '4', '3x8-12 / 1x4-8', '1 a 2 min', 'Convencional'),
    ex('Peitoral', 'Pullover', '4', 'Falha', '1 a 2 min', 'Convencional', 'Falhar até 12 reps'),
    ex('Abdômen', 'Abdominal supra solo', '3', '15 a 20', '1 min', 'Convencional'),
    cardio('Cardio · esteira', '35 min', 'Intensidade média · 130bpm'),
  ],
};
const S57_C = {
  foco: 'Tríceps, Bíceps',
  obsGeral: OBS_CARGA,
  exs: [
    ex('Tríceps', 'Tríceps testa barra W', '4', '8 a 12', '1 a 2 min', 'Convencional'),
    ex('Tríceps', 'Tríceps corda', '4', '8 a 12', '1 a 2 min', 'Convencional'),
    ex('Tríceps', 'Tríceps pulley unilateral supinado', '4', 'Falha', '1 a 2 min', 'Convencional', 'Falhar até 12 reps'),
    ex('Tríceps', 'Tríceps francês com halter', '4', '8 a 12', '1 a 2 min', 'Convencional', 'Unilateral'),
    ex('Bíceps', 'Banco scott máquina', '4', '8 a 12', '1 a 2 min', 'Convencional'),
    ex('Bíceps', 'Rosca alternada', '4', '8 a 12', '1 a 2 min', 'Convencional'),
    ex('Bíceps', 'Rosca martelo com halter', '4', '8 a 12', '1 a 2 min', 'Convencional', 'Unilateral'),
    ex('Bíceps', 'Rosca concentrada', '4', 'Falha', '1 a 2 min', 'Convencional', 'Falhar até 12 reps'),
    cardio('Cardio · esteira', '35 min', 'Intensidade média'),
  ],
};
const S57_D = {
  foco: 'Membro Inferior',
  obsGeral: OBS_CARGA,
  exs: [
    ex('MMII', 'Agachamento livre com barra', '5', '10 a 12', '1 a 2 min', 'Convencional'),
    ex('MMII', 'Leg press 45°', '4', '8 a 12', '1 a 2 min', 'Convencional'),
    ex('MMII', 'Leg press horizontal unilateral', '5', '8 a 12', '1 a 2 min', 'Convencional'),
    ex('MMII', 'Banco extensor', '3', '1x8-12 / 2 rest in pause', '1 a 2 min', 'Convencional', 'Rest na última série: 8 reps + 20 seg de descanso + reps até a falha'),
    ex('MMII', 'Banco adutor', '4', '15 a 20', '1 a 2 min', 'Convencional'),
    ex('MMII', 'Banco flexor unilateral', '4', '8 a 12', '1 a 2 min', 'Convencional'),
    ex('MMII', 'Mesa flexora', '4', '8 a 12', '1 a 2 min', 'Pico de contração', '2 seg de pico de contração'),
    ex('MMII', 'Stiff', '3', '14-1', '1 a 2 min', 'Negativa'),
    ex('MMII', 'Banco abdutor', '3', '15 a 20', '1 a 2 min', 'Drop-set'),
    ex('MMII', 'Panturrilha sentado', '5', '15 a 20', '1 a 2 min', 'Convencional'),
    cardio('Cardio · esteira', '35 min', 'Intensidade média · 130bpm'),
  ],
};
const S57_E = {
  foco: 'Ombro',
  obsGeral: OBS_CARGA,
  exs: [
    ex('Ombro', 'Desenvolvimento máquina', '3', '8 a 12', '1 a 2 min', 'Convencional'),
    ex('Ombro', 'Desenvolvimento com halter', '4', '8 a 12', '1 a 2 min', 'Convencional'),
    ex('Ombro', 'Elevação lateral unilateral inclinada', '4', '8 a 12', '1 a 2 min', 'Convencional', 'Banco 45°'),
    ex('Ombro', 'Elevação lateral unilateral na polia (atrás)', '4', '12 a 15', '1 a 2 min', 'Pico de contração'),
    ex('Ombro', 'Elevação frontal com corda na polia', '3', '12 a 15', '1 a 2 min', 'Pico de contração', '2 seg de pico de contração'),
    ex('Ombro', 'Elevação frontal com halter pronado', '3', '8 a 12', '1 a 2 min', 'Convencional', 'Unilateral'),
    ex('Ombro', 'Crucifixo inverso com halter unilateral', '3', '15', '1 a 2 min', 'Convencional'),
    ex('Ombro', 'Encolhimento com barra à frente', '5', '14-1', '1 a 2 min', 'Convencional'),
    cardio('Cardio · esteira', '35 min', 'Intensidade média · 130bpm'),
  ],
};

/* =========================================================================
   ESTRUTURA DAS SEMANAS (usada pela UI)
========================================================================= */
export const WEEKS = [
  {
    id: 'w1',
    label: 'Semanas 1–3',
    sub: 'Base Oldschool',
    accent: 'gold',
    division: [
      ['SEG', 'A'],
      ['TER', 'B'],
      ['QUA', 'Cardio 40 min'],
      ['QUI', 'C'],
      ['SEX', 'D'],
      ['SÁB', 'E'],
      ['DOM', 'Descanso'],
    ],
    note: '',
    days: { A: S1_A, B: S1_B, C: S1_C, D: S1_D, E: S1_E },
  },
  {
    id: 'w4',
    label: 'Semana 4',
    sub: 'Choque',
    accent: 'red',
    division: null,
    note: 'Sequência sugerida A → F ao longo da semana, uma letra por dia de treino, com folga conforme sua rotina.',
    days: { A: SC_A, B: SC_B, C: SC_C, D: SC_D, E: SC_E, F: SC_F },
  },
  {
    id: 'w57',
    label: 'Semanas 5–7',
    sub: 'Volume',
    accent: 'gold',
    division: null,
    note: 'Sequência sugerida A → E ao longo da semana, uma letra por dia de treino, com folga conforme sua rotina.',
    days: { A: S57_A, B: S57_B, C: S57_C, D: S57_D, E: S57_E },
  },
  {
    id: 'w8',
    label: 'Semana 8',
    sub: 'Choque final',
    accent: 'red',
    division: [
      ['SEG', 'A'],
      ['TER', 'B'],
      ['QUA', 'C'],
      ['QUI', 'Só cardio'],
      ['SEX', 'D'],
      ['SÁB', 'E'],
      ['DOM', 'Descanso'],
    ],
    note: 'Programa F fica de reserva — encaixe no dia livre da semana ou use no lugar de outra letra, como preferir.',
    days: { A: SC_A, B: SC_B, C: SC_C, D: SC_D, E: SC_E, F: SC_F },
  },
];

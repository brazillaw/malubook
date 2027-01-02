/* =========================================================================
   MALUBOOK UNIFICADO — ETAPA 6A (UNIDADE 5 PARTE 1: PUERICULTURA & TRIAGENS)
   - 1. Curvas de Crescimento OMS (Tabelas LMS Oficiais 0–19a), Prematuros
        (Idade Corrigida + Intergrowth/Fenton 24–44s) e Síndrome de Down
        (Zemel 2015) com Gráfico Vetorial SVG Interativo e Alvo Genético
   - 2. Pressão Arterial Pediátrica (Diretriz AAP 2017 por Sexo, Idade e
        Percentil de Estatura + RN/Lactente <1 ano)
   - 3. Caderneta Vacinal Interativa (PNI/MS Atualizado vs SBIm + CRIE/RNPT)
   - 4. Central de Triagens 0–18 anos + Materna: Marcos/Denver II, EPDS
        (pontuação auditada e corrigida!), IRDI/SWYC, M-CHAT-R/F (20 itens
        c/ itens reversos 2, 5 e 12), SNAP-IV, SDQ/SCARED, PHQ-A/KADS-6 & HEADSSS
   ========================================================================= */
(function(){
'use strict';

// ===== 1. TABELAS LMS OFICIAIS DA OMS (WHO 2006 0–60m & WHO 2007 61–228m) =====
// Formato: [idadeMeses, L, M, S] — Interpolação contínua por mês exato
const WHO_LMS = {
  // Peso-para-Idade (kg): 0 a 120 meses (10 anos)
  wfa_M: [
    [0,0.3487,3.3464,0.14602],[1,0.2297,4.4709,0.13395],[2,0.197,5.5675,0.12385],[3,0.1738,6.3762,0.11727],
    [4,0.1553,7.0023,0.11316],[5,0.1395,7.5105,0.1108],[6,0.1257,7.934,0.10958],[9,0.0918,8.9014,0.10881],
    [12,0.0638,9.6479,0.10925],[15,0.0393,10.3075,0.11004],[18,0.0172,10.9382,0.11119],[24,-0.0219,12.1515,0.11426],
    [30,-0.0566,13.309,0.11761],[36,-0.0886,14.3429,0.12063],[42,-0.1187,15.3351,0.12362],[48,-0.1474,16.3389,0.12667],
    [54,-0.175,17.3446,0.13],[60,-0.2018,18.3366,0.13365],[72,-0.2588,20.5094,0.14197],[84,-0.3262,22.8857,0.15153],
    [96,-0.402,25.419,0.16231],[108,-0.4764,28.1104,0.17408],[120,-0.5351,31.156,0.18625]
  ],
  wfa_F: [
    [0,0.3809,3.2322,0.14171],[1,0.1714,4.1873,0.13724],[2,0.0962,5.1282,0.13000],[3,0.0402,5.8458,0.12619],
    [4,-0.005,6.4237,0.12402],[5,-0.043,6.8985,0.12274],[6,-0.0756,7.297,0.12204],[9,-0.1547,8.2254,0.1217],
    [12,-0.2143,8.9481,0.12268],[15,-0.2618,9.6008,0.12388],[18,-0.3007,10.2315,0.12517],[24,-0.3612,11.4775,0.12824],
    [30,-0.4063,12.7105,0.13179],[36,-0.4408,13.8503,0.13569],[42,-0.4682,14.9746,0.13998],[48,-0.4908,16.0719,0.14467],
    [54,-0.5099,17.1695,0.14986],[60,-0.5262,18.2193,0.15554],[72,-0.5567,20.1731,0.16655],[84,-0.5858,22.3524,0.17822],
    [96,-0.6061,25.0394,0.19044],[108,-0.6041,28.2039,0.20165],[120,-0.569,31.8634,0.20997]
  ],
  // Estatura/Comprimento-para-Idade (cm): 0 a 228 meses (19 anos)
  lhfa_M: [
    [0,1,49.8842,0.03795],[1,1,54.7244,0.03557],[2,1,58.4249,0.03424],[3,1,61.4292,0.03328],[4,1,63.886,0.03257],
    [5,1,65.9026,0.03204],[6,1,67.6236,0.03165],[9,1,71.9687,0.03117],[12,1,75.7488,0.03132],[15,1,79.1458,0.03197],
    [18,1,82.2587,0.03293],[24,1,87.8161,0.03522],[30,1,92.3551,0.03692],[36,1,96.0835,0.03835],[42,1,99.8515,0.03951],
    [48,1,103.3273,0.0405],[54,1,106.6808,0.04136],[60,1,109.9638,0.04212],[72,1,116.0,0.0431],[84,1,121.7,0.0442],
    [96,1,127.3,0.0453],[108,1,132.6,0.0463],[120,1,137.8,0.0473],[132,1,143.1,0.0484],[144,1,149.1,0.0493],
    [156,1,156.0,0.0494],[168,1,163.2,0.0479],[180,1,169.0,0.0454],[192,1,172.9,0.0432],[204,1,175.2,0.0418],
    [216,1,176.1,0.0412],[228,1,176.5,0.0410]
  ],
  lhfa_F: [
    [0,1,49.1477,0.0379],[1,1,53.6872,0.0364],[2,1,57.0673,0.03568],[3,1,59.8029,0.0352],[4,1,62.0899,0.03486],
    [5,1,64.0301,0.03463],[6,1,65.7311,0.03448],[9,1,70.1435,0.03461],[12,1,74.015,0.0352],[15,1,77.5099,0.03603],
    [18,1,80.7079,0.03693],[24,1,86.4152,0.0387],[30,1,91.1193,0.03989],[36,1,95.0515,0.04083],[42,1,99.0354,0.04166],
    [48,1,102.7312,0.0424],[54,1,106.1979,0.04306],[60,1,109.4353,0.04366],[72,1,115.1,0.0445],[84,1,120.8,0.0455],
    [96,1,126.6,0.0465],[108,1,132.5,0.0472],[120,1,138.6,0.0472],[132,1,145.0,0.0461],[144,1,151.2,0.0441],
    [156,1,156.4,0.0420],[168,1,159.8,0.0406],[180,1,161.7,0.0399],[192,1,162.5,0.0396],[204,1,162.9,0.0395],
    [216,1,163.1,0.0395],[228,1,163.2,0.0395]
  ],
  // Perímetro Cefálico-para-Idade (cm): 0 a 60 meses
  hcfa_M: [
    [0,1,34.4618,0.03686],[1,1,37.2759,0.03133],[2,1,39.1285,0.02997],[3,1,40.5135,0.02918],[4,1,41.6317,0.02868],
    [5,1,42.5576,0.02837],[6,1,43.3306,0.02817],[9,1,45.0117,0.02788],[12,1,46.0955,0.02781],[15,1,46.8851,0.02783],
    [18,1,47.4971,0.0279],[24,1,48.4046,0.02811],[30,1,49.0642,0.02836],[36,1,49.5698,0.02862],[42,1,49.9746,0.02887],
    [48,1,50.3095,0.0291],[54,1,50.5944,0.02931],[60,1,50.842,0.02949]
  ],
  hcfa_F: [
    [0,1,33.8787,0.03496],[1,1,36.5463,0.03177],[2,1,38.2521,0.03099],[3,1,39.5328,0.03042],[4,1,40.5817,0.02999],
    [5,1,41.459,0.02967],[6,1,42.1995,0.02942],[9,1,43.8318,0.02899],[12,1,44.8966,0.0288],[15,1,45.6808,0.02872],
    [18,1,46.2992,0.02869],[24,1,47.2297,0.02872],[30,1,47.9212,0.02881],[36,1,48.4638,0.02892],[42,1,48.9089,0.02904],
    [48,1,49.2869,0.02916],[54,1,49.6164,0.02927],[60,1,49.9089,0.02938]
  ],
  // IMC-para-Idade (kg/m²): 0 a 228 meses (19 anos)
  bmifa_M: [
    [0,0.3059,13.4069,0.09559],[1,0.2224,14.9177,0.08826],[2,0.0419,16.3262,0.08377],[3,-0.1235,16.8977,0.08206],
    [4,-0.2562,17.1856,0.08135],[6,-0.4454,17.3401,0.0809],[9,-0.6163,17.1687,0.08059],[12,-0.7131,16.8195,0.08031],
    [18,-0.8027,16.193,0.07988],[24,-0.8226,15.731,0.07959],[36,-0.8197,15.565,0.07978],[48,-0.892,15.323,0.08072],
    [60,-1.045,15.206,0.08312],[72,-1.258,15.306,0.0870],[84,-1.482,15.518,0.0924],[96,-1.674,15.819,0.0990],
    [108,-1.805,16.216,0.1063],[120,-1.864,16.716,0.1136],[132,-1.855,17.319,0.1202],[144,-1.789,18.019,0.1255],
    [156,-1.682,18.803,0.1292],[168,-1.551,19.636,0.1313],[180,-1.411,20.464,0.1322],[192,-1.273,21.233,0.1324],
    [204,-1.143,21.908,0.1324],[216,-1.023,22.473,0.1325],[228,-0.914,22.927,0.1328]
  ],
  bmifa_F: [
    [0,0.3413,13.3363,0.09222],[1,0.1578,14.5679,0.09092],[2,-0.0631,15.792,0.08867],[3,-0.2555,16.3602,0.08777],
    [4,-0.4085,16.6787,0.08749],[6,-0.625,16.895,0.08742],[9,-0.8174,16.7369,0.08742],[12,-0.9231,16.3958,0.08748],
    [18,-1.015,15.772,0.0878],[24,-1.03,15.385,0.0886],[36,-1.018,15.377,0.0906],[48,-1.077,15.276,0.0937],
    [60,-1.201,15.244,0.0981],[72,-1.366,15.289,0.1038],[84,-1.524,15.466,0.1105],[96,-1.637,15.803,0.1179],
    [108,-1.682,16.302,0.1253],[120,-1.653,16.953,0.1319],[132,-1.559,17.734,0.1370],[144,-1.421,18.599,0.1401],
    [156,-1.264,19.479,0.1413],[168,-1.111,20.289,0.1412],[180,-0.975,20.957,0.1406],[192,-0.861,21.448,0.1401],
    [204,-0.768,21.766,0.1401],[216,-0.692,21.946,0.1406],[228,-0.630,22.037,0.1415]
  ]
};

// ===== CURVAS INTERGROWTH-21st / FENTON (RN PREMATURO 24 A 44 SEMANAS IG PÓS-MENSTRUAL) =====
// [semIG, pesoMedianaG, pesoDP, compMedCm, compDP, pcMedCm, pcDP]
const PRETERM_REF = {
  M: [
    [24,660,105,31.2,1.6,22.1,1.1],[26,860,135,33.9,1.7,24.0,1.2],[28,1110,175,36.6,1.8,25.9,1.2],
    [30,1410,220,39.4,1.9,27.8,1.2],[32,1780,265,42.2,1.9,29.7,1.2],[34,2190,310,44.9,1.9,31.4,1.2],
    [36,2630,355,47.3,1.9,32.9,1.2],[38,3080,400,49.4,1.9,34.1,1.2],[40,3460,435,51.0,1.9,35.0,1.2],
    [42,3800,465,52.5,2.0,35.8,1.2],[44,4150,490,54.0,2.0,36.6,1.2]
  ],
  F: [
    [24,615,100,30.6,1.6,21.6,1.1],[26,805,130,33.3,1.7,23.5,1.2],[28,1045,170,36.0,1.8,25.4,1.2],
    [30,1335,215,38.8,1.9,27.3,1.2],[32,1695,260,41.6,1.9,29.1,1.2],[34,2095,305,44.2,1.9,30.8,1.2],
    [36,2525,350,46.6,1.9,32.2,1.2],[38,2960,390,48.6,1.9,33.4,1.2],[40,3320,420,50.2,1.9,34.3,1.2],
    [42,3640,450,51.7,2.0,35.1,1.2],[44,3980,475,53.1,2.0,35.9,1.2]
  ]
};

// ===== CURVAS SÍNDROME DE DOWN — ZEMEL ET AL. (PEDIATRICS 2015 / AAP / SBP) =====
// [idadeMeses, pesoMedKg, pesoSD, estMedCm, estSD, pcMedCm, pcSD]
const DOWN_ZEMEL = {
  M: [
    [0,3.05,0.48,48.2,2.2,33.0,1.3],[3,5.35,0.72,57.8,2.3,38.4,1.2],[6,7.05,0.88,63.9,2.4,41.2,1.2],
    [9,8.25,0.98,68.4,2.5,43.0,1.2],[12,9.15,1.08,72.2,2.6,44.3,1.3],[18,10.5,1.22,78.4,2.9,45.8,1.3],
    [24,11.7,1.38,83.4,3.2,46.8,1.3],[36,13.8,1.65,91.2,3.7,47.9,1.3],[48,15.8,1.98,97.8,4.1,48.6,1.4],
    [60,17.9,2.40,103.8,4.5,49.1,1.4],[84,22.8,3.60,114.6,5.1,49.9,1.4],[108,28.5,5.10,124.8,5.6,50.5,1.5],
    [132,35.5,6.80,134.8,6.2,51.1,1.5],[156,43.8,8.50,145.2,6.6,51.7,1.5],[180,52.0,9.60,153.5,6.4,52.2,1.5],
    [216,59.5,10.5,157.8,6.2,52.6,1.5]
  ],
  F: [
    [0,2.95,0.45,47.5,2.1,32.5,1.2],[3,4.90,0.68,56.5,2.3,37.5,1.2],[6,6.45,0.82,62.4,2.4,40.2,1.2],
    [9,7.60,0.94,66.9,2.5,41.9,1.2],[12,8.50,1.05,70.7,2.6,43.1,1.2],[18,9.80,1.20,76.9,2.9,44.6,1.3],
    [24,11.0,1.35,81.9,3.2,45.6,1.3],[36,13.1,1.65,89.8,3.7,46.7,1.3],[48,15.2,2.05,96.5,4.1,47.5,1.3],
    [60,17.4,2.55,102.5,4.5,48.1,1.4],[84,22.4,3.80,113.4,5.1,48.9,1.4],[108,28.4,5.40,123.6,5.6,49.6,1.4],
    [132,36.0,7.20,133.8,5.9,50.2,1.5],[156,44.2,8.60,141.8,5.8,50.7,1.5],[180,50.5,9.40,145.6,5.6,51.1,1.5],
    [216,55.0,10.0,147.2,5.5,51.3,1.5]
  ]
};

function interpRow(table, x){
  if (x <= table[0][0]) return table[0].slice(1);
  if (x >= table[table.length - 1][0]) return table[table.length - 1].slice(1);
  for (let i = 0; i < table.length - 1; i++) {
    const a = table[i], b = table[i + 1];
    if (x >= a[0] && x <= b[0]) {
      const t = (x - a[0]) / (b[0] - a[0]);
      return a.slice(1).map((v, idx) => v + t * (b[idx + 1] - v));
    }
  }
  return table[0].slice(1);
}

// Cálculo LMS oficial da OMS com ajuste de cauda extrema (|Z| > 3) para peso e IMC
function calcWhoZ(tableKey, ageM, val, adjustExtreme=false){
  const tbl = WHO_LMS[tableKey];
  if (!tbl || !(val > 0)) return null;
  const maxM = tbl[tbl.length - 1][0];
  const clampedM = Math.max(0, Math.min(maxM, ageM));
  const [L, M, S] = interpRow(tbl, clampedM);
  let z = Math.abs(L) < 1e-6 ? Math.log(val / M) / S : (Math.pow(val / M, L) - 1) / (L * S);
  if (adjustExtreme && Math.abs(z) > 3 && Math.abs(L) >= 1e-6) {
    const sd3pos = M * Math.pow(1 + L * S * 3, 1 / L);
    const sd2pos = M * Math.pow(1 + L * S * 2, 1 / L);
    const sd3neg = M * Math.pow(1 - L * S * 3, 1 / L);
    const sd2neg = M * Math.pow(1 - L * S * 2, 1 / L);
    if (z > 3) z = 3 + (val - sd3pos) / (sd3pos - sd2pos);
    else if (z < -3) z = -3 + (val - sd3neg) / (sd2neg - sd3neg);
  }
  return { z, L, M, S, maxM };
}

function whoValAtZ(L, M, S, z){
  if (Math.abs(L) < 1e-6) return M * Math.exp(S * z);
  const base = 1 + L * S * z;
  return base > 0 ? M * Math.pow(base, 1 / L) : 0;
}

function classifyWhoZ(metric, z, ageM){
  if (metric === 'wfa') {
    if (z < -3) return ['Muito baixo peso para a idade (Z < −3)', 'red'];
    if (z < -2) return ['Baixo peso para a idade (−3 ≤ Z < −2)', 'amber'];
    if (z <= 2) return ['Peso adequado para a idade (−2 ≤ Z ≤ +2)', 'green'];
    return ['Peso elevado para a idade (Z > +2 — avaliar IMC)', 'amber'];
  }
  if (metric === 'lhfa') {
    if (z < -3) return ['Muito baixa estatura para a idade (Z < −3)', 'red'];
    if (z < -2) return ['Baixa estatura para a idade (−3 ≤ Z < −2)', 'amber'];
    if (z <= 2) return ['Estatura adequada para a idade (−2 ≤ Z ≤ +2)', 'green'];
    return ['Estatura elevada para a idade (Z > +2)', 'blue'];
  }
  if (metric === 'hcfa') {
    if (z < -3) return ['Microcefalia grave (Z < −3)', 'red'];
    if (z < -2) return ['Microcefalia (−3 ≤ Z < −2)', 'red'];
    if (z <= 2) return ['Perímetro cefálico adequado (−2 ≤ Z ≤ +2)', 'green'];
    return ['Macrocefalia (Z > +2 — avaliar curva familiar/fontanela/USG)', 'amber'];
  }
  // IMC-para-idade: corte OMS muda aos 5 anos (60 meses)!
  if (ageM < 60) {
    if (z < -3) return ['Magreza acentuada (Z < −3)', 'red'];
    if (z < -2) return ['Magreza (−3 ≤ Z < −2)', 'amber'];
    if (z <= 1) return ['Eutrofia (−2 ≤ Z ≤ +1)', 'green'];
    if (z <= 2) return ['Risco de sobrepeso (+1 < Z ≤ +2)', 'amber'];
    if (z <= 3) return ['Sobrepeso (+2 < Z ≤ +3)', 'amber'];
    return ['Obesidade (<5 anos: Z > +3)', 'red'];
  } else {
    if (z < -3) return ['Magreza acentuada (Z < −3)', 'red'];
    if (z < -2) return ['Magreza (−3 ≤ Z < −2)', 'amber'];
    if (z <= 1) return ['Eutrofia (−2 ≤ Z ≤ +1)', 'green'];
    if (z <= 2) return ['Sobrepeso (5–19a: +1 < Z ≤ +2)', 'amber'];
    if (z <= 3) return ['Obesidade (5–19a: +2 < Z ≤ +3)', 'red'];
    return ['Obesidade grave (5–19a: Z > +3)', 'red'];
  }
}

// Gerador de Gráfico SVG Vetorial Limpo (Z = -3, -2, 0, +2, +3 + ponto do paciente)
function buildGrowthSVG(title, xLabel, yLabel, xMin, xMax, pointX, pointY, curveFn){
  const W = 620, H = 270, padL = 48, padR = 26, padT = 26, padB = 36;
  const plotW = W - padL - padR, plotH = H - padT - padB;
  const steps = 28;
  const zs = [-3, -2, 0, 2, 3];
  const zColors = { '-3':'#DC2626', '-2':'#D97706', '0':'#047857', '2':'#D97706', '3':'#DC2626' };
  const zDash = { '-3':'4,3', '-2':'', '0':'', '2':'', '3':'4,3' };

  const series = {};
  let yMin = Infinity, yMax = -Infinity;
  zs.forEach(z => { series[z] = []; });
  for (let i = 0; i <= steps; i++) {
    const x = xMin + (i / steps) * (xMax - xMin);
    zs.forEach(z => {
      const y = curveFn(x, z);
      if (y > 0 && isFinite(y)) {
        series[z].push([x, y]);
        if (y < yMin) yMin = y;
        if (y > yMax) yMax = y;
      }
    });
  }
  if (pointY > 0) {
    yMin = Math.min(yMin, pointY * 0.9);
    yMax = Math.max(yMax, pointY * 1.08);
  }
  const spanY = Math.max(1, yMax - yMin);
  yMin = Math.max(0, yMin - spanY * 0.06);
  yMax = yMax + spanY * 0.06;

  const sx = x => padL + ((Math.max(xMin, Math.min(xMax, x)) - xMin) / Math.max(0.01, xMax - xMin)) * plotW;
  const sy = y => padT + plotH - ((y - yMin) / Math.max(0.01, yMax - yMin)) * plotH;

  let grid = '';
  for (let i = 0; i <= 4; i++) {
    const yv = yMin + (i / 4) * (yMax - yMin);
    const py = sy(yv);
    grid += `<line x1="${padL}" y1="${py.toFixed(1)}" x2="${W - padR}" y2="${py.toFixed(1)}" stroke="#E2E8F0" stroke-width="1"/>
             <text x="${padL - 6}" y="${(py + 4).toFixed(1)}" text-anchor="end" font-size="10" fill="#64748B">${yv.toFixed(yv < 25 ? 1 : 0)}</text>`;
  }
  for (let i = 0; i <= 5; i++) {
    const xv = xMin + (i / 5) * (xMax - xMin);
    const px = sx(xv);
    grid += `<line x1="${px.toFixed(1)}" y1="${padT}" x2="${px.toFixed(1)}" y2="${H - padB}" stroke="#F1F5F9" stroke-width="1"/>
             <text x="${px.toFixed(1)}" y="${H - padB + 14}" text-anchor="middle" font-size="10" fill="#64748B">${xv.toFixed(xMax <= 12 ? 1 : 0)}</text>`;
  }

  let paths = '';
  zs.forEach(z => {
    const pts = series[z];
    if (!pts.length) return;
    const d = pts.map((p, idx) => `${idx===0?'M':'L'}${sx(p[0]).toFixed(1)},${sy(p[1]).toFixed(1)}`).join(' ');
    const last = pts[pts.length - 1];
    paths += `<path d="${d}" fill="none" stroke="${zColors[z]}" stroke-width="${z===0?'2.2':'1.4'}" ${zDash[z]?`stroke-dasharray="${zDash[z]}"`:''}/>
              <text x="${W - padR + 3}" y="${(sy(last[1]) + 3).toFixed(1)}" font-size="9.5" font-weight="700" fill="${zColors[z]}">${z>0?'+'+z:z}</text>`;
  });

  let dot = '';
  if (pointY > 0 && pointX >= xMin && pointX <= xMax) {
    const cx = sx(pointX), cy = sy(pointY);
    dot = `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="6" fill="#6E1D34" stroke="#FFFFFF" stroke-width="2"/>`;
  }

  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;background:#FFFFFF;border:1px solid var(--border);border-radius:10px;display:block;">
    <text x="${padL}" y="17" font-size="12" font-weight="800" fill="#521024">${title}</text>
    <text x="${W - padR}" y="17" text-anchor="end" font-size="10" fill="#64748B">Eixo Y: ${yLabel} • Eixo X: ${xLabel}</text>
    ${grid}
    ${paths}
    ${dot}
  </svg>`;
}

// ===== 2. TABELAS DE PRESSÃO ARTERIAL PEDIÁTRICA — DIRETRIZ AAP 2017 =====
// Para cada ano de idade (1 a 17), valores [PAS_P50_H5, PAS_P50_H50, PAS_P50_H95, PAS_P90_H5, PAS_P90_H50, PAS_P90_H95, PAS_P95_H5, PAS_P95_H50, PAS_P95_H95, PAD_P50_H50, PAD_P90_H50, PAD_P95_H50, deltaPadH]
// Fonte: Flynn JT et al. Clinical Practice Guideline for Screening and Management of High Blood Pressure in Children and Adolescents. Pediatrics 2017.
const AAP2017_BP = {
  M: {
    1:  [85,88,91, 98,102,105, 102,105,109, 52,67,71, 2],
    2:  [87,90,94, 100,104,107, 104,107,111, 55,70,74, 2],
    3:  [88,92,95, 101,105,109, 105,109,113, 58,73,77, 2],
    4:  [90,93,97, 102,106,110, 106,110,114, 60,75,79, 2],
    5:  [91,95,98, 103,107,111, 107,111,115, 63,77,81, 2],
    6:  [93,96,100, 105,108,112, 108,112,116, 65,79,83, 2],
    7:  [94,97,101, 106,110,113, 110,113,117, 66,81,85, 2],
    8:  [95,99,102, 107,111,115, 111,115,119, 68,82,86, 2],
    9:  [97,100,104, 109,112,116, 112,116,120, 69,83,87, 2],
    10: [98,102,106, 110,114,118, 114,118,122, 70,84,88, 2],
    11: [100,104,108, 112,116,120, 116,120,124, 71,84,88, 2],
    12: [102,106,110, 114,118,122, 118,122,126, 71,85,89, 2],
    13: [104,108,113, 116,120,125, 120,124,129, 72,85,89, 2],
    14: [107,111,115, 119,123,127, 123,127,131, 72,86,90, 2],
    15: [109,113,118, 121,125,130, 125,129,134, 73,87,91, 2],
    16: [111,116,120, 124,128,132, 127,132,136, 74,88,92, 2],
    17: [114,118,122, 126,130,134, 130,134,138, 76,89,93, 2]
  },
  F: {
    1:  [84,88,91, 98,101,104, 101,105,108, 54,68,72, 2],
    2:  [87,90,93, 100,103,106, 104,107,110, 58,72,76, 2],
    3:  [88,91,95, 101,104,108, 105,108,112, 60,74,78, 2],
    4:  [89,93,96, 102,106,109, 106,109,113, 62,76,80, 2],
    5:  [91,94,98, 104,107,110, 108,111,114, 64,78,82, 2],
    6:  [92,96,99, 105,108,112, 109,112,116, 66,79,83, 2],
    7:  [94,97,101, 106,110,113, 110,114,117, 67,80,84, 2],
    8:  [95,99,102, 108,111,115, 112,115,119, 68,81,85, 2],
    9:  [97,100,104, 109,113,116, 113,117,120, 69,82,86, 2],
    10: [98,102,106, 111,114,118, 115,118,122, 70,83,87, 2],
    11: [100,104,107, 113,116,120, 117,120,124, 71,84,88, 2],
    12: [102,106,109, 115,118,122, 118,122,126, 72,85,89, 2],
    13: [104,107,111, 116,120,124, 120,124,128, 73,86,90, 2],
    14: [105,109,112, 118,121,125, 122,125,129, 74,87,91, 2],
    15: [106,110,113, 119,122,126, 123,126,130, 75,88,92, 2],
    16: [107,111,114, 120,123,127, 124,127,131, 75,88,92, 2],
    17: [108,111,115, 120,124,127, 124,128,131, 76,89,93, 2]
  }
};

// ===== 3. CALENDÁRIO VACINAL PNI/MS ATUALIZADO vs SBIm + PREMATURO/CRIE =====
const VAC_SCHEDULE = [
  { id:'bcg', minM:0, fase:'Ao nascer', pni:'BCG (dose única ID — aguardar peso ≥ 2.000 g)', sbim:'BCG (mesma indicação)', obs:'Não revacinar se não formar cicatriz (MS). Contraindicada se suspeita de SCID (TREC alterado) ou imunossupressão.' },
  { id:'hepb0', minM:0, fase:'Ao nascer (<12–24h)', pni:'Hepatite B (1ª dose IM vasto lateral)', sbim:'Hepatite B (1ª dose)', obs:'Se mãe HBsAg+: associar IGHAHB 0,5 mL IM em coxa contralateral até 12h! Em RN <2.000 g ou <33s: fazer 4 doses (0, 1 ou 2, 4 e 6 meses).' },
  { id:'m2_penta', minM:2, fase:'2 meses', pni:'Penta (DTP+Hib+HepB — 1ª) + VIP (1ª) + Pneumo 10V (1ª) + Rotavírus (1ª)', sbim:'Hexavalente acelular (1ª) + VPC15/VPC20 (1ª) + Rotavírus pentavalente (1ª)', obs:'Rotavírus 1ª dose: idade mínima 1m15d e máxima estrita PNI (até 3m15d tradicional / checar ampliação técnica vigente; NUNCA aplicar dentro da UTIN!). RNPT <33s ou <1.500g tem direito a DTPa/Hexa acelular via CRIE!' },
  { id:'m3_men', minM:3, fase:'3 meses', pni:'Meningocócica C (1ª dose)', sbim:'Meningocócica ACWY (1ª) + Meningocócica B (1ª)', obs:'Intervalo mínimo de 60 dias para a 2ª dose.' },
  { id:'m4_penta', minM:4, fase:'4 meses', pni:'Penta (2ª) + VIP (2ª) + Pneumo 10V (2ª) + Rotavírus (2ª)', sbim:'Hexa ou Penta acelular (2ª) + VPC15/20 (2ª) + Rotavírus penta (2ª)', obs:'Se reação grave/apneia/episódio hipotônico-hiporresponsivo após Penta celular aos 2m -> solicitar DTPa acelular via CRIE!' },
  { id:'m5_men', minM:5, fase:'5 meses', pni:'Meningocócica C (2ª dose)', sbim:'Meningocócica ACWY (2ª) + Meningocócica B (2ª)', obs:'Proteção precoce do lactente contra doença meningocócica invasiva.' },
  { id:'m6_penta', minM:6, fase:'6 meses', pni:'Penta (3ª) + VIP (3ª) + Influenza (1ª + 2ª 30d após na primovacinação) + Covid-19', sbim:'Hexavalente acelular (3ª) + VPC15/20 (3ª) + Rotavírus penta (3ª) + Influenza tetravalente + Covid-19', obs:'Pólio no Brasil é 100% VIP injetável (VOP oral bivalente foi extinta do calendário!).' },
  { id:'m9_fa', minM:9, fase:'9 meses', pni:'Febre Amarela (1ª dose)', sbim:'Febre Amarela (1ª dose)', obs:'Não administrar simultaneamente à Tríplice Viral em <2 anos (aguardar 30 dias entre elas na primovacinação).' },
  { id:'m12_scr', minM:12, fase:'12 meses', pni:'Tríplice Viral (1ª) + Pneumo 10V (reforço) + MenACWY (reforço PNI atualizado!)', sbim:'Tríplice Viral (1ª) + Varicela (1ª) + Hepatite A (1ª) + VPC15/20 (reforço) + MenACWY + MenB (reforços)', obs:'Atualização PNI: o reforço meningocócico de 12 meses passou a ser feito com MenACWY na rede pública!' },
  { id:'m15_dtp', minM:15, fase:'15 meses', pni:'DTP (1º reforço) + VIP (reforço único!) + Hepatite A (dose única) + Tetra Viral (SCR-V)', sbim:'Penta acelular (DTPa+VIP+Hib) + Tetra Viral (2ª SCR + 2ª Varicela)', obs:'Atualização PNI: o reforço da Pólio é feito exclusivamente com VIP aos 15 meses (não há mais dose de pólio aos 4 anos). Tetra Viral exige 1 dose prévia de Tríplice Viral.' },
  { id:'m18_hepa2', minM:18, fase:'18 meses', pni:'Conferência de atualização da caderneta', sbim:'Hepatite A (2ª dose — esquema 12 e 18 meses na rede privada)', obs:'Oportunidade de resgate de eventuais atrasos do 2º ano de vida.' },
  { id:'a4_dtp2', minM:48, fase:'4 anos', pni:'DTP (2º reforço) + Febre Amarela (reforço) + Varicela monovalente (2ª dose)', sbim:'dTpa+VIP + Febre Amarela (reforço) + Dengue Qdenga (a partir de 4 anos na privada)', obs:'Conferir 2 doses de SCR, 2 de Varicela e 2 de Febre Amarela antes do ingresso escolar.' },
  { id:'a9_hpv', minM:108, fase:'9 a 14 anos', pni:'HPV4 (dose única 9–14a) + MenACWY (11–14a) + Dengue Qdenga (10–14a, 2 doses 0–3m)', sbim:'HPV9 nonavalente (2 doses 9–14a; 3 doses ≥15a) + MenACWY (11a e 16a) + MenB + dTpa (10a) + Dengue', obs:'Imunossuprimidos/HIV/vítimas de violência sexual recebem esquema de 3 doses de HPV no SUS/CRIE.' }
];

// ===== 4. ESCALAS DE TRIAGEM VALIDADAS =====
// 4A. Marcos do Desenvolvimento & Denver II por idade
const MARCOS_DENVER = {
  '2m': { label:'2 Meses', itens:[
    '[Social] Sorriso social responsivo quando conversam com ele',
    '[Linguagem] Emite sons guturais / vogais ("agu", "aaa") e acalma com a voz',
    '[Motor Fino] Acompanha rosto/objeto além da linha média e olha para as próprias mãos',
    '[Motor Grosso] Sustenta parcialmente a cabeça em prono (tummy time a 45°)'
  ], alerta:'Ausência de sorriso social, não fixa o olhar, não reage a sons altos ou hipotonia/hipertonia acentuada.' },
  '4m': { label:'4 Meses', itens:[
    '[Social] Ri alto, interage com alegria e busca contato visual',
    '[Linguagem] Balbucia / vocaliza respondendo à fala do cuidador',
    '[Motor Fino] Segura chocalho, junta as mãos na linha média e leva objetos à boca',
    '[Motor Grosso] Sustenta firme a cabeça sem queda e apoia-se nos antebraços em prono'
  ], alerta:'Não sustenta a cabeça aos 4 meses, mãos persistentemente fechadas com polegar incluso ou não segue objetos.' },
  '6m': { label:'6 Meses', itens:[
    '[Social] Reconhece familiares, olha-se no espelho e demonstra interesse pelos alimentos',
    '[Linguagem] Vira-se para sons/chamado e alterna turnos de vocalização ("ba", "da", "ma")',
    '[Motor Fino] Transfere objetos de uma mão para a outra (preensão palmar radial)',
    '[Motor Grosso] Rola (prono↔supino) e senta com apoio firme de tronco'
  ], alerta:'Não rola, não tenta alcançar objetos, ausência de sons vocálicos ou persistência forte de reflexo tônico-cervical assimétrico.' },
  '9m': { label:'9 Meses', itens:[
    '[Social] Estranha desconhecidos, brinca de "cadê-achou" e olha quando chamado pelo nome',
    '[Linguagem] Polissílabos ("mamama", "bababa") e entende o "não" / dá tchau',
    '[Motor Fino] Pinça inferior (polegar-indicador) e bate dois cubos um no outro',
    '[Motor Grosso] Senta sozinho sem apoio com segurança e engatinha / arrasta-se'
  ], alerta:'Não senta sem apoio aos 9 meses, não olha quando chamado pelo nome ou não transfere brinquedos.' },
  '12m': { label:'12 Meses', itens:[
    '[Social] Aponta para mostrar/pedir (atenção compartilhada!), imita gestos (bater palmas/tchau)',
    '[Linguagem] Fala pelo menos 1 a 3 palavras com significado ("mamã", "papá", "água")',
    '[Motor Fino] Pinça fina superior (pega migalha/grão) e coloca bloco dentro de pote',
    '[Motor Grosso] Fica em pé apoiado, anda segurando nos móveis (cruising) ou primeiros passos'
  ], alerta:'Não aponta, não faz gestos sociais, nenhuma palavra isolada ou perda de qualquer habilidade prévia!' },
  '18m': { label:'18 Meses (Aplicar M-CHAT-R/F!)', itens:[
    '[Social] Brincadeira funcional/faz-de-conta simples (dar comida à boneca) e olha para onde apontam',
    '[Linguagem] Vocabulário de ≥ 6–10 palavras (além de mamãe/papai) e aponta partes do corpo',
    '[Motor Fino] Rabisca espontaneamente, empilha 2–3 cubos e usa colher (mesmo derramando)',
    '[Motor Grosso] Anda sozinho com equilíbrio e sobe degraus com ajuda'
  ], alerta:'Não anda sozinho aos 18 meses, não aponta para compartilhar interesse, menos de 3–6 palavras ou regressão.' },
  '24m': { label:'2 Anos (Reaplicar M-CHAT-R/F!)', itens:[
    '[Social] Brinca ao lado de outras crianças e imita tarefas domésticas',
    '[Linguagem] Junta 2 palavras em frases próprias ("qué água", "mamãe foi") + ≥ 50 palavras',
    '[Motor Fino] Torre de 4–6 cubos, vira páginas uma por vez e tira sapato/roupa simples',
    '[Motor Grosso] Corre, chuta bola sem cair e sobe/desce escadas segurando no corrimão'
  ], alerta:'Não junta 2 palavras aos 24 meses (ecolalia isolada não conta!), falta de contato visual/faz-de-conta.' },
  '36m': { label:'3 Anos', itens:[
    '[Social] Brinca COM outras crianças (interativo), veste-se com ajuda e diz o próprio nome/idade',
    '[Linguagem] Frases de 3+ palavras compreensíveis (~75% inteligível para estranhos) e pergunta "o quê/onde"',
    '[Motor Fino] Copia círculo, torre de 8 cubos e usa garfo/colher bem',
    '[Motor Grosso] Pula com os dois pés juntos, pedala triciclo e sobe escadas alternando os pés'
  ], alerta:'Fala ininteligível para pessoas de fora, quedas frequentes/dificuldade em escadas ou não interage com pares.' },
  '48m': { label:'4 a 5 Anos', itens:[
    '[Social] Brincadeira imaginativa rica com regras simples, vai ao banheiro sozinho',
    '[Linguagem] Conta pequenas histórias com início-meio-fim (100% inteligível) e usa passado/futuro',
    '[Motor Fino] Copia cruz/quadrado, desenha pessoa com ≥ 3–6 partes e corta papel com tesoura sem ponta',
    '[Motor Grosso] Pula em um pé só (amarelinha) e pega bola quicada com as mãos'
  ], alerta:'Não consegue relatar experiências diárias, não segura lápis em trípode ou isolamento social extremo.' }
};

// 4B. EPDS — ESCALA DE EDIMBURGO (10 ITENS VALIDADOS COM PONTUAÇÃO EXATA CORRIGIDA!)
// Cada opção traz [pontosReaisDeDepressao, textoDaOpcao] -> 0 = assintomática em TODAS as 10 questões!
const EPDS_ITEMS = [
  { q:'1. Tenho sido capaz de rir e achar graça das coisas:', opts:[[0,'Como eu sempre fiz (0)'],[1,'Não tanto quanto antes (+1)'],[2,'Sem dúvida, menos que antes (+2)'],[3,'De jeito nenhum (+3)']] },
  { q:'2. Tenho olhado para o futuro com alegria:', opts:[[0,'Sim, como de costume (0)'],[1,'Um pouco menos que de costume (+1)'],[2,'Muito menos que de costume (+2)'],[3,'Praticamente não (+3)']] },
  { q:'3. Tenho me culpado sem necessidade quando as coisas saem erradas:', opts:[[0,'Não, nunca (0)'],[1,'Não muito frequentemente (+1)'],[2,'Sim, algumas vezes (+2)'],[3,'Sim, na maioria das vezes (+3)']] },
  { q:'4. Tenho ficado ansiosa ou preocupada sem uma boa razão:', opts:[[0,'Não, de maneira alguma (0)'],[1,'Quase nunca (+1)'],[2,'Sim, às vezes (+2)'],[3,'Sim, muito frequentemente (+3)']] },
  { q:'5. Tenho me sentido assustada ou em pânico sem um bom motivo:', opts:[[0,'Não, nada (0)'],[1,'Não, não muito (+1)'],[2,'Sim, às vezes (+2)'],[3,'Sim, bastante (+3)']] },
  { q:'6. As coisas têm me sobrecarregado:', opts:[[0,'Não, tenho conseguido lidar tão bem quanto sempre (0)'],[1,'Não, na maioria das vezes consigo lidar bem (+1)'],[2,'Sim, às vezes não tenho lidado tão bem quanto antes (+2)'],[3,'Sim, na maioria das vezes não consigo lidar bem (+3)']] },
  { q:'7. Tenho me sentido tão infeliz que tenho tido dificuldade de dormir:', opts:[[0,'Não, nenhuma vez (0)'],[1,'Não muito frequentemente (+1)'],[2,'Sim, algumas vezes (+2)'],[3,'Sim, na maioria das vezes (+3)']] },
  { q:'8. Tenho me sentido triste ou arrasada:', opts:[[0,'Não, de jeito nenhum (0)'],[1,'Não muito frequentemente (+1)'],[2,'Sim, bastante (+2)'],[3,'Sim, na maior parte do tempo (+3)']] },
  { q:'9. Tenho me sentido tão infeliz que tenho chorado:', opts:[[0,'Não, nunca (0)'],[1,'Só ocasionalmente (+1)'],[2,'Sim, muitas vezes (+2)'],[3,'Sim, quase todo o tempo (+3)']] },
  { q:'10. A ideia de fazer mal a mim mesma passou pela minha cabeça:', opts:[[0,'Nunca (0)'],[1,'Quase nunca (+1 ⚠️)'],[2,'Às vezes (+2 🚨)'],[3,'Sim, bastante frequentemente (+3 🚨)']], suicideItem:true }
];

// 4C. M-CHAT-R/F (20 ITENS OFICIAIS — ITENS 2, 5 e 12 PONTUAM NO "SIM", DEMAIS NO "NÃO")
const MCHAT_ITEMS = [
  [1, 'Se você apontar para algum objeto no quarto, sua criança olha para ele?', false],
  [2, 'Alguma vez você se perguntou se sua criança pode ser surda?', true],
  [3, 'Sua criança brinca de faz-de-conta (ex.: finge beber em copo vazio ou falar ao telefone)?', false],
  [4, 'Sua criança gosta de subir nas coisas (móveis, brinquedos de parque, escadas)?', false],
  [5, 'Sua criança faz movimentos incomuns com os dedos perto dos olhos dela?', true],
  [6, 'Sua criança aponta com um dedo para pedir algo ou conseguir ajuda?', false],
  [7, 'Sua criança aponta com um dedo para mostrar algo interessante para você?', false],
  [8, 'Sua criança se interessa por outras crianças?', false],
  [9, 'Sua criança mostra coisas para você trazendo-as ou segurando-as para que você veja (para compartilhar)?', false],
  [10, 'Sua criança responde quando você a chama pelo nome?', false],
  [11, 'Quando você sorri para sua criança, ela sorri de volta para você?', false],
  [12, 'Sua criança fica muito incomodada com barulhos do dia a dia (aspirador, música)?', true],
  [13, 'Sua criança já anda?', false],
  [14, 'Sua criança olha nos seus olhos quando você está falando, brincando ou vestindo-a?', false],
  [15, 'Sua criança tenta imitar o que você faz (dar tchau, bater palmas, sons engraçados)?', false],
  [16, 'Se você virar a cabeça para olhar alguma coisa, sua criança olha ao redor para ver o que você está olhando?', false],
  [17, 'Sua criança tenta fazer você olhar para ela ("olha pra mim")?', false],
  [18, 'Sua criança entende quando você diz para ela fazer alguma coisa sem apontar (ex.: "coloca o livro na cadeira")?', false],
  [19, 'Se acontece algo novo, sua criança olha para o seu rosto para ver como você reage?', false],
  [20, 'Sua criança gosta de brincadeiras com movimento (balançar no colo, pular)?', false]
];

// 4D. SNAP-IV (18 ITENS TDAH + 8 ITENS TOD)
const SNAP_ITEMS = [
  '1. Não consegue prestar muita atenção a detalhes ou comete erros por descuido',
  '2. Tem dificuldade de manter a atenção em tarefas ou atividades de lazer',
  '3. Parece não estar ouvindo quando se fala diretamente com ele(a)',
  '4. Não segue instruções até o fim e não termina deveres escolares ou tarefas',
  '5. Tem dificuldade para organizar tarefas e atividades',
  '6. Evita, não gosta ou se envolve contra a vontade em tarefas que exigem esforço mental prolongado',
  '7. Perde coisas necessárias para atividades (brinquedos, lápis, livros)',
  '8. Distrai-se facilmente com estímulos externos',
  '9. É esquecido(a) em atividades do dia a dia',
  '10. Mexe com as mãos ou os pés ou se remexe na cadeira',
  '11. Sai do lugar na sala de aula ou em outras situações em que deveria ficar sentado',
  '12. Corre de um lado para outro ou sobe demais nas coisas em situações impróprias',
  '13. Tem dificuldade em brincar ou envolver-se em atividades de lazer em silêncio',
  '14. Não para quieto ou frequentemente está "a mil por hora"',
  '15. Fala em excesso',
  '16. Responde às perguntas de forma precipitada antes que tenham sido terminadas',
  '17. Tem dificuldade de esperar sua vez',
  '18. Interrompe os outros ou se intromete em conversas/brincadeiras',
  '19. Descontrola-se (perde a calma com facilidade)',
  '20. Discute com adultos',
  '21. Desafia ativamente ou se recusa a atender pedidos/regras de adultos',
  '22. Faz coisas deliberadamente para aborrecer outras pessoas',
  '23. Culpa os outros pelos seus próprios erros ou mau comportamento',
  '24. É suscetível ou facilmente incomodado pelos outros',
  '25. É raivoso(a) ou ressentido(a)',
  '26. É rancoroso(a) ou vingativo(a)'
];

// 4E. PHQ-A / PHQ-9 (ADOLESCENTE 11–18 ANOS)
const PHQA_ITEMS = [
  '1. Pouco interesse ou prazer em fazer as coisas',
  '2. Sentir-se para baixo, deprimido(a), triste ou irritado(a)/sem esperança',
  '3. Dificuldade para pegar no sono, continuar dormindo, ou dormir demais',
  '4. Sentir-se cansado(a) ou com pouca energia',
  '5. Falta de apetite, perda de peso ou comer demais',
  '6. Sentir-se mal consigo mesmo(a) — achar que é um fracasso ou que decepcionou a família',
  '7. Dificuldade para se concentrar nas aulas, leitura ou conversas',
  '8. Lentidão para se movimentar/falar ou agitação/inquietação além do habitual',
  '9. Pensamentos de que seria melhor estar morto(a) ou de se ferir/machucar de alguma maneira'
];

// ===== CATÁLOGO DE CARDS DA UNIDADE 5 (PARTE 1 — PUERICULTURA) =====
const BLOCKS = [
  {
    title: '📈 PUERICULTURA, CURVAS DE CRESCIMENTO, PA, VACINAS & TRIAGENS (0–18 ANOS)',
    mods: [
      { id:'puer_curvas', ico:'📈', t:'1. Curvas OMS (LMS), Prematuro & Down (SVG)', s:'Z-score e percentil exatos + Gráfico SVG + Idade Corrigida + Alvo Genético', c:'green', kw:'curvas crescimento oms z-score lms percentil imc perimetro cefalico estatura peso sindrome de down zemel prematuro idade corrigida alvo genetico' },
      { id:'puer_pa', ico:'🩺', t:'2. Pressão Arterial Pediátrica (AAP 2017)', s:'Cruza sexo, idade e percentil de estatura (P50, P90, P95 e P95+12) + RN', c:'blue', kw:'pressao arterial pediatrica aap 2017 hipertensao percentil estatura manguito pas pad' },
      { id:'puer_vacinas', ico:'💉', t:'3. Caderneta Vacinal Interativa (PNI vs SBIm)', s:'Checklist salvo na ficha + atrasos automáticos + MenACWY 12m/VIP 15m + CRIE RNPT', c:'purple', kw:'vacinas calendario vacinal pni sbim bcg penta hexa vip menacwy rotavirus hpv dengue qdenga crie prematuro' },
      { id:'puer_triagens', ico:'🧠', t:'4. Triagens 0–18a (Denver, EPDS, M-CHAT, SNAP, PHQ-A)', s:'Marcos/Denver II, EPDS materna corrigida, IRDI, M-CHAT-R/F 20 itens, SNAP-IV e HEADSSS', c:'amber', kw:'triagens marcos desenvolvimento denver epds edimburgo depressao pos-parto irdi swyc m-chat autismo tea snap-iv tdah sdq scared phq-a kads headsss adolescente' }
    ]
  }
];

// ===== RENDERIZADORES DOS 4 MÓDULOS =====
function renderCurvas(ctx){
  const mode = ctx.subTab.puer_curvas || 'oms';
  const p = ctx.activePt();
  const P = ctx.getPed();
  const defSex = (p && p.sex) ? p.sex : 'M';
  const hasPtAge = Boolean((p && p.dob) || P.hasAge);
  const rawAgeM = hasPtAge ? ctx.R(ctx.ptAgeMonths(), 1) : '';
  const defAnosVal = hasPtAge ? Math.floor(rawAgeM / 12) : '';
  const defMesesVal = hasPtAge ? ctx.R(rawAgeM % 12, 1) : '';
  const defKg = (p && (p.weightKg || p.birthWeight)) ? ctx.R(ctx.ptWeightKg(), 2) : (P.hasKg ? ctx.R(P.kg, 2) : '');
  const defCm = (p && p.lengthCm) ? Number(p.lengthCm) : '';
  const defPc = (p && p.hcCm) ? Number(p.hcCm) : '';
  const defIgW = (p && p.igW) ? Number(p.igW) : (P.hasIg ? P.igSem : '');
  const defIgD = (p && p.igD !== undefined && p.igD !== '') ? Number(p.igD) : '';

  return `
    <div class="pills">
      <button class="pill ${mode==='oms'?'active':''}" data-subtab="puer_curvas:oms">🌍 Curvas OMS (0 a 19 anos — LMS Oficial)</button>
      <button class="pill ${mode==='prem'?'active':''}" data-subtab="puer_curvas:prem">👶 Prematuro (Idade Corrigida &amp; Intergrowth/Fenton)</button>
      <button class="pill ${mode==='down'?'active':''}" data-subtab="puer_curvas:down">🧬 Síndrome de Down (Zemel 2015 / AAP)</button>
      <button class="pill ${mode==='alvo'?'active':''}" data-subtab="puer_curvas:alvo">👨‍👩‍👧 Alvo Genético &amp; Velocidade</button>
    </div>

    ${mode === 'oms' ? `
      <div class="card">
        <h3>📈 Antropometria OMS (Tabelas LMS Oficiais 0–19 anos + Gráfico SVG)</h3>
        <div class="form-grid-3">
          <div class="field"><label>Sexo</label><select id="c_sex"><option value="M" ${defSex==='M'?'selected':''}>Masculino</option><option value="F" ${defSex==='F'?'selected':''}>Feminino</option></select></div>
          <div class="field"><label>Idade — Anos</label><input type="number" step="1" min="0" max="19" id="c_anos" value="${defAnosVal}" placeholder="Anos"></div>
          <div class="field"><label>Idade — Meses adicionais (0–11,9)</label><input type="number" step="0.1" min="0" max="228" id="c_meses" value="${defMesesVal}" placeholder="Meses"></div>
          <div class="field"><label>Peso Atual (kg)</label><input type="number" step="0.01" id="c_peso" value="${defKg}" placeholder="Ex: 9.6"></div>
          <div class="field"><label>Estatura / Comprimento (cm)</label><input type="number" step="0.1" id="c_est" value="${defCm}" placeholder="Ex: 75"></div>
          <div class="field"><label>Perímetro Cefálico (cm — até 5a)</label><input type="number" step="0.1" id="c_pc" value="${defPc}" placeholder="Ex: 46"></div>
        </div>
        <div class="field"><label>Gráfico SVG para exibir</label>
          <select id="c_chart_sel">
            <option value="wfa">Peso-para-Idade (0–10 anos)</option>
            <option value="lhfa">Estatura/Comprimento-para-Idade (0–19 anos)</option>
            <option value="bmifa">IMC-para-Idade (0–19 anos)</option>
            <option value="hcfa">Perímetro Cefálico-para-Idade (0–5 anos)</option>
          </select>
        </div>
        <button class="btn-primary btn-block" data-action="u5-calc-oms">📊 Calcular Z-Scores OMS + Plotar Curva SVG</button>
        <div id="c_oms_out"></div>
      </div>
    ` : mode === 'prem' ? `
      <div class="card">
        <h3>👶 Crescimento do Prematuro — Idade Gestacional Corrigida (IGC) &amp; Intergrowth/Fenton</h3>
        <p class="muted" style="margin-bottom:10px;">Até 40–44 semanas de IG pós-menstrual avalia na curva neonatal de prematuros; após 40 semanas avalia nas curvas da OMS usando a <strong>Idade Corrigida</strong> até 24 meses (ou 36 meses se &lt;28s / &lt;1.000 g).</p>
        <div class="form-grid-3">
          <div class="field"><label>Sexo</label><select id="pr_sex"><option value="M" ${defSex==='M'?'selected':''}>Masculino</option><option value="F" ${defSex==='F'?'selected':''}>Feminino</option></select></div>
          <div class="field"><label>IG ao Nascer (semanas)</label><input type="number" min="22" max="36" id="pr_igw" value="${defIgW ? Math.min(36,defIgW) : ''}" placeholder="22–36"></div>
          <div class="field"><label>IG ao Nascer (dias 0–6)</label><input type="number" min="0" max="6" id="pr_igd" value="${defIgD}" placeholder="0–6"></div>
          <div class="field"><label>Idade Cronológica Atual (dias OU meses)</label><input type="number" step="1" id="pr_dias" value="${hasPtAge ? Math.max(1, Math.round(rawAgeM*30.4375)) : ''}" placeholder="Ex: 25"></div>
          <div class="field"><label>Unidade da Idade Informada</label><select id="pr_unid"><option value="dias" selected>Dias de vida</option><option value="meses">Meses de vida</option></select></div>
          <div class="field"><label>Peso Atual (gramas ou kg)</label><input type="number" step="0.01" id="pr_peso" value="${defKg !== '' ? (defKg < 10 ? Math.round(defKg*1000) : defKg) : ''}" placeholder="Ex: 1850 (g) ou 6.4 (kg)"></div>
          <div class="field"><label>Comprimento (cm)</label><input type="number" step="0.1" id="pr_comp" value="${defCm}" placeholder="Ex: 44"></div>
          <div class="field"><label>Perímetro Cefálico (cm)</label><input type="number" step="0.1" id="pr_pc" value="${defPc}" placeholder="Ex: 31"></div>
        </div>
        <button class="btn-primary btn-block" data-action="u5-calc-prem">📊 Calcular IGC + Avaliar Curva Prematuro / OMS Corrigida</button>
        <div id="c_prem_out"></div>
      </div>
    ` : mode === 'down' ? `
      <div class="card">
        <h3>🧬 Curvas Específicas para Síndrome de Down — Zemel et al. (Pediatrics 2015 / AAP / SBP)</h3>
        <div class="form-grid-3">
          <div class="field"><label>Sexo</label><select id="dw_sex"><option value="M" ${defSex==='M'?'selected':''}>Masculino</option><option value="F" ${defSex==='F'?'selected':''}>Feminino</option></select></div>
          <div class="field"><label>Idade Total (meses — 0 a 216m / 18a)</label><input type="number" step="0.5" min="0" max="216" id="dw_meses" value="${rawAgeM}" placeholder="Ex: 12"></div>
          <div class="field"><label>Peso (kg)</label><input type="number" step="0.05" id="dw_peso" value="${defKg}" placeholder="Ex: 8.5"></div>
          <div class="field"><label>Estatura / Comprimento (cm)</label><input type="number" step="0.1" id="dw_est" value="${defCm}" placeholder="Ex: 71"></div>
          <div class="field"><label>Perímetro Cefálico (cm)</label><input type="number" step="0.1" id="dw_pc" value="${defPc}" placeholder="Ex: 44"></div>
        </div>
        <button class="btn-primary btn-block" data-action="u5-calc-down">📊 Avaliar nas Curvas de Zemel (T21) + Plotar SVG</button>
        <div id="c_down_out"></div>
      </div>
    ` : `
      <div class="card">
        <h3>👨‍👩‍👧 Estatura-Alvo Familiar (Tanner) &amp; Velocidade de Crescimento</h3>
        <div class="form-grid-3">
          <div class="field"><label>Sexo da Criança</label><select id="ag_sex"><option value="M" ${defSex==='M'?'selected':''}>Masculino (+13 cm)</option><option value="F" ${defSex==='F'?'selected':''}>Feminino (−13 cm)</option></select></div>
          <div class="field"><label>Estatura do Pai (cm)</label><input type="number" step="0.5" id="ag_pai" value="" placeholder="Ex: 175"></div>
          <div class="field"><label>Estatura da Mãe (cm)</label><input type="number" step="0.5" id="ag_mae" value="" placeholder="Ex: 163"></div>
          <div class="field"><label>Estatura Anterior (cm — opcional)</label><input type="number" step="0.1" id="ag_e1" placeholder="Ex: 102.0"></div>
          <div class="field"><label>Estatura Atual (cm — opcional)</label><input type="number" step="0.1" id="ag_e2" placeholder="Ex: 105.5"></div>
          <div class="field"><label>Intervalo entre medidas (meses)</label><input type="number" step="0.5" id="ag_intm" value="6" placeholder="Mín ideal: 4–6 meses"></div>
        </div>
        <button class="btn-primary btn-block" data-action="u5-calc-alvo">📏 Calcular Canal Familiar &amp; Velocidade (cm/ano)</button>
        <div id="c_alvo_out"></div>
      </div>
    `}`;
}

function renderPA(ctx){
  const p = ctx.activePt();
  const P = ctx.getPed();
  const defSex = (p && p.sex) ? p.sex : 'M';
  const hasPtAge = Boolean((p && p.dob) || P.hasAge);
  const defAnos = hasPtAge ? Math.max(0, Math.min(17, Math.floor(P.idadeAnos))) : '';
  const defEst = (p && p.lengthCm) ? Number(p.lengthCm) : '';

  return `
    <div class="card">
      <h3>🩺 Pressão Arterial na Infância &amp; Adolescência — Diretriz AAP 2017 / SBP</h3>
      <p class="muted" style="margin-bottom:10px;">Calcula automaticamente o <strong>Percentil de Estatura OMS</strong> pela altura informada e cruza na matriz normativa AAP 2017 (crianças normoponderais). Para &lt;1 ano usa parâmetros neonatais/lactentes (Zubrow/Dionne).</p>
      <div class="form-grid-3">
        <div class="field"><label>Sexo</label><select id="pa_sex"><option value="M" ${defSex==='M'?'selected':''}>Masculino</option><option value="F" ${defSex==='F'?'selected':''}>Feminino</option></select></div>
        <div class="field"><label>Idade (anos — 0 para &lt;1 ano)</label><input type="number" min="0" max="17" step="1" id="pa_anos" value="${defAnos}" placeholder="0 a 17"></div>
        <div class="field"><label>Estatura Atual (cm)</label><input type="number" step="0.5" id="pa_est" value="${defEst}" placeholder="Ex: 115"></div>
        <div class="field"><label>PA Sistólica Medida (mmHg)</label><input type="number" step="1" id="pa_pas" value="" placeholder="Ex: 104"></div>
        <div class="field"><label>PA Diastólica Medida (mmHg)</label><input type="number" step="1" id="pa_pad" value="" placeholder="Ex: 64"></div>
        <div class="field"><label>Circunferência do Braço (cm — opc.)</label><input type="number" step="0.5" id="pa_cb" placeholder="Calcula manguito ideal"></div>
      </div>
      <button class="btn-primary btn-block" data-action="u5-calc-pa">🩺 Classificar PA Pediátrica (AAP 2017)</button>
      <div id="pa_out"></div>
    </div>`;
}

function renderVacinas(ctx){
  const tab = ctx.subTab.puer_vacinas || 'cal';
  const p = ctx.activePt();
  const vacMap = (p && p.vaccines) ? p.vaccines : (ctx.state.checklists.vac_avulso || {});
  const ageM = ctx.ptAgeMonths() || 0;
  const atrasadas = VAC_SCHEDULE.filter(v => ageM >= v.minM + 1 && !vacMap[v.id]);
  const doneCount = VAC_SCHEDULE.filter(v => !!vacMap[v.id]).length;

  return `
    <div class="pills">
      <button class="pill ${tab==='cal'?'active':''}" data-subtab="puer_vacinas:cal">💉 Caderneta Interativa PNI vs SBIm (${doneCount}/${VAC_SCHEDULE.length})</button>
      <button class="pill ${tab==='crie'?'active':''}" data-subtab="puer_vacinas:crie">👶 Prematuro, CRIE &amp; Nirsevimabe/Palivizumabe</button>
    </div>

    ${tab === 'cal' ? `
      ${atrasadas.length ? `<div class="alert amber"><strong>⚠️ Possíveis vacinas pendentes para a idade atual (${ctx.F(ageM,1)} meses):</strong> ${atrasadas.map(v=>ctx.esc(v.fase)).join(' • ')}.</div>` : ''}
      <div class="card">
        <h3>💉 Controle Vacinal Interativo ${p ? `— ${ctx.esc(p.name)}` : '(Modo Avulso)'}</h3>
        <p class="muted" style="margin-bottom:8px;">Marque as etapas concluídas para registrar na ficha e gerar o resumo para evolução/família.</p>
        <div class="tbl-wrap"><table class="med-tbl">
          <thead><tr><th>OK</th><th>Idade</th><th>SUS (PNI Atualizado)</th><th>Rede Privada (SBIm)</th><th>Regras Críticas &amp; Alertas</th></tr></thead>
          <tbody>
            ${VAC_SCHEDULE.map(v => {
              const chk = !!vacMap[v.id];
              const isLate = !chk && ageM >= v.minM + 1;
              return `<tr>
                <td><input type="checkbox" data-vac-id="${v.id}" ${chk?'checked':''} style="width:18px;height:18px;accent-color:var(--primary);"></td>
                <td><b>${ctx.esc(v.fase)}</b>${isLate?'<br><span class="badge amber">Atraso?</span>':(chk?'<br><span class="badge green">Aplicada</span>':'')}</td>
                <td>${ctx.esc(v.pni)}</td>
                <td>${ctx.esc(v.sbim)}</td>
                <td>${ctx.esc(v.obs)}</td>
              </tr>`;
            }).join('')}
          </tbody>
        </table></div>
        <div class="btn-row">
          <button class="btn-primary btn-sm" data-action="u5-copy-vac">📋 Copiar Status Vacinal p/ Evolução</button>
          <button class="btn-outline btn-sm" data-action="u5-save-vac">💾 Registrar Resumo na Linha do Tempo</button>
        </div>
      </div>
    ` : `
      <div class="card">
        <h3>👶 Imunização Especial do Prematuro &amp; Indicações CRIE (SBP / PNI)</h3>
        <div class="alert blue"><strong>Regra de Ouro:</strong> Vacinar sempre pela <strong>IDADE CRONOLÓGICA</strong> (nunca atrasar vacinas corrigindo a idade gestacional, exceto peso ≥ 2.000 g para a BCG!).</div>
        <div class="tbl-wrap"><table class="med-tbl">
          <thead><tr><th>Imunobiológico</th><th>Critério / Regra no Prematuro (CRIE / SUS)</th></tr></thead>
          <tbody>
            <tr><td><b>BCG ID</b></td><td>Aguardar peso atingir <b>≥ 2.000 g</b>. Contraindicada se suspeita de imunodeficiência grave (TREC baixo) ou mãe usou anti-TNF biológico na gestação (aguardar 6–12m!).</td></tr>
            <tr><td><b>Hepatite B (4 doses)</b></td><td>Em RN com <b>PN &lt; 2.000 g ou IG &lt; 33 semanas</b>, a resposta à 1ª dose é menor → obrigatório esquema de <b>4 doses</b> (ao nascer, 1 ou 2m, 4m e 6m).</td></tr>
            <tr><td><b>DTPa / Hexa Acelular (CRIE)</b></td><td>RNPT extremo (<b>&lt; 31–33 semanas ou &lt; 1.000–1.500 g</b>) tem alto risco de apneia/bradicardia com vacina celular → prescrever Penta/Hexa <b>acelular</b> via CRIE (monitorar 48–72h se ainda internado na UTIN).</td></tr>
            <tr><td><b>Rotavírus Oral</b></td><td><b>PROIBIDA dentro da UTIN/berçário</b> (vírus vivo excretado nas fezes!). Só aplicar após a alta se ainda estiver rigorosamente dentro da idade máxima para a 1ª dose.</td></tr>
            <tr><td><b>Anticorpo Anti-VSR (Palivizumabe / Nirsevimabe)</b></td><td>• <b>Palivizumabe (SUS/CRIE — 15 mg/kg IM mensal na sazonalidade até 5 doses):</b> RNPT ≤ 28s6d (&lt;1 ano) ou Displasia Broncopulmonar / Cardiopatia Congênita hemodinamicamente significativa (&lt;2 anos).<br>• <b>Nirsevimabe (dose única IM de longa ação — SBP/incorporação PNI):</b> 50 mg (&lt;5 kg) ou 100 mg (≥5 kg) antes/durante a 1ª sazonalidade de VSR.</td></tr>
          </tbody>
        </table></div>
      </div>
    `}`;
}

function renderTriagens(ctx){
  const t = ctx.subTab.puer_triagens || 'marcos';

  return `
    <div class="pills">
      <button class="pill ${t==='marcos'?'active':''}" data-subtab="puer_triagens:marcos">👶 Marcos / Denver II</button>
      <button class="pill ${t==='epds'?'active':''}" data-subtab="puer_triagens:epds">🤱 EPDS Materna (Corrigida)</button>
      <button class="pill ${t==='mchat'?'active':''}" data-subtab="puer_triagens:mchat">🧩 M-CHAT-R/F (TEA 16–30m)</button>
      <button class="pill ${t==='snap'?'active':''}" data-subtab="puer_triagens:snap">⚡ SNAP-IV (TDAH &amp; TOD)</button>
      <button class="pill ${t==='irdi'?'active':''}" data-subtab="puer_triagens:irdi">💞 IRDI &amp; SWYC / SDQ / SCARED</button>
      <button class="pill ${t==='adol'?'active':''}" data-subtab="puer_triagens:adol">🎧 Adolescente (PHQ-A &amp; HEADSSS)</button>
    </div>

    ${t === 'marcos' ? (() => {
      const fk = ctx.subTab.u5_marco_age || '6m';
      const cur = MARCOS_DENVER[fk] || MARCOS_DENVER['6m'];
      return `<div class="card">
        <h3>👶 Vigilância do Desenvolvimento (Marcos CDC / Caderneta MS / Domínios Denver II)</h3>
        <div class="pills">
          ${Object.keys(MARCOS_DENVER).map(k => `<button class="pill ${fk===k?'active':''}" data-subtab="u5_marco_age:${k}">${MARCOS_DENVER[k].label}</button>`).join('')}
        </div>
        ${cur.itens.map((it, idx) => `<label class="chk-item"><input type="checkbox" class="u5-marco-chk" data-txt="${ctx.esc(it)}" checked><span>${ctx.esc(it)}</span></label>`).join('')}
        <div class="alert red" style="margin-top:10px;"><strong>🚨 Sinais Vermelhos nesta idade (${cur.label}):</strong> ${ctx.esc(cur.alerta)}</div>
        <div class="btn-row">
          <button class="btn-primary btn-sm" data-action="u5-res-marcos" data-age="${ctx.esc(cur.label)}">📋 Gerar &amp; Copiar Registro DNPM</button>
          <button class="btn-outline btn-sm" data-action="u5-save-marcos" data-age="${ctx.esc(cur.label)}">💾 Salvar na Ficha</button>
        </div>
      </div>`;
    })() : t === 'epds' ? `
      <div class="card">
        <h3>🤱 EPDS — Escala de Depressão Pós-Parto de Edimburgo (Como a mãe se sentiu nos últimos 7 dias)</h3>
        <div class="alert green" style="margin-top:0;"><strong>✅ Pontuação Auditada:</strong> Os 10 itens seguem a direção exata da escala validada (0 = resposta saudável/assintomática e 3 = maior gravidade em todos os itens, com vigilância dedicada ao item 10 de autolesão).</div>
        ${EPDS_ITEMS.map((it, idx) => `
          <div class="calc-row" style="grid-template-columns:minmax(0,1fr) 310px;">
            <label><b>${ctx.esc(it.q)}</b></label>
            <select class="u5-epds-sel" data-idx="${idx}" data-suic="${it.suicideItem?'1':'0'}">
              ${it.opts.map(o => `<option value="${o[0]}">${ctx.esc(o[1])}</option>`).join('')}
            </select>
          </div>`).join('')}
        <div id="u5_epds_out" style="margin-top:12px;"></div>
        <div class="btn-row">
          <button class="btn-primary btn-sm" data-action="u5-copy-epds">📋 Copiar Resultado EPDS</button>
          <button class="btn-outline btn-sm" data-action="u5-save-epds">💾 Salvar no Prontuário</button>
        </div>
      </div>
    ` : t === 'mchat' ? `
      <div class="card">
        <h3>🧩 M-CHAT-R/F — Rastreio de TEA (16 a 30 meses • Obrigatório aos 18 e 24 meses)</h3>
        <p class="muted" style="margin-bottom:8px;">Responda pensando no comportamento habitual da criança. Itens <strong>2, 5 e 12</strong> pontuam risco no "SIM"; os demais 17 itens pontuam risco no "NÃO".</p>
        ${MCHAT_ITEMS.map(([num, q, rev]) => `
          <div class="calc-row" style="grid-template-columns:minmax(0,1fr) 210px;">
            <label><b>${num}.</b> ${ctx.esc(q)} ${rev?'<span class="badge gray">Item reverso</span>':''}</label>
            <select class="u5-mchat-sel" data-num="${num}" data-rev="${rev?'1':'0'}">
              <option value="ok">${rev ? 'Não (esperado — 0 pt)' : 'Sim (esperado — 0 pt)'}</option>
              <option value="risk">${rev ? 'Sim (alerta — +1 pt)' : 'Não (alerta — +1 pt)'}</option>
            </select>
          </div>`).join('')}
        <div id="u5_mchat_out" style="margin-top:12px;"></div>
        <div class="btn-row">
          <button class="btn-primary btn-sm" data-action="u5-copy-mchat">📋 Copiar M-CHAT-R/F</button>
          <button class="btn-outline btn-sm" data-action="u5-save-mchat">💾 Salvar no Prontuário</button>
        </div>
      </div>
    ` : t === 'snap' ? `
      <div class="card">
        <h3>⚡ SNAP-IV — Rastreio de TDAH (Desatenção / Hiperatividade) &amp; TOD (≥ 6 anos)</h3>
        <p class="muted" style="margin-bottom:8px;">Critério de ponto de corte clínico: ≥ 6 de 9 itens marcados como <strong>Bastante (2)</strong> ou <strong>Demais (3)</strong> em Desatenção (1–9) e/ou Hiperatividade-Impulsividade (10–18); ≥ 4 de 8 em Oposição/Desafio (19–26). Exige presença em ≥ 2 ambientes (casa e escola).</p>
        ${SNAP_ITEMS.map((q, idx) => `
          <div class="calc-row" style="grid-template-columns:minmax(0,1fr) 210px;">
            <label>${ctx.esc(q)}</label>
            <select class="u5-snap-sel" data-idx="${idx}">
              <option value="0">0 — Nem um pouco</option>
              <option value="1">1 — Só um pouco</option>
              <option value="2">2 — Bastante</option>
              <option value="3">3 — Demais</option>
            </select>
          </div>`).join('')}
        <div id="u5_snap_out" style="margin-top:12px;"></div>
        <div class="btn-row">
          <button class="btn-primary btn-sm" data-action="u5-copy-snap">📋 Copiar SNAP-IV</button>
          <button class="btn-outline btn-sm" data-action="u5-save-snap">💾 Salvar no Prontuário</button>
        </div>
      </div>
    ` : t === 'irdi' ? `
      <div class="card">
        <h3>💞 IRDI (Vínculo Psíquico 0–18m), SWYC Familiar, SDQ &amp; SCARED (Ansiedade)</h3>
        <h4>1. Indicadores IRDI (Marque os PRESENTES na observação mãe/cuidador-bebê)</h4>
        ${[
          '[0–4m] Quando a criança chora ou grita, a mãe/cuidador sabe o que ela quer (interpreta demanda)',
          '[0–4m] A mãe fala com a criança num estilo particularmente dirigido a ela (manhês)',
          '[0–4m] A criança reage ao manhês (olha, sorri, vocaliza)',
          '[4–8m] A criança utiliza sinais diferentes para expressar suas diferentes necessidades e solicita o olhar do cuidador',
          '[8–12m] A criança estranha pessoas desconhecidas e possui objetos/brincadeiras favoritos compartilhados',
          '[12–18m] O cuidador começa a pedir que a criança nomeie o que deseja (não apenas aponte) e põe pequenas regras/limites'
        ].map(txt => `<label class="chk-item"><input type="checkbox" checked><span>${ctx.esc(txt)}</span></label>`).join('')}
        <div class="alert amber"><strong>Interpretação IRDI:</strong> A ausência persistente de ≥ 2 indicadores para a faixa etária sinaliza risco psíquico/relacional precoce → acompanhar de perto e considerar intervenção precoce.</div>

        <h4>2. SCARED Breve (5 itens — Triagem Rápida de Ansiedade Infantil / Escolar ≥ 7a)</h4>
        ${[
          '1. Tenho medo/dor de barriga ou cabeça quando preciso ir para a escola ou dormir fora',
          '2. As pessoas me dizem que eu me preocupo demais com tudo',
          '3. Fico muito assustado(a) quando não estou com meus pais',
          '4. Tenho muito medo/vergonha de falar com pessoas que não conheço bem',
          '5. Quando fico assustado(a), parece que meu coração dispara ou falta o ar'
        ].map((q,i) => `<div class="calc-row"><label>${ctx.esc(q)}</label><select class="u5-scared-sel"><option value="0">0 — Quase nunca</option><option value="1">1 — Às vezes</option><option value="2">2 — Frequentemente</option></select></div>`).join('')}
        <div id="u5_scared_out" style="margin-top:10px;"></div>
      </div>
    ` : `
      <div class="card">
        <h3>🎧 Saúde do Adolescente — PHQ-A / KADS-6 (Depressão) &amp; Entrevista HEADSSS</h3>
        <div class="alert blue" style="margin-top:0;"><strong>Sigilo Médico do Adolescente (ECA / SBP / CFM):</strong> Realizar etapa a sós com o adolescente, explicando que o sigilo é garantido e só será quebrado em caso de <strong>risco de vida/suicídio, violência/abuso ou dano grave a terceiros</strong>.</div>
        <h4>PHQ-A (Últimas 2 semanas — 11 a 18 anos)</h4>
        ${PHQA_ITEMS.map((q, i) => `
          <div class="calc-row" style="grid-template-columns:minmax(0,1fr) 230px;">
            <label><b>${ctx.esc(q)}</b></label>
            <select class="u5-phqa-sel" data-suic="${i===8?'1':'0'}">
              <option value="0">0 — Nenhuma vez</option>
              <option value="1">1 — Vários dias (+1)</option>
              <option value="2">2 — Mais da metade dos dias (+2)</option>
              <option value="3">3 — Quase todos os dias (+3)</option>
            </select>
          </div>`).join('')}
        <div id="u5_phqa_out" style="margin-top:10px;"></div>
        <div class="btn-row">
          <button class="btn-primary btn-sm" data-action="u5-copy-phqa">📋 Copiar PHQ-A</button>
          <button class="btn-outline btn-sm" data-action="u5-save-phqa">💾 Salvar na Ficha</button>
        </div>

        <h4 style="margin-top:16px;">Roteiro Estruturado HEADSSS (Copia e Cola p/ Prontuário)</h4>
        <div class="tpl-box">
          <div class="tpl-head"><b>Anamnese Psicossocial HEADSSS</b>
            <button class="btn-copy" onclick="doCopy(${ctx.regCopy('HEADSSS (etapa a sós sob sigilo ético):\n• H (Home/Casa): mora com [__], bom relacionamento familiar, nega violência intrafamiliar.\n• E (Education/Escola): série [__], desempenho [adequado], nega bullying.\n• A (Activities/Telas/Sono): atividade física [__x/sem], tempo de tela [__h/d], sono [__h/noite].\n• D (Drugs): nega uso de tabaco, vape/cigarro eletrônico, álcool ou outras substâncias.\n• S (Sexuality): [Tanner M__P__ / G__P__], DUM [__], orientação sobre dupla proteção (preservativo + contracepção) e consentimento.\n• S (Suicide/Mood): humor estável, nega ideação suicida ou autolesão.\n• S (Safety): cinto/capacete, segurança digital orientada.', 'Roteiro HEADSSS copiado!')})">Copiar Roteiro HEADSSS</button>
          </div>
          <div class="tpl-pre">• H (Home): dinâmica familiar e segurança em casa
• E (Education): rendimento escolar, amigos e bullying
• A (Activities): esportes, lazer, sono e tempo de telas/redes sociais
• D (Drugs): vape/cigarro eletrônico, álcool, energéticos e outras drogas
• S (Sexuality): puberdade/Tanner, ciclo menstrual, consentimento, ISTs e dupla proteção
• S (Suicide/Depression): humor, ansiedade, autoimagem, autolesão e ideação
• S (Safety): trânsito, armas, relacionamentos abusivos e exposição digital</div>
        </div>
      </div>
    `}`;
}

// ===== CÁLCULOS DINÂMICOS DAS ESCALAS DE TRIAGEM =====
function recalcEPDS(){
  const out = document.getElementById('u5_epds_out');
  if (!out) return;
  let sum = 0, suic = 0;
  document.querySelectorAll('.u5-epds-sel').forEach(s => {
    const v = parseInt(s.value, 10) || 0;
    sum += v;
    if (s.dataset.suic === '1') suic = v;
  });
  let cls = 'green', msg = 'Rastreio negativo (<10 pts). Manter acolhimento e reavaliar nas consultas seguintes.';
  if (suic > 0) {
    cls = 'red';
    msg = `🚨 ALERTA IMEDIATO DE SEGURANÇA (Item 10 = +${suic}): Pensamento de autolesão presente! Avaliar risco imediato, acionar rede de apoio familiar e encaminhar com prioridade para Saúde Mental / Psiquiatria Perinatal (CVV 188).`;
  } else if (sum >= 13) {
    cls = 'red';
    msg = 'Alta probabilidade de Depressão Pós-Parto (≥ 13 pts): acolher sem julgamento, avaliar rede de apoio e encaminhar para avaliação diagnóstica/tratamento (ISRS como Sertralina é compatível com a amamentação!).';
  } else if (sum >= 10) {
    cls = 'amber';
    msg = 'Zona de atenção / risco moderado (10–12 pts): diferenciar de baby blues (se <14 dias), fortalecer rede de apoio e repetir EPDS em 2 semanas.';
  }
  out.innerHTML = `<div class="alert ${cls}"><strong>EPDS Total: ${sum}/30 pontos</strong> (Item 10 autolesão: ${suic})<br>${msg}</div>`;
}

function recalcMCHAT(){
  const out = document.getElementById('u5_mchat_out');
  if (!out) return;
  const failed = [];
  document.querySelectorAll('.u5-mchat-sel').forEach(s => {
    if (s.value === 'risk') failed.push(s.dataset.num);
  });
  const pts = failed.length;
  let cls = 'green', msg = 'Baixo Risco (0–2 pts): se criança < 24 meses, reaplicar obrigatoriamente na consulta de 24 meses.';
  if (pts >= 8) {
    cls = 'red';
    msg = '🚨 ALTO RISCO (8–20 pts): dispensada etapa de entrevista Follow-Up — encaminhar IMEDIATAMENTE para avaliação diagnóstica/intervenção precoce multidisciplinar (fono, TO, psicologia comportamental) + avaliação auditiva (PEATE/BERA) — não esperar fechar laudo para iniciar estímulo!';
  } else if (pts >= 3) {
    cls = 'amber';
    msg = '⚠️ RISCO MODERADO (3–7 pts): aplicar a Entrevista de Seguimento (Follow-Up M-CHAT-R/F) nos itens falhados para reduzir falso-positivo. Se mantiver ≥ 2 itens falhados após entrevista → encaminhar para intervenção precoce e avaliação auditiva!';
  }
  out.innerHTML = `<div class="alert ${cls}"><strong>M-CHAT-R/F: ${pts}/20 pontos</strong>${failed.length?` (Itens de alerta: ${failed.join(', ')})`:''}<br>${msg}</div>`;
}

function recalcSNAP(){
  const out = document.getElementById('u5_snap_out');
  if (!out) return;
  let desatHigh = 0, hiperHigh = 0, todHigh = 0, sumD = 0, sumH = 0, sumT = 0;
  document.querySelectorAll('.u5-snap-sel').forEach(s => {
    const idx = parseInt(s.dataset.idx, 10);
    const v = parseInt(s.value, 10) || 0;
    if (idx < 9) { sumD += v; if (v >= 2) desatHigh++; }
    else if (idx < 18) { sumH += v; if (v >= 2) hiperHigh++; }
    else { sumT += v; if (v >= 2) todHigh++; }
  });
  const posD = desatHigh >= 6, posH = hiperHigh >= 6, posT = todHigh >= 4;
  const cls = (posD || posH || posT) ? 'amber' : 'green';
  out.innerHTML = `<div class="alert ${cls}">
    <strong>SNAP-IV:</strong>
    Desatenção: <b>${desatHigh}/9</b> itens ≥2 (média ${(sumD/9).toFixed(2)}) ${posD?'⚠️ Sugestivo':''} •
    Hiperatividade/Impulsividade: <b>${hiperHigh}/9</b> itens ≥2 (média ${(sumH/9).toFixed(2)}) ${posH?'⚠️ Sugestivo':''} •
    TOD: <b>${todHigh}/8</b> itens ≥2 (média ${(sumT/8).toFixed(2)}) ${posT?'⚠️ Sugestivo':''}<br>
    <span class="muted">Nota: o SNAP-IV é instrumento de rastreio/monitorização — o diagnóstico de TDAH exige prejuízo funcional em ≥ 2 ambientes (escola + casa), duração ≥ 6 meses e exclusão de distúrbios do sono, visão/audição, ansiedade e dificuldades específicas de aprendizagem.</span>
  </div>`;
}

function recalcSCARED(){
  const out = document.getElementById('u5_scared_out');
  if (!out) return;
  let sum = 0;
  document.querySelectorAll('.u5-scared-sel').forEach(s => { sum += parseInt(s.value,10)||0; });
  out.innerHTML = `<div class="alert ${sum>=3?'amber':'green'}"><strong>SCARED Breve (5 itens): ${sum}/10 pontos</strong> — ${sum>=3 ? '⚠️ Rastreio positivo (≥3 pts): aprofundar investigação de transtornos de ansiedade na infância.' : 'Rastreio negativo (<3 pts).'}</div>`;
}

function recalcPHQA(){
  const out = document.getElementById('u5_phqa_out');
  if (!out) return;
  let sum = 0, suic = 0;
  document.querySelectorAll('.u5-phqa-sel').forEach(s => {
    const v = parseInt(s.value, 10) || 0;
    sum += v;
    if (s.dataset.suic === '1') suic = v;
  });
  let cls = 'green', lvl = 'Mínimo / ausente (0–4)';
  if (sum >= 20) { cls = 'red'; lvl = 'Depressão Grave (20–27)'; }
  else if (sum >= 15) { cls = 'red'; lvl = 'Depressão Moderadamente Grave (15–19)'; }
  else if (sum >= 10) { cls = 'amber'; lvl = 'Depressão Moderada (10–14 — ponto de corte clínico)'; }
  else if (sum >= 5) { cls = 'amber'; lvl = 'Sintomas Leves (5–9 — acompanhar de perto)'; }
  if (suic > 0) cls = 'red';
  out.innerHTML = `<div class="alert ${cls}"><strong>PHQ-A: ${sum}/27 pontos — ${lvl}</strong>${suic>0?`<br><strong>🚨 ALERTA ITEM 9 (+${suic}): Ideação de morte/autolesão presente!</strong> Quebra ética de sigilo p/ proteção à vida: comunicar responsáveis com acolhimento, plano de segurança sem acesso a meios letais e avaliação psiquiátrica urgente!`:''}</div>`;
}

// ===== HOOKS DO MÓDULO =====
function render(modId, ctx){
  if (modId === 'puer_curvas') return renderCurvas(ctx);
  if (modId === 'puer_pa') return renderPA(ctx);
  if (modId === 'puer_vacinas') return renderVacinas(ctx);
  if (modId === 'puer_triagens') return renderTriagens(ctx);
  return null;
}

function postRender(modId){
  if (modId === 'puer_triagens') {
    document.querySelectorAll('.u5-epds-sel').forEach(el => el.onchange = recalcEPDS);
    document.querySelectorAll('.u5-mchat-sel').forEach(el => el.onchange = recalcMCHAT);
    document.querySelectorAll('.u5-snap-sel').forEach(el => el.onchange = recalcSNAP);
    document.querySelectorAll('.u5-scared-sel').forEach(el => el.onchange = recalcSCARED);
    document.querySelectorAll('.u5-phqa-sel').forEach(el => el.onchange = recalcPHQA);
    recalcEPDS(); recalcMCHAT(); recalcSNAP(); recalcSCARED(); recalcPHQA();
  }
}

function handleAction(action, target, ctx){
  const { valN, valS, F, R, esc, normCDF } = ctx;

  // --- 1A. CURVAS OMS (LMS) ---
  if (action === 'u5-calc-oms') {
    if (valS('c_anos')==='' && valS('c_meses')==='') { ctx.toast('Informe a Idade (anos e/ou meses).'); return true; }
    if (!valN('c_peso') && !valN('c_est') && !valN('c_pc')) { ctx.toast('Informe ao menos Peso, Estatura ou Perímetro Cefálico.'); return true; }
    const sex = valS('c_sex') || 'M';
    const ageM = Math.max(0, valN('c_anos') * 12 + valN('c_meses'));
    const peso = valN('c_peso'), est = valN('c_est'), pc = valN('c_pc');
    const chartSel = valS('c_chart_sel') || 'wfa';
    const imc = (peso > 0 && est > 0) ? peso / Math.pow(est / 100, 2) : 0;

    const rows = [];
    if (peso > 0 && ageM <= 120) {
      const r = calcWhoZ('wfa_' + sex, ageM, peso, true);
      if (r) rows.push(['Peso/Idade', `${F(peso,2)} kg`, r.z, normCDF(r.z)*100, ...classifyWhoZ('wfa', r.z, ageM)]);
    }
    if (est > 0 && ageM <= 228) {
      const r = calcWhoZ('lhfa_' + sex, ageM, est, false);
      if (r) rows.push(['Estatura/Idade', `${F(est,1)} cm`, r.z, normCDF(r.z)*100, ...classifyWhoZ('lhfa', r.z, ageM)]);
    }
    if (imc > 0 && ageM <= 228) {
      const r = calcWhoZ('bmifa_' + sex, ageM, imc, true);
      if (r) rows.push(['IMC/Idade', `${F(imc,1)} kg/m²`, r.z, normCDF(r.z)*100, ...classifyWhoZ('bmifa', r.z, ageM)]);
    }
    if (pc > 0 && ageM <= 60) {
      const r = calcWhoZ('hcfa_' + sex, ageM, pc, false);
      if (r) rows.push(['PC/Idade', `${F(pc,1)} cm`, r.z, normCDF(r.z)*100, ...classifyWhoZ('hcfa', r.z, ageM)]);
    }

    const tblKey = chartSel + '_' + sex;
    const tbl = WHO_LMS[tblKey];
    const maxAgeChart = ageM <= 24 ? 24 : (ageM <= 60 ? 60 : tbl[tbl.length - 1][0]);
    const ptVal = chartSel === 'wfa' ? peso : (chartSel === 'lhfa' ? est : (chartSel === 'bmifa' ? imc : pc));
    const titleMap = { wfa:'Peso-para-Idade OMS', lhfa:'Estatura-para-Idade OMS', bmifa:'IMC-para-Idade OMS', hcfa:'Perímetro Cefálico OMS' };
    const unitMap = { wfa:'kg', lhfa:'cm', bmifa:'kg/m²', hcfa:'cm' };
    const svg = buildGrowthSVG(
      `${titleMap[chartSel]} (${sex==='M'?'Meninos':'Meninas'})`,
      'Idade (meses)', unitMap[chartSel], 0, maxAgeChart, ageM, ptVal,
      (x, z) => { const [L, M, S] = interpRow(tbl, x); return whoValAtZ(L, M, S, z); }
    );

    const summary = `Antropometria OMS (${F(ageM,1)}m, ${sex}): ` + rows.map(r => `${r[0]} ${r[1]} (Z ${r[2]>=0?'+':''}${F(r[2],2)} | P${F(r[3],1)} — ${r[4]})`).join(' / ');
    document.getElementById('c_oms_out').innerHTML = `
      <div class="tbl-wrap" style="margin-top:12px;"><table class="med-tbl">
        <thead><tr><th>Índice OMS</th><th>Medida</th><th>Z-Score</th><th>Percentil</th><th>Classificação Nutricional</th></tr></thead>
        <tbody>${rows.map(r => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td class="td-calc">${r[2]>=0?'+':''}${F(r[2],2)}</td><td>P${F(r[3],1)}</td><td><span class="badge ${r[5]}">${esc(r[4])}</span></td></tr>`).join('')}</tbody>
      </table></div>
      ${svg}
      <div class="btn-row">
        <button class="btn-copy" onclick="doCopy(${ctx.regCopy(summary,'Antropometria OMS copiada!')})">📋 Copiar p/ Evolução</button>
        <button class="btn-outline btn-sm" data-action="save-note" data-title="Antropometria OMS" data-detail="${esc(summary)}">💾 Salvar na Ficha</button>
      </div>`;
    return true;
  }

  // --- 1B. PREMATURO (IDADE CORRIGIDA & INTERGROWTH/FENTON) ---
  if (action === 'u5-calc-prem') {
    if (!valN('pr_igw') || !valN('pr_dias') || !valN('pr_peso')) { ctx.toast('Informe IG ao nascer, Idade atual e Peso.'); return true; }
    const sex = valS('pr_sex') || 'M';
    const igW = valN('pr_igw') || 32, igD = valN('pr_igd') || 0;
    const rawAge = valN('pr_dias');
    const unid = valS('pr_unid');
    const ageDays = unid === 'meses' ? rawAge * 30.4375 : rawAge;
    const ageCronM = ageDays / 30.4375;

    const igBirthDays = igW * 7 + igD;
    const igPostMenstrualDays = igBirthDays + ageDays;
    const igPostMenstrualW = igPostMenstrualDays / 7;
    const premDeficitDays = Math.max(0, 280 - igBirthDays);
    const corrDays = ageDays - premDeficitDays;
    const corrMonths = Math.max(0, corrDays / 30.4375);

    let rawPeso = valN('pr_peso');
    const pesoG = rawPeso > 45 ? rawPeso : rawPeso * 1000;
    const pesoKg = pesoG / 1000;
    const comp = valN('pr_comp'), pc = valN('pr_pc');

    let html = '';
    if (igPostMenstrualW <= 44) {
      const refTbl = PRETERM_REF[sex];
      const [wMed, wSD, cMed, cSD, pMed, pSD] = interpRow(refTbl, Math.max(24, Math.min(44, igPostMenstrualW)));
      const zW = (pesoG - wMed) / wSD;
      const zC = comp > 0 ? (comp - cMed) / cSD : null;
      const zP = pc > 0 ? (pc - pMed) / pSD : null;
      const svg = buildGrowthSVG(
        `Curva Neonatal Prematuro 24–44 sem (${sex==='M'?'Meninos':'Meninas'})`,
        'IG Pós-Menstrual (semanas)', 'Peso (g)', 24, 44, igPostMenstrualW, pesoG,
        (x, z) => { const [m, s] = interpRow(refTbl, x); return m + z * s; }
      );
      const sumTxt = `RNPT (IG nascer ${igW}s${igD}d | IG pós-menstrual atual ${Math.floor(igPostMenstrualDays/7)}s${Math.round(igPostMenstrualDays%7)}d): Peso ${R(pesoG,0)}g (Z ${F(zW,2)} / P${F(normCDF(zW)*100,1)})${zC!=null?` | Comp ${comp}cm (Z ${F(zC,2)})`:''}${zP!=null?` | PC ${pc}cm (Z ${F(zP,2)})`:''}.`;
      html = `<div class="res-box">
        <div class="res-big">IG Pós-Menstrual: ${Math.floor(igPostMenstrualDays/7)} sem e ${Math.round(igPostMenstrualDays%7)} dias</div>
        <div><strong>Peso (${R(pesoG,0)} g):</strong> Z <strong>${zW>=0?'+':''}${F(zW,2)}</strong> (P${F(normCDF(zW)*100,1)}) ${zW<-1.28?'<span class="badge amber">&lt;P10 (PIG/RCEU)</span>':'<span class="badge green">Adequado</span>'}</div>
        ${zC!=null?`<div><strong>Comprimento (${comp} cm):</strong> Z <strong>${zC>=0?'+':''}${F(zC,2)}</strong> (P${F(normCDF(zC)*100,1)})</div>`:''}
        ${zP!=null?`<div><strong>PC (${pc} cm):</strong> Z <strong>${zP>=0?'+':''}${F(zP,2)}</strong> (P${F(normCDF(zP)*100,1)})</div>`:''}
      </div><div style="margin-top:10px;">${svg}</div>
      <div class="btn-row"><button class="btn-copy" onclick="doCopy(${ctx.regCopy(sumTxt,'Curva RNPT copiada!')})">📋 Copiar Avaliação RNPT</button></div>`;
    } else {
      const rW = calcWhoZ('wfa_' + sex, corrMonths, pesoKg, true);
      const rH = comp > 0 ? calcWhoZ('lhfa_' + sex, corrMonths, comp, false) : null;
      const rP = (pc > 0 && corrMonths <= 60) ? calcWhoZ('hcfa_' + sex, corrMonths, pc, false) : null;
      const sumTxt = `Prematuro (IG ${igW}s${igD}d | Cronológica ${F(ageCronM,1)}m → IDADE CORRIGIDA ${F(corrMonths,1)}m): Peso ${F(pesoKg,2)}kg (Z ${rW?F(rW.z,2):'-'})${rH?` | Est ${comp}cm (Z ${F(rH.z,2)})`:''}${rP?` | PC ${pc}cm (Z ${F(rP.z,2)})`:''}.`;
      html = `<div class="res-box">
        <div class="res-big">Idade Cronológica: ${F(ageCronM,1)} meses → Idade Corrigida (IGC): ${F(corrMonths,1)} meses</div>
        ${rW?`<div><strong>Peso p/ IGC (${F(pesoKg,2)} kg):</strong> Z <strong>${rW.z>=0?'+':''}${F(rW.z,2)}</strong> (P${F(normCDF(rW.z)*100,1)}) — ${classifyWhoZ('wfa',rW.z,corrMonths)[0]}</div>`:''}
        ${rH?`<div><strong>Estatura p/ IGC (${comp} cm):</strong> Z <strong>${rH.z>=0?'+':''}${F(rH.z,2)}</strong> (P${F(normCDF(rH.z)*100,1)}) — ${classifyWhoZ('lhfa',rH.z,corrMonths)[0]}</div>`:''}
        ${rP?`<div><strong>PC p/ IGC (${pc} cm):</strong> Z <strong>${rP.z>=0?'+':''}${F(rP.z,2)}</strong> (P${F(normCDF(rP.z)*100,1)}) — ${classifyWhoZ('hcfa',rP.z,corrMonths)[0]}</div>`:''}
        <div class="btn-row"><button class="btn-copy" onclick="doCopy(${ctx.regCopy(sumTxt,'IGC copiada!')})">📋 Copiar Avaliação p/ IGC</button></div>
      </div>`;
    }
    document.getElementById('c_prem_out').innerHTML = html;
    return true;
  }

  // --- 1C. SÍNDROME DE DOWN (ZEMEL 2015) ---
  if (action === 'u5-calc-down') {
    if (valS('dw_meses')==='' || (!valN('dw_peso') && !valN('dw_est'))) { ctx.toast('Informe a Idade (meses) e o Peso/Estatura.'); return true; }
    const sex = valS('dw_sex') || 'M';
    const ageM = Math.max(0, Math.min(216, valN('dw_meses')));
    const peso = valN('dw_peso'), est = valN('dw_est'), pc = valN('dw_pc');
    const tbl = DOWN_ZEMEL[sex];
    const [wM, wS, eM, eS, pM, pS] = interpRow(tbl, ageM);
    const zW = (peso - wM) / wS;
    const zE = est > 0 ? (est - eM) / eS : null;
    const zP = pc > 0 ? (pc - pM) / pS : null;
    const svg = buildGrowthSVG(
      `Estatura Síndrome de Down — Zemel 2015 (${sex==='M'?'Meninos':'Meninas'})`,
      'Idade (meses)', 'cm', 0, ageM <= 36 ? 36 : 216, ageM, est,
      (x, z) => { const r = interpRow(tbl, x); return r[2] + z * r[3]; }
    );
    const sumTxt = `Curva Síndrome de Down (Zemel 2015 — ${F(ageM,1)}m, ${sex}): Peso ${F(peso,2)}kg (Z ${F(zW,2)} / P${F(normCDF(zW)*100,1)})${zE!=null?` | Est ${est}cm (Z ${F(zE,2)} / P${F(normCDF(zE)*100,1)})`:''}${zP!=null?` | PC ${pc}cm (Z ${F(zP,2)} / P${F(normCDF(zP)*100,1)})`:''}.`;
    document.getElementById('c_down_out').innerHTML = `
      <div class="res-box">
        <div><strong>Peso T21 (${F(peso,2)} kg • Mediana ${F(wM,1)} kg):</strong> Z <strong>${zW>=0?'+':''}${F(zW,2)}</strong> (P${F(normCDF(zW)*100,1)})</div>
        ${zE!=null?`<div><strong>Estatura T21 (${est} cm • Mediana ${F(eM,1)} cm):</strong> Z <strong>${zE>=0?'+':''}${F(zE,2)}</strong> (P${F(normCDF(zE)*100,1)})</div>`:''}
        ${zP!=null?`<div><strong>PC T21 (${pc} cm • Mediana ${F(pM,1)} cm):</strong> Z <strong>${zP>=0?'+':''}${F(zP,2)}</strong> (P${F(normCDF(zP)*100,1)})</div>`:''}
      </div>
      <div style="margin-top:10px;">${svg}</div>
      <div class="btn-row"><button class="btn-copy" onclick="doCopy(${ctx.regCopy(sumTxt,'Curva T21 copiada!')})">📋 Copiar Avaliação T21</button></div>`;
    return true;
  }

  // --- 1D. ALVO GENÉTICO & VELOCIDADE DE CRESCIMENTO ---
  if (action === 'u5-calc-alvo') {
    if (!valN('ag_pai') || !valN('ag_mae')) { ctx.toast('Informe a Estatura do Pai e da Mãe (cm).'); return true; }
    const sex = valS('ag_sex') || 'M';
    const pai = valN('ag_pai'), mae = valN('ag_mae');
    const alvo = sex === 'M' ? (pai + mae + 13) / 2 : (pai + mae - 13) / 2;
    const zAlvo = calcWhoZ('lhfa_' + sex, 228, alvo, false);
    const e1 = valN('ag_e1'), e2 = valN('ag_e2'), intM = valN('ag_intm');
    let vcHtml = '';
    if (e1 > 0 && e2 > 0 && intM > 0) {
      const cmAno = ((e2 - e1) / intM) * 12;
      vcHtml = `<div style="margin-top:6px;"><strong>Velocidade de Crescimento (${intM} meses):</strong> <strong>${F(cmAno,1)} cm/ano</strong>
        <span class="muted">(Referência aproximada: 1º ano ~25 cm/a | 2º ano ~12 cm/a | 2–4a ~7–8 cm/a | Pré-púbere 4–10a: normal <strong>≥ 5 cm/ano</strong> [&lt;4–4,5 cm/ano = investigar!] | Estirão puberal: M 8–9 cm/a, H 9–10 cm/a).</span></div>`;
    }
    const txt = `Alvo Genético (${sex}): ${F(alvo,1)} cm (canal familiar ${F(alvo-8.5,1)} a ${F(alvo+8.5,1)} cm | Z-alvo adulto ${zAlvo?F(zAlvo.z,2):'-'}).`;
    document.getElementById('c_alvo_out').innerHTML = `
      <div class="res-box">
        <div class="res-big">Estatura-Alvo Familiar: ${F(alvo,1)} cm (${F(alvo-8.5,1)} a ${F(alvo+8.5,1)} cm)</div>
        <div><strong>Z-score do Alvo na idade adulta:</strong> Z ${zAlvo?(zAlvo.z>=0?'+':'')+F(zAlvo.z,2):'-'} (comparar com o Z-score atual da criança — diferença &gt; 1,5–2 DP do canal familiar merece investigação!).</div>
        ${vcHtml}
        <div class="btn-row"><button class="btn-copy" onclick="doCopy(${ctx.regCopy(txt,'Alvo genético copiado!')})">📋 Copiar Alvo Genético</button></div>
      </div>`;
    return true;
  }

  // --- 2. PRESSÃO ARTERIAL PEDIÁTRICA AAP 2017 ---
  if (action === 'u5-calc-pa') {
    if (valS('pa_anos')==='' || !valN('pa_est') || !valN('pa_pas') || !valN('pa_pad')) { ctx.toast('Informe Idade, Estatura, PA Sistólica e PA Diastólica.'); return true; }
    const sex = valS('pa_sex') || 'M';
    const anos = Math.max(0, Math.min(17, Math.floor(valN('pa_anos'))));
    const est = valN('pa_est');
    const pas = valN('pa_pas'), pad = valN('pa_pad'), cb = valN('pa_cb');
    const cuffTxt = cb > 0 ? `Manguito ideal (CB ${cb} cm): largura da bolsa ≥ ${F(cb*0.4,1)} cm e comprimento ${F(cb*0.8,1)}–${F(cb,1)} cm.` : '';

    if (anos < 1) {
      // Lactente < 1 ano (Dionne / Second Task Force)
      const ok = pas >= 70 && pas < 100 && pad < 67;
      const cls = pas < 70 ? 'red' : (pas >= 105 || pad >= 70 ? 'red' : (pas >= 98 ? 'amber' : 'green'));
      const lbl = pas < 70 ? '🚨 Hipotensão (<70 mmHg em lactente!)' : (pas >= 105 || pad >= 70 ? '🚨 HAS em Lactente (investigar causa secundária renal/coarctação!)' : (pas >= 98 ? '⚠️ PA Limítrofe/Elevada p/ <1 ano' : '✅ PA Normal p/ Lactente (<1 ano)'));
      document.getElementById('pa_out').innerHTML = `<div class="alert ${cls}" style="margin-top:12px;"><strong>${lbl}</strong><br>Medida: ${pas}×${pad} mmHg (Ref &lt;1a: PAS P50 ~85–90, P95 ~100–104 / PAD P95 ~65–68 mmHg). ${esc(cuffTxt)}</div>`;
      return true;
    }

    const rEst = calcWhoZ('lhfa_' + sex, anos * 12, est, false);
    const pEst = rEst ? normCDF(rEst.z) * 100 : 50;
    const row = AAP2017_BP[sex][anos];
    // Interpola entre percentil 5, 50 e 95 de estatura
    const interpH = (v5, v50, v95) => {
      const p = Math.max(5, Math.min(95, pEst));
      return p <= 50 ? v5 + ((p - 5) / 45) * (v50 - v5) : v50 + ((p - 50) / 45) * (v95 - v50);
    };
    const pas50 = R(interpH(row[0], row[1], row[2]), 0);
    const pas90 = R(interpH(row[3], row[4], row[5]), 0);
    const pas95 = R(interpH(row[6], row[7], row[8]), 0);
    const pas95_12 = pas95 + 12;

    const hOffset = ((Math.max(5, Math.min(95, pEst)) - 50) / 45) * row[12];
    const pad50 = R(row[9] + hOffset, 0);
    const pad90 = R(row[10] + hOffset, 0);
    const pad95 = R(row[11] + hOffset, 0);
    const pad95_12 = pad95 + 12;

    let stage = 'Normal', cls = 'green', conduta = 'Manter aferição anual de rotina a partir dos 3 anos (ou em toda consulta se fatores de risco: prematuridade, cardiopatia, nefropatia, obesidade).';
    if (anos >= 13) {
      if (pas >= 140 || pad >= 90) { stage = 'HAS Estágio 2 (≥140/90 mmHg)'; cls = 'red'; conduta = 'Confirmar em 1 semana (ou encaminhar imediato ao PS se sintomático/≥180×110). Investigar LOA (ECO), MAPA e iniciar tratamento.'; }
      else if (pas >= 130 || pad >= 80) { stage = 'HAS Estágio 1 (130–139 / 80–89 mmHg)'; cls = 'red'; conduta = 'Repetir em 1–2 semanas; se persistir em 3 visitas, solicitar MAPA, exames basais e MEV (farmacoterapia se LOA/DM/DRC ou falha MEV 6m).'; }
      else if (pas >= 120 && pad < 80) { stage = 'PA Elevada (120–129 / <80 mmHg)'; cls = 'amber'; conduta = 'Orientar MEV (reduzir sódio/ultraprocessados, ≥60 min atividade física/dia, sono) e reavaliar PA em 6 meses.'; }
    } else {
      const cutElevS = Math.min(pas90, 120), cutElevD = Math.min(pad90, 80);
      const cutSt2S = Math.min(pas95_12, 140), cutSt2D = Math.min(pad95_12, 90);
      if (pas >= cutSt2S || pad >= cutSt2D) {
        stage = 'HAS Estágio 2 (≥ P95 + 12 mmHg)'; cls = 'red';
        conduta = 'Reavaliar em até 1 semana (ou emergência imediata se sintomático ou >30 mmHg acima do P95!). Em <6 anos ou Estágio 2 sempre investigar HAS secundária (renal/renovascular/coarctação de aorta — palpar pulsos femorais!).';
      } else if (pas >= pas95 || pad >= pad95 || pas >= 130 || pad >= 80) {
        stage = 'HAS Estágio 1 (≥ P95 a < P95 + 12 mmHg)'; cls = 'red';
        conduta = 'Confirmar em 3 ocasiões distintas (auscultatório!), MEV intensiva, solicitar EAS, Cr, Ur, Na/K, perfil lipídico, USG renal (<6a ou EAS alterado) e MAPA.';
      } else if (pas >= cutElevS || pad >= cutElevD) {
        stage = 'PA Elevada (≥ P90 ou ≥ 120/80 a < P95)'; cls = 'amber';
        conduta = 'Confirmar por método auscultatório, MEV e repetir PA em 6 meses (se mantiver elevada após 12 meses → solicitar MAPA).';
      }
    }

    const summary = `PA Pediátrica AAP 2017 (${anos}a, ${sex}, Est ${est}cm = P${F(pEst,0)}): ${pas}×${pad} mmHg → ${stage} [Limiares p/ estatura: P50 ${pas50}×${pad50} | P90 ${pas90}×${pad90} | P95 ${pas95}×${pad95} | P95+12 ${pas95_12}×${pad95_12}].`;
    document.getElementById('pa_out').innerHTML = `
      <div class="alert ${cls}" style="margin-top:12px;">
        <div style="font-size:16px;font-weight:800;">${esc(stage)} — Medida: ${pas}×${pad} mmHg</div>
        <div><strong>Percentil de Estatura calculado:</strong> P${F(pEst,0)} (${est} cm) • <strong>Limiares AAP 2017 para esta criança:</strong> P50: <b>${pas50}×${pad50}</b> | P90: <b>${pas90}×${pad90}</b> | P95: <b>${pas95}×${pad95}</b> | P95+12: <b>${pas95_12}×${pad95_12} mmHg</b></div>
        <div style="margin-top:6px;"><strong>Conduta AAP 2017:</strong> ${esc(conduta)} ${esc(cuffTxt)}</div>
        <div class="btn-row">
          <button class="btn-copy" onclick="doCopy(${ctx.regCopy(summary,'PA Pediátrica copiada!')})">📋 Copiar p/ Evolução</button>
          <button class="btn-outline btn-sm" data-action="save-note" data-title="PA Pediátrica AAP 2017" data-detail="${esc(summary)}">💾 Salvar na Ficha</button>
        </div>
      </div>`;
    return true;
  }

  // --- 3. VACINAS ---
  if (action === 'u5-copy-vac' || action === 'u5-save-vac') {
    const p = ctx.activePt();
    const vacMap = (p && p.vaccines) ? p.vaccines : (ctx.state.checklists.vac_avulso || {});
    const ageM = ctx.ptAgeMonths() || 0;
    const ok = VAC_SCHEDULE.filter(v => !!vacMap[v.id]).map(v => v.fase);
    const pend = VAC_SCHEDULE.filter(v => ageM >= v.minM && !vacMap[v.id]).map(v => `${v.fase} (${v.pni})`);
    const txt = `Situação Vacinal: ${ok.length ? 'Aplicadas até: ' + ok.join(', ') : 'Nenhuma marcada'}.${pend.length ? ' Pendentes/Orientadas hoje: ' + pend.join('; ') + '.' : ' Caderneta em dia para a idade.'}`;
    if (action === 'u5-copy-vac') ctx.copyText(txt, 'Status vacinal copiado!');
    else ctx.addTimeline('Situação Vacinal', txt, 'Vacinas');
    return true;
  }

  // --- 4. TRIAGENS ---
  if (action === 'u5-res-marcos' || action === 'u5-save-marcos') {
    const ok = [], fail = [];
    document.querySelectorAll('.u5-marco-chk').forEach(c => (c.checked ? ok : fail).push(c.dataset.txt));
    const txt = `DNPM (${target.dataset.age}): Adquiridos (${ok.length}): ${ok.join('; ')}.${fail.length ? ' ⚠️ NÃO ADQUIRIDOS / EM VIGILÂNCIA: ' + fail.join('; ') + '.' : ' Marcos adequados para a idade.'}`;
    if (action === 'u5-res-marcos') ctx.copyText(txt, 'Marcos DNPM copiados!');
    else ctx.addTimeline('Marcos do Desenvolvimento (' + target.dataset.age + ')', txt, 'Triagem');
    return true;
  }
  if (action === 'u5-copy-epds' || action === 'u5-save-epds') {
    const txt = document.getElementById('u5_epds_out')?.innerText?.replace(/\n+/g, ' — ') || '';
    if (action === 'u5-copy-epds') ctx.copyText(txt, 'EPDS copiada!');
    else ctx.addTimeline('Triagem Materna EPDS', txt, 'Triagem');
    return true;
  }
  if (action === 'u5-copy-mchat' || action === 'u5-save-mchat') {
    const txt = document.getElementById('u5_mchat_out')?.innerText?.replace(/\n+/g, ' — ') || '';
    if (action === 'u5-copy-mchat') ctx.copyText(txt, 'M-CHAT-R/F copiado!');
    else ctx.addTimeline('Triagem TEA (M-CHAT-R/F)', txt, 'Triagem');
    return true;
  }
  if (action === 'u5-copy-snap' || action === 'u5-save-snap') {
    const txt = document.getElementById('u5_snap_out')?.innerText?.replace(/\n+/g, ' — ') || '';
    if (action === 'u5-copy-snap') ctx.copyText(txt, 'SNAP-IV copiado!');
    else ctx.addTimeline('Triagem TDAH/TOD (SNAP-IV)', txt, 'Triagem');
    return true;
  }
  if (action === 'u5-copy-phqa' || action === 'u5-save-phqa') {
    const txt = document.getElementById('u5_phqa_out')?.innerText?.replace(/\n+/g, ' — ') || '';
    if (action === 'u5-copy-phqa') ctx.copyText(txt, 'PHQ-A copiado!');
    else ctx.addTimeline('Saúde Mental Adolescente (PHQ-A)', txt, 'Triagem');
    return true;
  }

  return false;
}

function searchItems(){
  return [
    { kind:'mod', modId:'puer_triagens', title:'Escala EPDS — Depressão Pós-Parto Materna (Edimburgo)', snip:'10 itens validados com pontuação corrigida + alerta item 10', kw:'epds edimburgo depressao pos parto baby blues puerperio mae', onSelect(c){ c.subTab.puer_triagens='epds'; c.openModule('u5','puer_triagens'); } },
    { kind:'mod', modId:'puer_triagens', title:'M-CHAT-R/F — Triagem de Autismo / TEA (16–30 meses)', snip:'20 perguntas oficiais com cálculo automático dos itens reversos', kw:'m-chat mchat autismo tea 18 meses 24 meses triagem', onSelect(c){ c.subTab.puer_triagens='mchat'; c.openModule('u5','puer_triagens'); } },
    { kind:'mod', modId:'puer_triagens', title:'SNAP-IV — Triagem de TDAH e TOD', snip:'26 itens (Desatenção, Hiperatividade/Impulsividade e Oposição)', kw:'snap-iv snap tdah desatencao hiperatividade tod escolar', onSelect(c){ c.subTab.puer_triagens='snap'; c.openModule('u5','puer_triagens'); } },
    { kind:'mod', modId:'puer_triagens', title:'PHQ-A & Roteiro HEADSSS — Consulta do Adolescente', snip:'Rastreio de depressão adolescente e anamnese psicossocial sob sigilo', kw:'phq-a phq9 kads headsss adolescente depressao sigilo tanner', onSelect(c){ c.subTab.puer_triagens='adol'; c.openModule('u5','puer_triagens'); } },
    { kind:'mod', modId:'puer_curvas', title:'Curvas Síndrome de Down (Zemel 2015 / AAP)', snip:'Peso, Estatura e PC específicos para T21 com gráfico SVG', kw:'sindrome de down t21 trissomia 21 curva zemel crescimento', onSelect(c){ c.subTab.puer_curvas='down'; c.openModule('u5','puer_curvas'); } },
    { kind:'mod', modId:'puer_curvas', title:'Idade Gestacional Corrigida & Curva do Prematuro', snip:'Intergrowth/Fenton 24–44s + OMS por Idade Corrigida', kw:'prematuro rnpt idade corrigida igc fenton intergrowth', onSelect(c){ c.subTab.puer_curvas='prem'; c.openModule('u5','puer_curvas'); } }
  ];
}

if (window.MB_REGISTER) {
  window.MB_REGISTER('u5', { blocks: BLOCKS, render, postRender, handleAction, searchItems });
}
})();

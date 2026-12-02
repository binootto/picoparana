/**
 * Pico Paraná (1.877m) - Jogo Web Estático
 * Compatível com GitHub Pages (github.io)
 */

const FALLBACK_DATA = {
  montanha: "Pico Paraná",
  altitude_maxima_metros: 1877,
  etapas: [
    {
      id: 1,
      nome: "Base e Subida Inicial (Morro do Getúlio)",
      altitude_inicio: 1050,
      altitude_fim: 1480,
      distancia_meta: 1200,
      inclinacao_graus: 45,
      bioma: "mata_atlantica",
      clima: "umido",
      velocidade_base: 3.4,
      consumo_agua_base: 0.042,
      consumo_energia_base: 0.032,
      descricao: "Saída da região da Fazenda Pico Paraná em direção ao Morro do Getúlio, em mata atlântica úmida com raízes expostas, lama e subida constante.",
      info_real: "Na Serra do Ibitiraquire (entre Campina Grande do Sul e Antonina — PR), a aproximação inicial atravessa floresta ombrófila densa e úmida até o Morro do Getúlio (~1.480m), já exigindo ritmo firme e atenção ao piso escorregadio.",
      dica_trilha: "Segure ANDAR (→ ou D) para avançar e ganhar ritmo. Pule raízes/lama ou agache em galhos baixos.",
      obstaculos: ["raiz", "lama", "galho_baixo"],
      itens: ["agua", "lanche"],
      cor_ceu_topo: "#1b3326",
      cor_ceu_base: "#2d4c39",
      cor_terreno: "#3b2818"
    },
    {
      id: 2,
      nome: "Bifurcações, Mata Densa e Acampamento A1",
      altitude_inicio: 1480,
      altitude_fim: 1560,
      distancia_meta: 1400,
      inclinacao_graus: 42,
      bioma: "riachos_bifurcacao",
      clima: "neblina_leve",
      velocidade_base: 3.6,
      consumo_agua_base: 0.038,
      consumo_energia_base: 0.038,
      descricao: "Trecho de mata densa com árvores altas, bifurcações da trilha e passagens por riachos até o Acampamento A1.",
      info_real: "Após o Getúlio, a trilha passa por bifurcações importantes do complexo (como o desvio para o Pico Itapiroca) e por pontos de água/riachos antes do Acampamento A1, área clássica de descanso e reabastecimento de cantis.",
      dica_trilha: "Colete água pura (H2O) e energia (+E) sem perder o ritmo antes do paredão de grampos.",
      obstaculos: ["pedra_molhada", "lama", "placa_bifurcacao"],
      itens: ["agua_pura", "lanche"],
      cor_ceu_topo: "#24423b",
      cor_ceu_base: "#496b62",
      cor_terreno: "#463525"
    },
    {
      id: 3,
      nome: "Paredão de Grampos de Ferro e Cordas",
      altitude_inicio: 1560,
      altitude_fim: 1730,
      distancia_meta: 1100,
      inclinacao_graus: 58,
      bioma: "paredao_grampos",
      clima: "vento_moderado",
      velocidade_base: 3.0,
      consumo_agua_base: 0.052,
      consumo_energia_base: 0.060,
      descricao: "Trecho íngreme e técnico na rocha com grampos de ferro e cordas fixas até a região do Acampamento A2.",
      info_real: "Um dos trechos mais marcantes da subida ao Pico Paraná conta com grampos metálicos chumbados na rocha e cordas fixas em trechos expostos e inclinados, exigindo atenção redobrada, hidratação e controle de esforço.",
      dica_trilha: "Use Agachar / Grampo (↓ ou S) para firmar a pegada contra o vento e pule rochas soltas.",
      obstaculos: ["rocha_solta", "abismo_vento", "grampo_escorregadio"],
      itens: ["isotonico", "barra_cereal"],
      cor_ceu_topo: "#2c3e50",
      cor_ceu_base: "#5d738a",
      cor_terreno: "#5c6268"
    },
    {
      id: 4,
      nome: "Acampamento A2 e Campos de Altitude",
      altitude_inicio: 1730,
      altitude_fim: 1820,
      distancia_meta: 1500,
      inclinacao_graus: 45,
      bioma: "campos_altitude",
      clima: "neblina_densa_vento",
      velocidade_base: 3.8,
      consumo_agua_base: 0.048,
      consumo_energia_base: 0.048,
      descricao: "Passagem pela área de barracas do Acampamento A2 e abertura para os campos de altitude sob neblina e vento.",
      info_real: "O Acampamento A2 costuma ser base de pernoite para o ataque ao cume ao amanhecer. Acima da floresta, surgem os campos de altitude com vegetação adaptada ao frio, neblina rápida e rajadas de vento na crista.",
      dica_trilha: "Agache durante rajadas de vento e mantenha energia e hidratação altas para o ataque final.",
      obstaculos: ["rajada_vento", "fenda_rocha", "vegetacao_densa"],
      itens: ["agua", "lanche"],
      cor_ceu_topo: "#4b5d67",
      cor_ceu_base: "#8d99ae",
      cor_terreno: "#555e3b"
    },
    {
      id: 5,
      nome: "Ataque Final: Cume do Pico Paraná (1.877m)",
      altitude_inicio: 1820,
      altitude_fim: 1877,
      distancia_meta: 1300,
      inclinacao_graus: 45,
      bioma: "cume_rochoso",
      clima: "cristalino_altitude",
      velocidade_base: 3.5,
      consumo_agua_base: 0.055,
      consumo_energia_base: 0.065,
      descricao: "Trecho final em blocos de granito onde a subida suaviza até o patamar do cume a 1.877m.",
      info_real: "Com 1.877 metros de altitude, o Pico Paraná é o ponto culminante do Sul do Brasil. Na chegada ao topo, a inclinação se achata no patamar rochoso do cume, descortinando o horizonte da Serra do Ibitiraquire e picos vizinhos como Caratuva e Taipabacu.",
      dica_trilha: "Mantenha o ritmo pelos blocos finais até o patamar nivelado do cume de 1.877m!",
      obstaculos: ["bloco_granito", "rajada_vento", "fenda_rocha"],
      itens: ["isotonico", "barra_cereal"],
      cor_ceu_topo: "#0f2027",
      cor_ceu_base: "#2c5364",
      cor_terreno: "#6e7378"
    }
  ]
};

class SoundEffects {
  constructor() {
    this.ctx = null;
  }

  ensureContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playTone(freqStart, freqEnd, duration, type = "sine", volume = 0.12, delay = 0) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playJump() {
    this.playTone(210, 520, 0.16, "triangle", 0.13);
  }

  playCollect() {
    this.playTone(587.33, 880, 0.1, "sine", 0.12, 0);
    this.playTone(880, 1174.66, 0.14, "sine", 0.12, 0.07);
  }

  playCollision() {
    this.playTone(170, 58, 0.24, "sawtooth", 0.15, 0);
    this.playTone(110, 45, 0.2, "square", 0.08, 0.03);
  }

  playStageComplete() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      this.playTone(freq, freq * 1.02, 0.16, "triangle", 0.12, idx * 0.09);
    });
  }

  playSummitVictory() {
    const fanfare = [
      { f: 523.25, d: 0.14, t: 0 },
      { f: 659.25, d: 0.14, t: 0.12 },
      { f: 783.99, d: 0.18, t: 0.24 },
      { f: 1046.5, d: 0.42, t: 0.4 },
      { f: 783.99, d: 0.14, t: 0.72 },
      { f: 1046.5, d: 0.55, t: 0.86 }
    ];
    fanfare.forEach((n) => {
      this.playTone(n.f, n.f * 1.01, n.d, "triangle", 0.14, n.t);
    });
  }
}

class PicoParanaGame {
  constructor() {
    this.canvas = document.getElementById("gameCanvas");
    this.ctx = this.canvas.getContext("2d");
    this.sfx = new SoundEffects();

    this.trilhaData = null;
    this.etapaIndex = 0;
    this.state = "START";

    this.distanciaPercorrida = 0;
    this.energia = 100;
    this.hidratacao = 100;
    this.proteinBars = 3;
    this.waterFlasks = 3;
    this.floatingPopups = [];
    this.itensColetados = 0;
    this.tempoTotalSegundos = 0;
    this.lastFrameTime = 0;

    this.isWalking = false;
    this.paceMultiplier = 0;
    this.boostTimer = 0;

    this.groundY = 355;
    this.player = {
      x: 150,
      y: this.groundY,
      width: 36,
      height: 56,
      vy: 0,
      gravity: 0.72,
      jumpForce: -13.5,
      isGrounded: true,
      isCrouching: false,
      invulnerableTimer: 0,
      animFrame: 0
    };

    this.obstacles = [];
    this.collectibles = [];
    this.rainDrops = [];
    this.windStreaks = [];
    this.fogPatches = [];
    this.bgOffset = 0;
    this.spawnTimer = 0;
    this.itemTimer = 0;
    this.fogAlpha = 0;

    this.initWeatherParticles();
    this.bindEvents();
    this.init();
  }

  setWalking(active) {
    this.isWalking = Boolean(active);
    const btnWalk = document.getElementById("touch-walk");
    if (btnWalk) {
      btnWalk.classList.toggle("active", this.isWalking);
    }
  }

  initWeatherParticles() {
    const w = this.canvas.width;
    const h = this.canvas.height;

    this.rainDrops = Array.from({ length: 75 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      len: 10 + Math.random() * 10,
      speedY: 340 + Math.random() * 160,
      speedX: -75 - Math.random() * 45,
      alpha: 0.22 + Math.random() * 0.25
    }));

    this.windStreaks = Array.from({ length: 18 }, () => ({
      x: Math.random() * w,
      y: 45 + Math.random() * (this.groundY - 70),
      len: 45 + Math.random() * 75,
      speedX: 260 + Math.random() * 210,
      wavePhase: Math.random() * Math.PI * 2,
      alpha: 0.14 + Math.random() * 0.22
    }));

    this.fogPatches = Array.from({ length: 10 }, (_, idx) => ({
      x: (idx * 130) % (w + 180) - 90,
      y: 90 + (idx % 4) * 65,
      radiusX: 95 + (idx % 3) * 45,
      radiusY: 28 + (idx % 2) * 16,
      speedX: 24 + (idx % 3) * 14,
      phase: idx * 0.9
    }));
  }

  async init() {
    try {
      const response = await fetch("data/trilha.json");
      if (!response.ok) throw new Error("Falha ao carregar trilha.json");
      this.trilhaData = await response.json();
    } catch (err) {
      console.warn("Usando dados locais de fallback:", err.message);
      this.trilhaData = FALLBACK_DATA;
    }

    this.updateHUD();
    this.drawPreviewBackground();
  }

  bindEvents() {
    window.addEventListener("keydown", (e) => {
      if (["Space", "ArrowUp", "ArrowDown", "ArrowRight"].includes(e.code)) {
        e.preventDefault();
      }
      if (this.state !== "PLAYING") return;

      if (e.code === "ArrowRight" || e.code === "KeyD") {
        this.setWalking(true);
      }
      if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") {
        this.jump();
      }
      if (e.code === "ArrowDown" || e.code === "KeyS") {
        this.setCrouch(true);
      }
      if (e.code === "Digit1" || e.code === "Numpad1" || e.code === "KeyQ") {
        this.consumirBarraProteina();
      }
      if (e.code === "Digit2" || e.code === "Numpad2" || e.code === "KeyE") {
        this.consumirAguaBolsa();
      }
    });

    window.addEventListener("keyup", (e) => {
      if (e.code === "ArrowRight" || e.code === "KeyD") {
        this.setWalking(false);
      }
      if (e.code === "ArrowDown" || e.code === "KeyS") {
        this.setCrouch(false);
      }
    });

    window.addEventListener("blur", () => {
      this.setWalking(false);
      this.setCrouch(false);
    });

    document.getElementById("btn-start").addEventListener("click", () => {
      this.sfx.ensureContext();
      this.startNewExpedition();
    });

    document.getElementById("btn-next-stage").addEventListener("click", () => {
      this.sfx.ensureContext();
      this.etapaIndex++;
      this.startStage(this.etapaIndex);
    });

    document.getElementById("btn-retry-stage").addEventListener("click", () => {
      this.sfx.ensureContext();
      this.startStage(this.etapaIndex);
    });

    document.getElementById("btn-restart-all").addEventListener("click", () => {
      this.sfx.ensureContext();
      this.startNewExpedition();
    });

    const btnProtein = document.getElementById("btn-use-protein");
    const btnWater = document.getElementById("btn-use-water");
    if (btnProtein) {
      btnProtein.addEventListener("click", () => {
        if (this.state === "PLAYING") {
          this.sfx.ensureContext();
          this.consumirBarraProteina();
        }
      });
    }
    if (btnWater) {
      btnWater.addEventListener("click", () => {
        if (this.state === "PLAYING") {
          this.sfx.ensureContext();
          this.consumirAguaBolsa();
        }
      });
    }

    const btnJump = document.getElementById("touch-jump");
    const btnCrouch = document.getElementById("touch-crouch");
    const btnWalk = document.getElementById("touch-walk");

    btnJump.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      if (this.state === "PLAYING") {
        this.sfx.ensureContext();
        this.jump();
      }
    });

    btnCrouch.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      if (this.state === "PLAYING") {
        this.sfx.ensureContext();
        this.setCrouch(true);
      }
    });
    btnCrouch.addEventListener("pointerup", () => this.setCrouch(false));
    btnCrouch.addEventListener("pointerleave", () => this.setCrouch(false));
    btnCrouch.addEventListener("pointercancel", () => this.setCrouch(false));

    btnWalk.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      if (this.state === "PLAYING") {
        this.sfx.ensureContext();
        this.setWalking(true);
      }
    });
    btnWalk.addEventListener("pointerup", () => this.setWalking(false));
    btnWalk.addEventListener("pointerleave", () => this.setWalking(false));
    btnWalk.addEventListener("pointercancel", () => this.setWalking(false));
  }

  hideAllScreens() {
    document.querySelectorAll(".overlay-screen").forEach((el) => {
      el.classList.add("hidden");
    });
  }

  startNewExpedition() {
    this.etapaIndex = 0;
    this.tempoTotalSegundos = 0;
    this.itensColetados = 0;
    this.energia = 100;
    this.hidratacao = 100;
    this.proteinBars = 3;
    this.waterFlasks = 3;
    this.floatingPopups = [];
    this.startStage(0);
  }

  addFloatingPopup(text, color) {
    this.floatingPopups.push({
      text,
      color,
      x: this.player.x + 18,
      y: this.player.y - this.player.height - 24,
      life: 1.25
    });
  }

  consumirBarraProteina() {
    if (this.state !== "PLAYING") return;
    if (this.proteinBars <= 0) {
      this.addFloatingPopup("Sem barras na bolsa!", "#ff7675");
      return;
    }
    this.proteinBars -= 1;
    this.energia = Math.min(100, this.energia + 35);
    this.boostTimer = Math.max(this.boostTimer, 1.4);
    this.sfx.playCollect();
    this.addFloatingPopup("+35% ENERGIA (Barra)", "#f1c40f");
    this.updateHUD();
  }

  consumirAguaBolsa() {
    if (this.state !== "PLAYING") return;
    if (this.waterFlasks <= 0) {
      this.addFloatingPopup("Bolsa d'água vazia!", "#ff7675");
      return;
    }
    this.waterFlasks -= 1;
    this.hidratacao = Math.min(100, this.hidratacao + 38);
    this.sfx.playCollect();
    this.addFloatingPopup("+38% HIDRATAÇÃO (Água)", "#38bdf8");
    this.updateHUD();
  }

  startStage(index) {
    this.etapaIndex = index;
    const etapa = this.getCurrentStage();

    this.distanciaPercorrida = 0;
    this.energia = Math.max(this.energia, 85);
    this.hidratacao = Math.max(this.hidratacao, 85);
    this.proteinBars = Math.max(this.proteinBars, 1);
    this.waterFlasks = Math.max(this.waterFlasks, 1);
    this.floatingPopups = [];

    this.setWalking(false);
    this.paceMultiplier = 0;
    this.boostTimer = 0;

    this.obstacles = [];
    this.collectibles = [];
    this.spawnTimer = 75;
    this.itemTimer = 115;

    this.player.y = this.groundY;
    this.player.vy = 0;
    this.player.isGrounded = true;
    this.player.isCrouching = false;
    this.player.invulnerableTimer = 0;

    this.hideAllScreens();
    this.updateCheckpointsUI();
    this.updateHUD();

    this.state = "PLAYING";
    this.lastFrameTime = performance.now();
    requestAnimationFrame((t) => this.loop(t));
  }

  getCurrentStage() {
    return this.trilhaData.etapas[this.etapaIndex];
  }

  getCurrentSlopeRadians(etapa) {
    const baseDeg = etapa.inclinacao_graus ?? 45;
    const progress = Math.min(1, this.distanciaPercorrida / etapa.distancia_meta);

    if (etapa.id === 5) {
      if (progress < 0.75) {
        return (baseDeg * Math.PI) / 180;
      }
      const flattenRatio = Math.min(1, (progress - 0.75) / 0.2);
      const summitDeg = baseDeg * (1 - flattenRatio);
      return (summitDeg * Math.PI) / 180;
    }

    return (baseDeg * Math.PI) / 180;
  }

  jump() {
    if (this.player.isGrounded && !this.player.isCrouching) {
      this.player.vy = this.player.jumpForce;
      this.player.isGrounded = false;
      this.energia = Math.max(0, this.energia - 0.7);
      this.sfx.playJump();
    }
  }

  setCrouch(active) {
    if (active && this.player.isGrounded) {
      this.player.isCrouching = true;
      this.player.height = 32;
    } else {
      this.player.isCrouching = false;
      this.player.height = 56;
    }
  }

  loop(timestamp) {
    if (this.state !== "PLAYING") return;

    const dt = Math.min((timestamp - this.lastFrameTime) / 1000, 0.1);
    this.lastFrameTime = timestamp;

    this.update(dt);
    this.render();

    if (this.state === "PLAYING") {
      requestAnimationFrame((t) => this.loop(t));
    }
  }

  update(dt) {
    const etapa = this.getCurrentStage();
    this.tempoTotalSegundos += dt;

    if (this.isWalking) {
      const stageProgress = Math.min(1, this.distanciaPercorrida / etapa.distancia_meta);
      const targetPace = 0.45 + stageProgress * 1.0;
      const startFloor = Math.max(0.45, this.paceMultiplier);
      this.paceMultiplier = startFloor + (targetPace - startFloor) * Math.min(1, dt * 2.2);
    } else {
      this.paceMultiplier = Math.max(0, this.paceMultiplier - dt * 5.0);
    }

    if (this.boostTimer > 0) {
      this.boostTimer = Math.max(0, this.boostTimer - dt);
    }

    const boostBonus = this.boostTimer > 0 && this.paceMultiplier > 0.05 ? 0.22 : 0;
    const crouchFactor = this.player.isCrouching ? 0.82 : 1.0;
    const currentSpeed =
      etapa.velocidade_base * (this.paceMultiplier + boostBonus) * crouchFactor;

    if (currentSpeed > 0.01) {
      this.distanciaPercorrida += currentSpeed * 26 * dt;
      this.bgOffset += currentSpeed;
      this.player.animFrame += dt * (4.5 + currentSpeed * 1.9);

      const exertionFactor = this.paceMultiplier + boostBonus;
      this.hidratacao -= etapa.consumo_agua_base * exertionFactor * 14 * dt;
      this.energia -= etapa.consumo_energia_base * exertionFactor * 12 * dt;
    }

    this.updateWeatherParticles(etapa, dt);

    for (let i = this.floatingPopups.length - 1; i >= 0; i--) {
      const pop = this.floatingPopups[i];
      pop.y -= 28 * dt;
      pop.life -= dt;
      if (pop.life <= 0) {
        this.floatingPopups.splice(i, 1);
      }
    }

    if (this.player.invulnerableTimer > 0) {
      this.player.invulnerableTimer -= dt;
    }

    if (!this.player.isGrounded) {
      this.player.y += this.player.vy;
      this.player.vy += this.player.gravity;
      if (this.player.y >= this.groundY) {
        this.player.y = this.groundY;
        this.player.vy = 0;
        this.player.isGrounded = true;
      }
    }

    if (currentSpeed > 0.01) {
      this.spawnTimer -= currentSpeed * 0.35;
      if (this.spawnTimer <= 0) {
        this.spawnObstacle(etapa);
        this.spawnTimer = 105 + Math.random() * 85;
      }

      this.itemTimer -= currentSpeed * 0.35;
      if (this.itemTimer <= 0) {
        this.spawnCollectible(etapa);
        this.itemTimer = 150 + Math.random() * 110;
      }
    }

    const playerBox = {
      x: this.player.x + 6,
      y: this.player.y - this.player.height + 4,
      w: this.player.width - 12,
      h: this.player.height - 6
    };

    for (let i = this.obstacles.length - 1; i >= 0; i--) {
      const obs = this.obstacles[i];
      obs.x -= currentSpeed * 1.45;

      if (this.player.invulnerableTimer <= 0 && this.checkCollision(playerBox, obs)) {
        this.energia = Math.max(0, this.energia - 18);
        this.hidratacao = Math.max(0, this.hidratacao - 8);
        this.paceMultiplier = Math.max(0, this.paceMultiplier - 0.25);
        this.player.invulnerableTimer = 1.1;
        this.sfx.playCollision();
      }

      if (obs.x + obs.w < -80) {
        this.obstacles.splice(i, 1);
      }
    }

    for (let i = this.collectibles.length - 1; i >= 0; i--) {
      const item = this.collectibles[i];
      item.x -= currentSpeed * 1.45;

      if (this.checkCollision(playerBox, item)) {
        if (item.tipo.includes("agua") || item.tipo === "isotonico") {
          this.hidratacao = Math.min(100, this.hidratacao + 25);
          this.waterFlasks = Math.min(5, this.waterFlasks + 1);
          this.addFloatingPopup("+H2O & +1 Água na Bolsa", "#38bdf8");
        } else {
          this.energia = Math.min(100, this.energia + 25);
          this.proteinBars = Math.min(5, this.proteinBars + 1);
          this.addFloatingPopup("+E & +1 Barra na Bolsa", "#f1c40f");
        }
        this.boostTimer = 1.4;
        this.itensColetados++;
        this.sfx.playCollect();
        this.collectibles.splice(i, 1);
        continue;
      }

      if (item.x + item.w < -80) {
        this.collectibles.splice(i, 1);
      }
    }

    if (this.hidratacao <= 0 || this.energia <= 0) {
      this.setWalking(false);
      this.sfx.playCollision();
      this.triggerGameOver(
        this.hidratacao <= 0
          ? "Seu cantil secou na subida! Mantenha-se hidratado coletando água (H2O) nos trechos."
          : "Você ficou sem energia para continuar a escalada. Desvie dos obstáculos e colete +E."
      );
      return;
    }

    if (this.distanciaPercorrida >= etapa.distancia_meta) {
      this.setWalking(false);
      this.distanciaPercorrida = etapa.distancia_meta;
      this.updateHUD();
      this.handleStageComplete();
      return;
    }

    this.updateHUD();
  }

  updateWeatherParticles(etapa, dt) {
    const w = this.canvas.width;
    const clima = etapa.clima || "";

    if (clima.includes("umido") || clima.includes("chuva")) {
      this.rainDrops.forEach((drop) => {
        drop.x += drop.speedX * dt;
        drop.y += drop.speedY * dt;
        if (drop.y > this.groundY || drop.x < -20) {
          drop.x = Math.random() * (w + 90);
          drop.y = -15;
        }
      });
    }

    if (clima.includes("vento")) {
      const gustFactor = 0.8 + Math.sin(this.tempoTotalSegundos * 2.2) * 0.35;
      this.windStreaks.forEach((streak) => {
        streak.x -= streak.speedX * gustFactor * dt;
        streak.wavePhase += dt * 5;
        if (streak.x + streak.len < -20) {
          streak.x = w + 25 + Math.random() * 80;
          streak.y = 45 + Math.random() * (this.groundY - 70);
        }
      });
    }

    if (clima.includes("neblina")) {
      this.fogPatches.forEach((patch) => {
        patch.x -= patch.speedX * dt;
        patch.phase += dt * 1.4;
        if (patch.x + patch.radiusX < -60) {
          patch.x = w + patch.radiusX + 30;
        }
      });
    }
  }

  spawnObstacle(etapa) {
    const tipo = etapa.obstaculos[Math.floor(Math.random() * etapa.obstaculos.length)];
    const isHighObstacle = ["galho_baixo", "rajada_vento", "abismo_vento"].includes(tipo);

    if (isHighObstacle) {
      this.obstacles.push({
        tipo,
        x: this.canvas.width + 40,
        y: this.groundY - 64,
        w: 44,
        h: 32,
        high: true
      });
    } else {
      const height = tipo === "bloco_granito" || tipo === "rocha_solta" ? 38 : 26;
      this.obstacles.push({
        tipo,
        x: this.canvas.width + 40,
        y: this.groundY - height,
        w: 36,
        h: height,
        high: false
      });
    }
  }

  spawnCollectible(etapa) {
    const tipo = etapa.itens[Math.floor(Math.random() * etapa.itens.length)];
    const floating = Math.random() > 0.5;
    this.collectibles.push({
      tipo,
      x: this.canvas.width + 50,
      y: floating ? this.groundY - 82 : this.groundY - 34,
      w: 24,
      h: 24
    });
  }

  checkCollision(a, b) {
    return (
      a.x < b.x + b.w &&
      a.x + a.w > b.x &&
      a.y < b.y + b.h &&
      a.y + a.h > b.y
    );
  }

  handleStageComplete() {
    if (this.etapaIndex < this.trilhaData.etapas.length - 1) {
      this.state = "STAGE_CLEAR";
      this.sfx.playStageComplete();

      const proxima = this.trilhaData.etapas[this.etapaIndex + 1];

      document.getElementById("modal-stage-tag").textContent =
        `NOVA ETAPA ${proxima.id}/5`;
      document.getElementById("modal-stage-title").textContent = proxima.nome;
      document.getElementById("modal-stage-alt").textContent =
        `Altitude: ${proxima.altitude_inicio.toLocaleString("pt-BR")}m → ${proxima.altitude_fim.toLocaleString("pt-BR")}m • Inclinação: ${proxima.inclinacao_graus}°`;
      document.getElementById("modal-stage-desc").textContent = proxima.descricao;
      document.getElementById("modal-stage-real-info").innerHTML =
        `<strong>Informações reais da escalada:</strong> ${proxima.info_real}`;
      document.getElementById("modal-stage-tip").textContent = `Dica: ${proxima.dica_trilha}`;

      const scrollBody = document.getElementById("modal-stage-scroll");
      if (scrollBody) scrollBody.scrollTop = 0;

      document.getElementById("screen-stage").classList.remove("hidden");
    } else {
      this.triggerVictory();
    }
  }

  triggerGameOver(reason) {
    this.state = "GAMEOVER";
    document.getElementById("gameover-reason").textContent = reason;
    document.getElementById("screen-gameover").classList.remove("hidden");
  }

  triggerVictory() {
    this.state = "VICTORY";
    this.sfx.playSummitVictory();

    const mins = Math.floor(this.tempoTotalSegundos / 60)
      .toString()
      .padStart(2, "0");
    const secs = Math.floor(this.tempoTotalSegundos % 60)
      .toString()
      .padStart(2, "0");

    document.getElementById("final-time").textContent = `${mins}:${secs}`;
    document.getElementById("final-items").textContent = this.itensColetados;

    const mensagem = encodeURIComponent(
      `Olá Binotto! Concluí as 5 etapas da trilha e alcancei o cume do Pico Paraná (1.877m) no jogo em ${mins}:${secs}!`
    );
    const btnWhatsapp = document.getElementById("btn-whatsapp");
    const waUrl = `https://api.whatsapp.com/send?phone=5542999095468&text=${mensagem}`;
    btnWhatsapp.href = waUrl;
    btnWhatsapp.dataset.waUrl = waUrl;

    document.getElementById("screen-victory").classList.remove("hidden");
  }

  updateCheckpointsUI() {
    document.querySelectorAll(".stage-checkpoints .cp").forEach((el) => {
      const step = Number(el.dataset.step);
      el.classList.toggle("active", step <= this.etapaIndex + 1);
    });
  }

  updateHUD() {
    const etapa = this.getCurrentStage();
    if (!etapa) return;

    const progresso = Math.min(1, this.distanciaPercorrida / etapa.distancia_meta);
    const altitudeAtual = Math.round(
      etapa.altitude_inicio + (etapa.altitude_fim - etapa.altitude_inicio) * progresso
    );

    document.getElementById("hud-etapa").textContent = `${etapa.id} / 5`;
    document.getElementById("hud-altitude").textContent = `${altitudeAtual.toLocaleString("pt-BR")}m`;
    document.getElementById("hud-etapa-nome").textContent = `Etapa ${etapa.id}: ${etapa.nome}`;
    document.getElementById("hud-distancia").textContent =
      `${Math.floor(this.distanciaPercorrida)}m / ${etapa.distancia_meta}m`;

    document.getElementById("hud-stage-bar").style.width = `${progresso * 100}%`;

    const energiaPct = Math.max(0, Math.round(this.energia));
    const aguaPct = Math.max(0, Math.round(this.hidratacao));

    document.getElementById("hud-energia-txt").textContent = `${energiaPct}%`;
    document.getElementById("hud-energia-bar").style.width = `${energiaPct}%`;

    document.getElementById("hud-agua-txt").textContent = `${aguaPct}%`;
    document.getElementById("hud-agua-bar").style.width = `${aguaPct}%`;

    const energyBox = document.querySelector(".meter-energy");
    const waterBox = document.querySelector(".meter-water");
    if (energyBox) energyBox.classList.toggle("low", energiaPct <= 25);
    if (waterBox) waterBox.classList.toggle("low", aguaPct <= 25);

    const proteinCountEl = document.getElementById("bag-protein-count");
    const waterCountEl = document.getElementById("bag-water-count");
    const btnProtein = document.getElementById("btn-use-protein");
    const btnWater = document.getElementById("btn-use-water");

    if (proteinCountEl) proteinCountEl.textContent = String(this.proteinBars);
    if (waterCountEl) waterCountEl.textContent = String(this.waterFlasks);
    if (btnProtein) btnProtein.disabled = this.proteinBars <= 0;
    if (btnWater) btnWater.disabled = this.waterFlasks <= 0;
  }

  drawPreviewBackground() {
    const etapa = FALLBACK_DATA.etapas[0];
    this.drawSkyAndHorizon(etapa, 0);
    this.drawWeatherEffects(etapa);
  }

  render() {
    const etapa = this.getCurrentStage();
    const slopeRad = this.getCurrentSlopeRadians(etapa);
    const ctx = this.ctx;

    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    this.drawSkyAndHorizon(etapa, slopeRad);

    ctx.save();
    const pivotX = this.player.x + 18;
    const pivotY = this.groundY;
    ctx.translate(pivotX, pivotY);
    ctx.rotate(-slopeRad);
    ctx.translate(-pivotX, -pivotY);

    this.drawTrailSurface(etapa);

    const restante = etapa.distancia_meta - this.distanciaPercorrida;
    if (restante < 300) {
      this.drawStageGoal(etapa, restante);
    }

    this.collectibles.forEach((item) => this.drawCollectible(item));
    this.obstacles.forEach((obs) => this.drawObstacle(obs));
    this.drawPlayer();

    ctx.restore();

    this.drawWeatherEffects(etapa);
  }

  drawSkyAndHorizon(etapa, slopeRad) {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;

    const skyGrad = ctx.createLinearGradient(0, 0, 0, this.groundY);
    skyGrad.addColorStop(0, etapa.cor_ceu_topo);
    skyGrad.addColorStop(1, etapa.cor_ceu_base);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, w, h);

    if (etapa.bioma === "cume_rochoso") {
      const sunGlow = ctx.createRadialGradient(740, 74, 8, 740, 74, 68);
      sunGlow.addColorStop(0, "rgba(255, 232, 133, 0.95)");
      sunGlow.addColorStop(0.45, "rgba(249, 212, 35, 0.35)");
      sunGlow.addColorStop(1, "rgba(249, 212, 35, 0)");
      ctx.fillStyle = sunGlow;
      ctx.beginPath();
      ctx.arc(740, 74, 68, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#ffe066";
      ctx.beginPath();
      ctx.arc(740, 74, 24, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = "rgba(15, 25, 22, 0.42)";
    ctx.beginPath();
    ctx.moveTo(0, h);
    for (let x = 0; x <= w + 100; x += 90) {
      const peak =
        Math.sin((x + this.bgOffset * 0.25) * 0.008) * 50 +
        Math.cos((x + this.bgOffset * 0.25) * 0.015) * 28;
      ctx.lineTo(x, 195 - peak - slopeRad * 40);
    }
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    if (etapa.id >= 4) {
      ctx.fillStyle = "rgba(242, 248, 255, 0.26)";
      for (let i = 0; i < 6; i++) {
        const cx = (((i * 180 - this.bgOffset * 0.3) % (w + 180)) + (w + 180)) % (w + 180) - 90;
        ctx.beginPath();
        ctx.arc(cx, 255, 48, 0, Math.PI * 2);
        ctx.arc(cx + 32, 260, 36, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  drawTrailSurface(etapa) {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const extW = w * 2.4;
    const extX = -w * 0.7;

    if (etapa.bioma === "mata_atlantica" || etapa.bioma === "riachos_bifurcacao") {
      const treeCount = etapa.bioma === "riachos_bifurcacao" ? 11 : 8;
      for (let i = 0; i < treeCount; i++) {
        const treeX =
          (((i * 125 - this.bgOffset * 0.85) % extW) + extW) % extW + extX;
        ctx.fillStyle = "#1a261c";
        ctx.fillRect(treeX, this.groundY - 135, 16, 135);
        ctx.fillStyle = etapa.bioma === "riachos_bifurcacao" ? "#1b4d32" : "#1f472d";
        ctx.beginPath();
        ctx.arc(treeX + 8, this.groundY - 138, 46, 0, Math.PI * 2);
        ctx.arc(treeX - 14, this.groundY - 122, 34, 0, Math.PI * 2);
        ctx.arc(treeX + 30, this.groundY - 120, 35, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (etapa.bioma === "paredao_grampos") {
      ctx.fillStyle = "#48515a";
      ctx.beginPath();
      ctx.moveTo(extX, this.groundY);
      ctx.lineTo(extX, this.groundY - 175);
      ctx.lineTo(extX + extW, this.groundY - 195);
      ctx.lineTo(extX + extW, this.groundY);
      ctx.closePath();
      ctx.fill();

      const stapleCount = 12;
      const stepX = 145;
      const staples = [];
      for (let i = 0; i < stapleCount; i++) {
        const gx =
          (((i * stepX - this.bgOffset * 1.45) % (stapleCount * stepX)) +
            stapleCount * stepX) %
            (stapleCount * stepX) -
          180;
        const gy = this.groundY - 46 - (i % 2) * 20;
        staples.push({ x: gx, y: gy });
      }

      for (let i = 0; i < staples.length - 1; i++) {
        const a = staples[i];
        const b = staples[i + 1];
        if (Math.abs(b.x - a.x) < stepX * 1.5) {
          ctx.strokeStyle = "#7f3600";
          ctx.lineWidth = 4.5;
          ctx.beginPath();
          ctx.moveTo(a.x + 18, a.y + 2);
          ctx.lineTo(b.x + 2, b.y + 2);
          ctx.stroke();

          ctx.strokeStyle = "#f39c12";
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(a.x + 18, a.y);
          ctx.lineTo(b.x + 2, b.y);
          ctx.stroke();
        }
      }

      staples.forEach((pt) => this.drawIronStaple(ctx, pt.x, pt.y));
    }

    if (etapa.bioma === "campos_altitude") {
      const tentPositions = [220, 480, 760];
      tentPositions.forEach((basePos, idx) => {
        const tx =
          (((basePos - this.bgOffset * 1.45) % 1200) + 1200) % 1200 - 150;
        this.drawCampTent(ctx, tx, this.groundY, idx === 1 ? "#e67e22" : "#2980b9");
      });
    }

    // Camadas e degraus da trilha
    ctx.fillStyle = etapa.cor_terreno;
    ctx.fillRect(extX, this.groundY, extW, h * 2);

    ctx.fillStyle = "rgba(10, 14, 13, 0.28)";
    ctx.fillRect(extX, this.groundY + 18, extW, h * 2);

    ctx.fillStyle = "rgba(255, 248, 225, 0.11)";
    ctx.fillRect(extX, this.groundY, extW, 5);

    const stepSpacing = 72;
    for (let i = -4; i < 42; i++) {
      const sx =
        (((i * stepSpacing - this.bgOffset * 1.45) % (46 * stepSpacing)) +
          46 * stepSpacing) %
          (46 * stepSpacing) -
        220;
      const sw = 22 + Math.abs(i % 3) * 8;
      const sh = 6 + (Math.abs(i) % 2) * 3;
      ctx.fillStyle = "rgba(0, 0, 0, 0.24)";
      ctx.fillRect(sx, this.groundY + 2, sw, sh);
      ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
      ctx.fillRect(sx + 1, this.groundY + 2, sw - 2, 2);
    }
  }

  drawIronStaple(ctx, x, y) {
    ctx.fillStyle = "#5d6d7e";
    ctx.fillRect(x - 4, y - 9, 9, 20);

    ctx.strokeStyle = "#1b2631";
    ctx.lineWidth = 6.5;
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(x + 2, y - 5);
    ctx.lineTo(x + 20, y - 5);
    ctx.lineTo(x + 20, y + 6);
    ctx.lineTo(x + 2, y + 6);
    ctx.stroke();

    ctx.strokeStyle = "#d5dbdb";
    ctx.lineWidth = 3.8;
    ctx.beginPath();
    ctx.moveTo(x + 2, y - 5);
    ctx.lineTo(x + 20, y - 5);
    ctx.lineTo(x + 20, y + 6);
    ctx.lineTo(x + 2, y + 6);
    ctx.stroke();
  }

  drawCampTent(ctx, x, groundY, mainColor) {
    ctx.fillStyle = mainColor;
    ctx.beginPath();
    ctx.moveTo(x, groundY);
    ctx.lineTo(x + 34, groundY - 42);
    ctx.lineTo(x + 76, groundY - 42);
    ctx.lineTo(x + 92, groundY);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#1c2833";
    ctx.beginPath();
    ctx.moveTo(x + 12, groundY);
    ctx.lineTo(x + 34, groundY - 30);
    ctx.lineTo(x + 54, groundY);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "#f9e79f";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 34, groundY - 42);
    ctx.lineTo(x + 54, groundY);
    ctx.stroke();
  }

  drawStageGoal(etapa, restante) {
    const ctx = this.ctx;
    const goalX = this.player.x + restante * 2.2;

    if (etapa.id === 5) {
      ctx.fillStyle = "#5d6d7e";
      ctx.beginPath();
      ctx.moveTo(goalX - 42, this.groundY);
      ctx.lineTo(goalX - 20, this.groundY - 24);
      ctx.lineTo(goalX + 46, this.groundY - 24);
      ctx.lineTo(goalX + 68, this.groundY);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#bdc3c7";
      ctx.fillRect(goalX + 2, this.groundY - 82, 24, 58);

      ctx.fillStyle = "#f1c40f";
      ctx.strokeStyle = "#7d6608";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(goalX - 26, this.groundY - 114, 80, 30, 5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#1c1917";
      ctx.font = "bold 9px sans-serif";
      ctx.fillText("PICO PARANÁ", goalX - 18, this.groundY - 101);
      ctx.font = "bold 12px sans-serif";
      ctx.fillText("1.877m", goalX - 8, this.groundY - 88);
    } else {
      ctx.fillStyle = "#5c3d24";
      ctx.fillRect(goalX, this.groundY - 64, 8, 64);
      ctx.fillStyle = "#2ecc71";
      ctx.fillRect(goalX - 24, this.groundY - 64, 56, 24);
      ctx.fillStyle = "#0b1911";
      ctx.font = "bold 11px sans-serif";
      const label = etapa.id === 1 ? "GETÚLIO" : etapa.id === 2 ? "A1" : etapa.id === 3 ? "A2" : "META";
      ctx.fillText(label, goalX - 18, this.groundY - 48);
    }
  }

  drawObstacle(obs) {
    const ctx = this.ctx;
    if (obs.high) {
      if (obs.tipo.includes("vento")) {
        ctx.strokeStyle = "rgba(220, 240, 255, 0.85)";
        ctx.lineWidth = 3;
        for (let l = 0; l < 3; l++) {
          ctx.beginPath();
          ctx.moveTo(obs.x, obs.y + l * 10);
          ctx.lineTo(obs.x + obs.w, obs.y + l * 10 + 4);
          ctx.stroke();
        }
      } else {
        ctx.fillStyle = "#4e342e";
        ctx.fillRect(obs.x, obs.y, obs.w, 14);
        ctx.fillStyle = "#2e7d32";
        ctx.fillRect(obs.x + 6, obs.y + 10, obs.w - 12, 16);
      }
    } else {
      if (obs.tipo === "lama") {
        ctx.fillStyle = "#2b1b0e";
        ctx.beginPath();
        ctx.ellipse(obs.x + obs.w / 2, this.groundY, obs.w / 2, 8, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (obs.tipo === "raiz") {
        ctx.strokeStyle = "#5d4037";
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(obs.x, this.groundY);
        ctx.quadraticCurveTo(obs.x + 18, this.groundY - 28, obs.x + obs.w, this.groundY);
        ctx.stroke();
      } else {
        ctx.fillStyle = "#7f8c8d";
        ctx.beginPath();
        ctx.moveTo(obs.x, this.groundY);
        ctx.lineTo(obs.x + 8, obs.y);
        ctx.lineTo(obs.x + obs.w - 6, obs.y + 4);
        ctx.lineTo(obs.x + obs.w, this.groundY);
        ctx.closePath();
        ctx.fill();
      }
    }
  }

  drawCollectible(item) {
    const ctx = this.ctx;
    const isWater = item.tipo.includes("agua") || item.tipo === "isotonico";

    ctx.fillStyle = isWater ? "#3498db" : "#f39c12";
    ctx.beginPath();
    ctx.roundRect(item.x, item.y, item.w, item.h, 6);
    ctx.fill();

    ctx.fillStyle = "#fff";
    ctx.font = "bold 12px sans-serif";
    ctx.fillText(isWater ? "H2O" : "+E", item.x + 2, item.y + 16);
  }

  drawPlayer() {
    const ctx = this.ctx;
    const p = this.player;

    if (p.invulnerableTimer > 0 && Math.floor(p.invulnerableTimer * 14) % 2 === 0) {
      return;
    }

    const topY = p.y - p.height;
    const isMoving = this.paceMultiplier > 0.05;
    const stride = !p.isGrounded ? 6 : isMoving ? Math.sin(p.animFrame) * 7.5 : 0;
    const armSwing = !p.isGrounded ? -5 : isMoving ? -Math.sin(p.animFrame) * 6.5 : 0;
    const bodyBob = !p.isGrounded ? -2 : isMoving ? Math.abs(Math.cos(p.animFrame)) * -2 : 0;

    ctx.save();
    ctx.translate(0, bodyBob);

    const handX = p.x + 25 + armSwing * 0.55;
    const handY = topY + (p.isCrouching ? 21 : 29);
    const poleTipX = p.isCrouching ? handX + 16 : handX + 13;
    const poleTipY = p.y - 1;

    ctx.strokeStyle = "#f1c40f";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(handX - 1, handY, 3.5, 0, Math.PI * 1.5);
    ctx.stroke();

    ctx.strokeStyle = "#d5dbdb";
    ctx.lineWidth = 2.8;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(handX, handY);
    ctx.lineTo((handX + poleTipX) * 0.5, (handY + poleTipY) * 0.5);
    ctx.stroke();

    ctx.strokeStyle = "#566573";
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    ctx.moveTo((handX + poleTipX) * 0.5, (handY + poleTipY) * 0.5);
    ctx.lineTo(poleTipX, poleTipY);
    ctx.stroke();

    ctx.fillStyle = "#ecf0f1";
    ctx.beginPath();
    ctx.arc(poleTipX, poleTipY, 1.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#1c2833";
    ctx.lineWidth = 4.2;
    ctx.beginPath();
    ctx.moveTo(handX - 3, handY - 2);
    ctx.lineTo(handX + 2, handY + 2);
    ctx.stroke();

    ctx.strokeStyle = "#1b2631";
    ctx.lineWidth = 5.5;
    ctx.lineCap = "round";

    ctx.beginPath();
    ctx.moveTo(p.x + 14, p.y - 12 - bodyBob);
    ctx.lineTo(p.x + 14 - stride, p.y - 4 - bodyBob);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(p.x + 21, p.y - 12 - bodyBob);
    ctx.lineTo(p.x + 21 + stride, p.y - 4 - bodyBob);
    ctx.stroke();

    const backBootX = p.x + 10 - stride;
    const frontBootX = p.x + 18 + stride;
    const bootY = p.y - 5 - bodyBob;

    ctx.fillStyle = "#6e2c00";
    ctx.fillRect(backBootX, bootY, 10, 4);
    ctx.fillRect(frontBootX, bootY, 10, 4);

    const packTop = topY + 11;
    const packHeight = Math.max(18, p.height - 20);
    const packX = p.x - 11;
    const packW = 17;

    ctx.fillStyle = "#16a085";
    ctx.beginPath();
    ctx.roundRect(packX - 1, packTop + packHeight - 5, packW + 2, 6, 3);
    ctx.fill();

    ctx.fillStyle = "#a04000";
    ctx.beginPath();
    ctx.roundRect(packX, packTop + 3, packW, packHeight - 6, 4);
    ctx.fill();

    ctx.fillStyle = "#d35400";
    ctx.beginPath();
    ctx.roundRect(packX - 1, packTop, packW + 2, 6, 3);
    ctx.fill();

    ctx.fillStyle = "#e67e22";
    ctx.fillRect(packX + 2, packTop + 9, 11, Math.max(6, packHeight - 16));

    ctx.fillStyle = "#27ae60";
    ctx.beginPath();
    ctx.roundRect(p.x + 6, topY + 12, 20, Math.max(14, p.height - 23), 5);
    ctx.fill();

    ctx.strokeStyle = "#2ecc71";
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(p.x + 17, topY + 17);
    ctx.lineTo(handX, handY);
    ctx.stroke();

    const headY = topY + 6;
    ctx.fillStyle = "#f1c27d";
    ctx.beginPath();
    ctx.arc(p.x + 17, headY, 8.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#c0392b";
    ctx.beginPath();
    ctx.arc(p.x + 17, headY - 1, 8.8, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(p.x + 8, headY - 3, 18, 4);

    ctx.fillStyle = "#f9e79f";
    ctx.beginPath();
    ctx.arc(p.x + 7, headY - 6, 3.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#111";
    ctx.fillRect(p.x + 21, headY - 1, 3, 2.5);

    // Mini-barras compactas de Energia e Hidratação acima do trilheiro
    const barW = 42;
    const barX = p.x - 4;
    const barTopY = headY - 22;

    ctx.fillStyle = "rgba(10, 18, 15, 0.78)";
    ctx.beginPath();
    ctx.roundRect(barX - 2, barTopY - 2, barW + 4, 12, 3);
    ctx.fill();

    // Energia (amarelo/laranja)
    ctx.fillStyle = "rgba(255, 255, 255, 0.16)";
    ctx.fillRect(barX, barTopY, barW, 3.5);
    ctx.fillStyle = this.energia <= 25 ? "#ff5252" : "#f1c40f";
    ctx.fillRect(barX, barTopY, barW * Math.max(0, Math.min(1, this.energia / 100)), 3.5);

    // Hidratação (azul)
    ctx.fillStyle = "rgba(255, 255, 255, 0.16)";
    ctx.fillRect(barX, barTopY + 4.5, barW, 3.5);
    ctx.fillStyle = this.hidratacao <= 25 ? "#ff5252" : "#38bdf8";
    ctx.fillRect(barX, barTopY + 4.5, barW * Math.max(0, Math.min(1, this.hidratacao / 100)), 3.5);

    ctx.restore();

    // Popups flutuantes de consumo/coleta
    this.floatingPopups.forEach((pop) => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, pop.life));
      ctx.font = "bold 12px sans-serif";
      ctx.textAlign = "center";
      ctx.fillStyle = "rgba(0, 0, 0, 0.72)";
      ctx.fillText(pop.text, pop.x + 1, pop.y + 1);
      ctx.fillStyle = pop.color;
      ctx.fillText(pop.text, pop.x, pop.y);
      ctx.restore();
    });
  }

  drawWeatherEffects(etapa) {
    const ctx = this.ctx;
    const clima = etapa.clima || "";

    if (clima.includes("neblina")) {
      const isDense = clima.includes("densa");
      const baseAlpha = isDense ? 0.24 : 0.12;
      this.fogAlpha = baseAlpha + Math.sin(this.tempoTotalSegundos * 1.5) * 0.05;

      this.fogPatches.forEach((patch) => {
        const py = patch.y + Math.sin(patch.phase) * 8;
        const grad = ctx.createRadialGradient(
          patch.x,
          py,
          patch.radiusY * 0.15,
          patch.x,
          py,
          patch.radiusX
        );
        grad.addColorStop(0, `rgba(226, 236, 240, ${this.fogAlpha + 0.08})`);
        grad.addColorStop(1, "rgba(226, 236, 240, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(patch.x, py, patch.radiusX, patch.radiusY, 0, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.fillStyle = `rgba(220, 232, 235, ${this.fogAlpha * 0.65})`;
      ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }

    if (clima.includes("vento")) {
      ctx.lineCap = "round";
      this.windStreaks.forEach((streak) => {
        const waveY = streak.y + Math.sin(streak.wavePhase) * 5;
        ctx.strokeStyle = `rgba(232, 244, 255, ${streak.alpha})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(streak.x, waveY);
        ctx.quadraticCurveTo(
          streak.x + streak.len * 0.5,
          waveY - 4,
          streak.x + streak.len,
          waveY
        );
        ctx.stroke();
      });
    }

    if (clima.includes("umido") || clima.includes("chuva")) {
      ctx.lineCap = "round";
      this.rainDrops.forEach((drop) => {
        ctx.strokeStyle = `rgba(195, 226, 245, ${drop.alpha})`;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x + drop.speedX * 0.03, drop.y + drop.len);
        ctx.stroke();
      });
    }
  }
}

window.addEventListener("DOMContentLoaded", () => {
  new PicoParanaGame();
});

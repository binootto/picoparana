#!/usr/bin/env python3
"""
Gerador e formatador de data/trilha.json para o jogo do Pico Paraná (1.877m).
Valida os campos obrigatórios das 5 etapas antes de salvar o arquivo formatado.
"""

from pathlib import Path
import json
import re
import sys

CAMINHO_SAIDA = Path("data/trilha.json")

CAMPOS_OBRIGATORIOS_ETAPA = {
    "id": int,
    "nome": str,
    "altitude_inicio": (int, float),
    "altitude_fim": (int, float),
    "distancia_meta": (int, float),
    "inclinacao_graus": (int, float),
    "bioma": str,
    "clima": str,
    "velocidade_base": (int, float),
    "consumo_agua_base": (int, float),
    "consumo_energia_base": (int, float),
    "descricao": str,
    "info_real": str,
    "dica_trilha": str,
    "obstaculos": list,
    "itens": list,
    "cor_ceu_topo": str,
    "cor_ceu_base": str,
    "cor_terreno": str,
}

HEX_COLOR_RE = re.compile(r"^#[0-9a-fA-F]{6}$")


def construir_dados_trilha() -> dict:
    """Retorna a estrutura completa das 5 etapas do Pico Paraná (1.877m)."""
    return {
        "montanha": "Pico Paraná",
        "serra": "Serra do Ibitiraquire",
        "localizacao": "Campina Grande do Sul / Antonina — Paraná, Brasil",
        "altitude_maxima_metros": 1877,
        "etapas": [
            {
                "id": 1,
                "nome": "Base e Subida Inicial (Morro do Getúlio)",
                "altitude_inicio": 1050,
                "altitude_fim": 1480,
                "distancia_meta": 1200,
                "inclinacao_graus": 45,
                "bioma": "mata_atlantica",
                "clima": "umido",
                "velocidade_base": 3.4,
                "consumo_agua_base": 0.042,
                "consumo_energia_base": 0.032,
                "descricao": (
                    "Saída da região da Fazenda Pico Paraná em direção ao Morro do Getúlio, "
                    "em mata atlântica úmida com raízes expostas, lama e subida constante."
                ),
                "info_real": (
                    "Na Serra do Ibitiraquire (divisa entre Campina Grande do Sul e Antonina — PR), "
                    "a aproximação inicial percorre floresta ombrófila densa e úmida até o Morro do Getúlio "
                    "(~1.480m), exigindo ritmo firme e atenção ao solo úmido e escorregadio."
                ),
                "dica_trilha": (
                    "Segure ANDAR (→ ou D) para avançar e ganhar ritmo. Pule raízes/lama ou "
                    "agache em galhos baixos."
                ),
                "obstaculos": ["raiz", "lama", "galho_baixo"],
                "itens": ["agua", "lanche"],
                "cor_ceu_topo": "#1b3326",
                "cor_ceu_base": "#2d4c39",
                "cor_terreno": "#3b2818",
            },
            {
                "id": 2,
                "nome": "Bifurcações, Mata Densa e Acampamento A1",
                "altitude_inicio": 1480,
                "altitude_fim": 1560,
                "distancia_meta": 1400,
                "inclinacao_graus": 42,
                "bioma": "riachos_bifurcacao",
                "clima": "neblina_leve",
                "velocidade_base": 3.6,
                "consumo_agua_base": 0.038,
                "consumo_energia_base": 0.038,
                "descricao": (
                    "Trecho de mata densa com árvores altas, bifurcações da trilha e passagens por "
                    "riachos até o Acampamento A1."
                ),
                "info_real": (
                    "Após o Morro do Getúlio, a trilha atravessa bifurcações importantes do complexo "
                    "do Ibitiraquire — como o desvio para o Pico Itapiroca — e passa por pontos de água "
                    "e riachos antes do Acampamento A1, área tradicional de pausa e reabastecimento."
                ),
                "dica_trilha": (
                    "Colete água pura (H2O) e energia (+E) sem perder o ritmo antes do paredão de grampos."
                ),
                "obstaculos": ["pedra_molhada", "lama", "placa_bifurcacao"],
                "itens": ["agua_pura", "lanche"],
                "cor_ceu_topo": "#24423b",
                "cor_ceu_base": "#496b62",
                "cor_terreno": "#463525",
            },
            {
                "id": 3,
                "nome": "Paredão de Grampos de Ferro e Cordas",
                "altitude_inicio": 1560,
                "altitude_fim": 1730,
                "distancia_meta": 1100,
                "inclinacao_graus": 58,
                "bioma": "paredao_grampos",
                "clima": "vento_moderado",
                "velocidade_base": 3.0,
                "consumo_agua_base": 0.052,
                "consumo_energia_base": 0.060,
                "descricao": (
                    "Trecho íngreme e técnico na rocha com grampos de ferro e cordas fixas até a "
                    "região do Acampamento A2."
                ),
                "info_real": (
                    "A subida ao Pico Paraná é marcante pelos trechos técnicos com grampos metálicos "
                    "chumbados na rocha e cordas fixas em setores expostos e inclinados. Exige atenção "
                    "à pegada, controle do esforço e boa hidratação."
                ),
                "dica_trilha": (
                    "Use Agachar / Grampo (↓ ou S) para firmar a pegada contra o vento e pule rochas soltas."
                ),
                "obstaculos": ["rocha_solta", "abismo_vento", "grampo_escorregadio"],
                "itens": ["isotonico", "barra_cereal"],
                "cor_ceu_topo": "#2c3e50",
                "cor_ceu_base": "#5d738a",
                "cor_terreno": "#5c6268",
            },
            {
                "id": 4,
                "nome": "Acampamento A2 e Campos de Altitude",
                "altitude_inicio": 1730,
                "altitude_fim": 1820,
                "distancia_meta": 1500,
                "inclinacao_graus": 45,
                "bioma": "campos_altitude",
                "clima": "neblina_densa_vento",
                "velocidade_base": 3.8,
                "consumo_agua_base": 0.048,
                "consumo_energia_base": 0.048,
                "descricao": (
                    "Passagem pela área de barracas do Acampamento A2 e abertura para os campos de "
                    "altitude sob neblina e vento."
                ),
                "info_real": (
                    "O Acampamento A2 funciona como base de acampamento para o ataque ao cume ao "
                    "amanhecer. Acima da floresta, abre-se o ambiente dos campos de altitude, com "
                    "neblina móvel e rajadas de vento na crista."
                ),
                "dica_trilha": (
                    "Agache durante rajadas de vento e mantenha energia e hidratação altas para o ataque final."
                ),
                "obstaculos": ["rajada_vento", "fenda_rocha", "vegetacao_densa"],
                "itens": ["agua", "lanche"],
                "cor_ceu_topo": "#4b5d67",
                "cor_ceu_base": "#8d99ae",
                "cor_terreno": "#555e3b",
            },
            {
                "id": 5,
                "nome": "Ataque Final: Cume do Pico Paraná (1.877m)",
                "altitude_inicio": 1820,
                "altitude_fim": 1877,
                "distancia_meta": 1300,
                "inclinacao_graus": 45,
                "bioma": "cume_rochoso",
                "clima": "cristalino_altitude",
                "velocidade_base": 3.5,
                "consumo_agua_base": 0.055,
                "consumo_energia_base": 0.065,
                "descricao": (
                    "Trecho final em blocos de granito onde a subida suaviza até o patamar do cume a 1.877m."
                ),
                "info_real": (
                    "Com 1.877 metros de altitude, o Pico Paraná é o ponto mais alto da Região Sul do "
                    "Brasil. Na chegada ao cume, a inclinação se achata no patamar rochoso, oferecendo "
                    "ampla visão da Serra do Ibitiraquire e de cumes vizinhos como Caratuva e Taipabacu."
                ),
                "dica_trilha": (
                    "Mantenha o ritmo pelos blocos finais até o patamar nivelado do cume de 1.877m!"
                ),
                "obstaculos": ["bloco_granito", "rajada_vento", "fenda_rocha"],
                "itens": ["isotonico", "barra_cereal"],
                "cor_ceu_topo": "#0f2027",
                "cor_ceu_base": "#2c5364",
                "cor_terreno": "#6e7378",
            },
        ],
    }


def validar_campos_obrigatorios(dados: dict) -> list[str]:
    """Valida a estrutura raiz e todos os campos obrigatórios das 5 etapas."""
    erros: list[str] = []

    if not isinstance(dados, dict):
        return ["A estrutura raiz deve ser um dicionário."]

    if dados.get("montanha") != "Pico Paraná":
        erros.append(f"Campo 'montanha' inválido: {dados.get('montanha')!r}")

    alt_max = dados.get("altitude_maxima_metros")
    if isinstance(alt_max, bool) or not isinstance(alt_max, (int, float)) or alt_max != 1877:
        erros.append(f"Campo 'altitude_maxima_metros' deve ser 1877, encontrado: {alt_max!r}")

    etapas = dados.get("etapas")
    if not isinstance(etapas, list):
        erros.append("Campo 'etapas' deve ser uma lista.")
        return erros

    if len(etapas) != 5:
        erros.append(f"Esperadas exatamente 5 etapas, encontradas {len(etapas)}.")

    for idx, etapa in enumerate(etapas):
        ctx = f"etapas[{idx}]"
        if not isinstance(etapa, dict):
            erros.append(f"{ctx} deve ser um objeto.")
            continue

        for campo, tipo in CAMPOS_OBRIGATORIOS_ETAPA.items():
            if campo not in etapa:
                erros.append(f"{ctx}: campo obrigatório ausente '{campo}'.")
                continue

            valor = etapa[campo]
            if isinstance(valor, bool) and tipo in (int, (int, float)):
                erros.append(f"{ctx}.{campo}: booleano inválido para campo numérico.")
                continue

            if not isinstance(valor, tipo):
                erros.append(f"{ctx}.{campo}: esperado {tipo}, encontrado {type(valor).__name__}.")
                continue

            if isinstance(valor, str) and not valor.strip():
                erros.append(f"{ctx}.{campo}: string vazia.")

        if etapa.get("id") != idx + 1:
            erros.append(f"{ctx}.id: esperado {idx + 1}, encontrado {etapa.get('id')!r}.")

        alt_ini = etapa.get("altitude_inicio")
        alt_fim = etapa.get("altitude_fim")
        if isinstance(alt_ini, (int, float)) and isinstance(alt_fim, (int, float)):
            if alt_fim < alt_ini or alt_fim > 1877 or alt_ini < 0:
                erros.append(f"{ctx}: intervalo de altitude inválido ({alt_ini} -> {alt_fim}).")

        if isinstance(etapa.get("distancia_meta"), (int, float)) and etapa["distancia_meta"] <= 0:
            erros.append(f"{ctx}.distancia_meta: deve ser maior que zero.")

        if isinstance(etapa.get("inclinacao_graus"), (int, float)) and not (
            0 <= etapa["inclinacao_graus"] <= 85
        ):
            erros.append(f"{ctx}.inclinacao_graus: fora da faixa (0 a 85).")

        for lista_campo in ("obstaculos", "itens"):
            lista_val = etapa.get(lista_campo)
            if isinstance(lista_val, list) and (
                len(lista_val) == 0 or not all(isinstance(x, str) and x.strip() for x in lista_val)
            ):
                erros.append(f"{ctx}.{lista_campo}: lista vazia ou com itens inválidos.")

        for cor_campo in ("cor_ceu_topo", "cor_ceu_base", "cor_terreno"):
            cor_val = etapa.get(cor_campo)
            if isinstance(cor_val, str) and not HEX_COLOR_RE.match(cor_val):
                erros.append(f"{ctx}.{cor_campo}: cor hex inválida '{cor_val}'.")

    if len(etapas) == 5 and isinstance(etapas[-1], dict) and etapas[-1].get("altitude_fim") != 1877:
        erros.append("A 5ª etapa deve terminar na altitude 1877m.")

    return erros


def gerar_e_salvar(caminho_saida: Path = CAMINHO_SAIDA) -> int:
    """Gera, valida e salva o arquivo data/trilha.json formatado."""
    dados = construir_dados_trilha()
    erros = validar_campos_obrigatorios(dados)

    if erros:
        print("Erro de validação ao gerar dados da trilha:", file=sys.stderr)
        for erro in erros:
            print(f"  - {erro}", file=sys.stderr)
        return 1

    caminho_saida.parent.mkdir(parents=True, exist_ok=True)
    json_formatado = json.dumps(dados, indent=2, ensure_ascii=False) + "\n"
    caminho_saida.write_text(json_formatado, encoding="utf-8")

    print(f"Arquivo '{caminho_saida}' gerado e validado com sucesso ({len(dados['etapas'])} etapas).")
    return 0


if __name__ == "__main__":
    sys.exit(gerar_e_salvar())

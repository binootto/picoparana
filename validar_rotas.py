#!/usr/bin/env python3
"""
Validador de integridade de data/trilha.json para o jogo do Pico Paraná (1.877m).
Projetado para rodar no GitHub Actions e localmente.
"""

from pathlib import Path
import json
import re
import sys

CAMINHO_TRILHA = Path("data/trilha.json")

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


def validar_trilha(caminho: Path = CAMINHO_TRILHA) -> list[str]:
    """Retorna uma lista de erros encontrados em data/trilha.json."""
    erros: list[str] = []

    if not caminho.exists():
        return [f"Arquivo não encontrado: {caminho}"]

    try:
        conteudo = caminho.read_text(encoding="utf-8")
        dados = json.loads(conteudo)
    except UnicodeDecodeError as exc:
        return [f"Erro de codificação UTF-8 em {caminho}: {exc}"]
    except json.JSONDecodeError as exc:
        return [f"JSON inválido em {caminho}: {exc}"]

    if not isinstance(dados, dict):
        return ["A raiz de data/trilha.json deve ser um objeto JSON."]

    if dados.get("montanha") != "Pico Paraná":
        erros.append(
            f"Campo 'montanha' esperado 'Pico Paraná', encontrado {dados.get('montanha')!r}."
        )

    altitude_max = dados.get("altitude_maxima_metros")
    if not isinstance(altitude_max, (int, float)) or isinstance(altitude_max, bool) or altitude_max != 1877:
        erros.append(
            f"Campo 'altitude_maxima_metros' deve ser 1877, encontrado {altitude_max!r}."
        )

    etapas = dados.get("etapas")
    if not isinstance(etapas, list):
        erros.append("Campo 'etapas' deve ser uma lista.")
        return erros

    if len(etapas) != 5:
        erros.append(f"Esperadas exatamente 5 etapas, encontradas {len(etapas)}.")

    for indice, etapa in enumerate(etapas):
        prefixo = f"Etapa[{indice}]"
        if not isinstance(etapa, dict):
            erros.append(f"{prefixo}: deve ser um objeto JSON.")
            continue

        for campo, tipo_esperado in CAMPOS_OBRIGATORIOS_ETAPA.items():
            if campo not in etapa:
                erros.append(f"{prefixo}: campo obrigatório '{campo}' ausente.")
                continue

            valor = etapa[campo]
            if tipo_esperado is int and isinstance(valor, bool):
                erros.append(f"{prefixo}.{campo}: booleano não é permitido para inteiro.")
                continue

            if tipo_esperado in ((int, float), int, float) and isinstance(valor, bool):
                erros.append(f"{prefixo}.{campo}: booleano não é permitido para número.")
                continue

            if not isinstance(valor, tipo_esperado):
                erros.append(
                    f"{prefixo}.{campo}: esperado {tipo_esperado}, encontrado {type(valor).__name__}."
                )
                continue

            if isinstance(valor, str) and not valor.strip():
                erros.append(f"{prefixo}.{campo}: string não pode ser vazia.")

        etapa_id = etapa.get("id")
        if isinstance(etapa_id, int) and not isinstance(etapa_id, bool):
            esperado_id = indice + 1
            if etapa_id != esperado_id:
                erros.append(
                    f"{prefixo}.id: esperado {esperado_id}, encontrado {etapa_id}."
                )

        alt_ini = etapa.get("altitude_inicio")
        alt_fim = etapa.get("altitude_fim")
        if isinstance(alt_ini, (int, float)) and isinstance(alt_fim, (int, float)):
            if alt_ini < 0 or alt_fim < 0:
                erros.append(f"{prefixo}: altitudes não podem ser negativas.")
            if alt_fim < alt_ini:
                erros.append(
                    f"{prefixo}: altitude_fim ({alt_fim}) menor que altitude_inicio ({alt_ini})."
                )
            if alt_fim > 1877:
                erros.append(
                    f"{prefixo}: altitude_fim ({alt_fim}) excede 1877m."
                )

        dist_meta = etapa.get("distancia_meta")
        if isinstance(dist_meta, (int, float)) and dist_meta <= 0:
            erros.append(f"{prefixo}.distancia_meta: deve ser maior que zero.")

        inclinacao = etapa.get("inclinacao_graus")
        if isinstance(inclinacao, (int, float)) and not (0 <= inclinacao <= 85):
            erros.append(
                f"{prefixo}.inclinacao_graus: valor {inclinacao} fora da faixa esperada (0 a 85)."
            )

        for taxa in ("velocidade_base", "consumo_agua_base", "consumo_energia_base"):
            val_taxa = etapa.get(taxa)
            if isinstance(val_taxa, (int, float)) and val_taxa <= 0:
                erros.append(f"{prefixo}.{taxa}: deve ser maior que zero.")

        for lista_campo in ("obstaculos", "itens"):
            lista_val = etapa.get(lista_campo)
            if isinstance(lista_val, list):
                if len(lista_val) == 0:
                    erros.append(f"{prefixo}.{lista_campo}: não pode estar vazia.")
                elif not all(isinstance(item, str) and item.strip() for item in lista_val):
                    erros.append(f"{prefixo}.{lista_campo}: todos os itens devem ser strings não vazias.")

        for cor_campo in ("cor_ceu_topo", "cor_ceu_base", "cor_terreno"):
            cor_val = etapa.get(cor_campo)
            if isinstance(cor_val, str) and not HEX_COLOR_RE.match(cor_val):
                erros.append(
                    f"{prefixo}.{cor_campo}: cor hexadecimal inválida '{cor_val}' (use #RRGGBB)."
                )

    if len(etapas) == 5 and isinstance(etapas[-1], dict):
        ultima_alt = etapas[-1].get("altitude_fim")
        if ultima_alt != 1877:
            erros.append(
                f"A última etapa deve atingir altitude_fim igual a 1877m, encontrado {ultima_alt!r}."
            )

    return erros


def main() -> int:
    erros = validar_trilha(CAMINHO_TRILHA)
    if erros:
        print("FALHA na validação de data/trilha.json:", file=sys.stderr)
        for erro in erros:
            print(f"  - {erro}", file=sys.stderr)
        return 1

    dados = json.loads(CAMINHO_TRILHA.read_text(encoding="utf-8"))
    print(f"OK: {CAMINHO_TRILHA} validado com sucesso para {dados['montanha']} ({dados['altitude_maxima_metros']}m).")
    for etapa in dados["etapas"]:
        print(
            f"  Etapa {etapa['id']}: {etapa['nome']} | "
            f"{etapa['altitude_inicio']}m -> {etapa['altitude_fim']}m | "
            f"Inclinação: {etapa['inclinacao_graus']}° | Meta: {etapa['distancia_meta']}m"
        )
    return 0


if __name__ == "__main__":
    sys.exit(main())

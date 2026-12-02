from pathlib import Path
import copy
import json
import pytest

from gerar_dados import construir_dados_trilha
from validar_rotas import validar_trilha


def _salvar_json(caminho: Path, payload: object) -> Path:
    if isinstance(payload, str):
        caminho.write_text(payload, encoding="utf-8")
    else:
        caminho.write_text(json.dumps(payload, indent=2, ensure_ascii=False), encoding="utf-8")
    return caminho


def test_trilha_valida_padrao(tmp_path: Path) -> None:
    arquivo = _salvar_json(tmp_path / "trilha.json", construir_dados_trilha())
    assert validar_trilha(arquivo) == []


def test_arquivo_inexistente(tmp_path: Path) -> None:
    arquivo_ausente = tmp_path / "nao_existe.json"
    erros = validar_trilha(arquivo_ausente)
    assert len(erros) == 1
    assert "Arquivo não encontrado" in erros[0]


def test_json_malformado(tmp_path: Path) -> None:
    arquivo = _salvar_json(tmp_path / "trilha.json", "{ montanha: Pico Paraná, etapas: [")
    erros = validar_trilha(arquivo)
    assert len(erros) == 1
    assert "JSON inválido" in erros[0]


def test_montanha_ou_altitude_maxima_invalida(tmp_path: Path) -> None:
    dados = construir_dados_trilha()
    dados["montanha"] = "Pico Caratuva"
    dados["altitude_maxima_metros"] = 1850
    arquivo = _salvar_json(tmp_path / "trilha.json", dados)

    erros = validar_trilha(arquivo)
    assert any("'montanha'" in erro for erro in erros)
    assert any("'altitude_maxima_metros'" in erro for erro in erros)


def test_quantidade_de_etapas_invalida(tmp_path: Path) -> None:
    dados = construir_dados_trilha()
    dados["etapas"] = dados["etapas"][:4]
    arquivo = _salvar_json(tmp_path / "trilha.json", dados)

    erros = validar_trilha(arquivo)
    assert any("Esperadas exatamente 5 etapas" in erro for erro in erros)


def test_ultima_etapa_deve_terminar_em_1877m(tmp_path: Path) -> None:
    dados = construir_dados_trilha()
    dados["etapas"][-1]["altitude_fim"] = 1850
    arquivo = _salvar_json(tmp_path / "trilha.json", dados)

    erros = validar_trilha(arquivo)
    assert any("1877" in erro for erro in erros)


@pytest.mark.parametrize(
    "mutacao, trecho_erro",
    [
        (lambda d: d["etapas"][0].pop("info_real"), "campo obrigatório 'info_real' ausente"),
        (lambda d: d["etapas"][2].__setitem__("id", 99), "Etapa[2].id"),
        (lambda d: d["etapas"][1].__setitem__("altitude_fim", 1200), "altitude_fim"),
        (lambda d: d["etapas"][2].__setitem__("inclinacao_graus", 120), "inclinacao_graus"),
        (lambda d: d["etapas"][3].__setitem__("velocidade_base", True), "booleano não é permitido"),
        (lambda d: d["etapas"][0].__setitem__("obstaculos", []), "obstaculos"),
        (lambda d: d["etapas"][1].__setitem__("itens", []), "itens"),
        (lambda d: d["etapas"][4].__setitem__("cor_ceu_topo", "azul"), "cor hexadecimal inválida"),
    ],
)
def test_casos_invalidos_por_etapa(tmp_path: Path, mutacao, trecho_erro: str) -> None:
    dados = copy.deepcopy(construir_dados_trilha())
    mutacao(dados)
    arquivo = _salvar_json(tmp_path / "trilha.json", dados)

    erros = validar_trilha(arquivo)
    assert len(erros) >= 1
    assert any(trecho_erro in erro for erro in erros)

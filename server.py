#!/usr/bin/env python3
"""
MedManager - Backend API
Servidor Flask que conecta o front-end ao MySQL.
Rode com: python3 server.py
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector
import os

app = Flask(__name__)
CORS(app)  # Permite requisições do front-end

# ============================================================
# CONFIGURAÇÃO DO BANCO DE DADOS
# ============================================================
DB_CONFIG = {
    'host': 'localhost',
    'user': 'clinica_user',
    'password': 'clinica123',
    'database': 'clinica_db'
}


def get_db():
    """Cria e retorna uma conexão com o MySQL."""
    return mysql.connector.connect(**DB_CONFIG)


def init_db():
    """Garante que a tabela pacientes tem todas as colunas necessárias."""
    conn = get_db()
    cursor = conn.cursor()

    # Verifica as colunas existentes
    cursor.execute("DESCRIBE pacientes")
    colunas_existentes = [col[0] for col in cursor.fetchall()]

    # Adiciona colunas que podem estar faltando
    colunas_necessarias = {
        'nome': 'VARCHAR(255)',
        'cpf': 'VARCHAR(20)',
        'telefone': 'VARCHAR(20)',
        'alergias': 'TEXT',
        'notas': 'TEXT'
    }

    for coluna, tipo in colunas_necessarias.items():
        if coluna not in colunas_existentes:
            cursor.execute(f"ALTER TABLE pacientes ADD COLUMN {coluna} {tipo}")
            print(f"  ✅ Coluna '{coluna}' adicionada à tabela pacientes")

    conn.commit()
    cursor.close()
    conn.close()


# ============================================================
# ROTAS DA API
# ============================================================

@app.route('/api/pacientes', methods=['GET'])
def listar_pacientes():
    """Lista todos os pacientes do banco de dados."""
    try:
        conn = get_db()
        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT * FROM pacientes ORDER BY id DESC")
        pacientes = cursor.fetchall()
        cursor.close()
        conn.close()
        return jsonify(pacientes)
    except Exception as e:
        print(f"Erro ao listar pacientes: {e}")
        return jsonify({'erro': str(e)}), 500


@app.route('/api/pacientes', methods=['POST'])
def cadastrar_paciente():
    """Cadastra um novo paciente no banco de dados."""
    try:
        dados = request.get_json()

        nome = dados.get('nome', '')
        cpf = dados.get('cpf', '')
        telefone = dados.get('telefone', '')
        alergias = dados.get('alergias', 'Nenhuma')
        notas = dados.get('notas', '')

        if not nome or not cpf:
            return jsonify({'erro': 'Nome e CPF são obrigatórios'}), 400

        conn = get_db()
        cursor = conn.cursor()
        cursor.execute(
            "INSERT INTO pacientes (nome, cpf, telefone, alergias, notas) VALUES (%s, %s, %s, %s, %s)",
            (nome, cpf, telefone, alergias, notas)
        )
        conn.commit()
        novo_id = cursor.lastrowid
        cursor.close()
        conn.close()

        print(f"  ✅ Paciente '{nome}' cadastrado com ID {novo_id}")
        return jsonify({'id': novo_id, 'mensagem': 'Paciente cadastrado com sucesso!'}), 201

    except mysql.connector.IntegrityError as e:
        print(f"Erro de integridade: {e}")
        return jsonify({'erro': 'CPF já cadastrado ou dado inválido'}), 409
    except Exception as e:
        print(f"Erro ao cadastrar paciente: {e}")
        return jsonify({'erro': str(e)}), 500


@app.route('/api/pacientes/<int:paciente_id>', methods=['GET'])
def buscar_paciente(paciente_id):
    """Busca um paciente específico pelo ID."""
    try:
        conn = get_db()
        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT * FROM pacientes WHERE id = %s", (paciente_id,))
        paciente = cursor.fetchone()
        cursor.close()
        conn.close()

        if paciente:
            return jsonify(paciente)
        return jsonify({'erro': 'Paciente não encontrado'}), 404

    except Exception as e:
        return jsonify({'erro': str(e)}), 500


@app.route('/api/pacientes/<int:paciente_id>', methods=['DELETE'])
def deletar_paciente(paciente_id):
    """Deleta um paciente pelo ID."""
    try:
        conn = get_db()
        cursor = conn.cursor()
        cursor.execute("DELETE FROM pacientes WHERE id = %s", (paciente_id,))
        conn.commit()
        afetados = cursor.rowcount
        cursor.close()
        conn.close()

        if afetados > 0:
            return jsonify({'mensagem': 'Paciente removido com sucesso'})
        return jsonify({'erro': 'Paciente não encontrado'}), 404

    except Exception as e:
        return jsonify({'erro': str(e)}), 500


# ============================================================
# INICIALIZAÇÃO
# ============================================================
if __name__ == '__main__':
    print("\n🏥 MedManager API Server")
    print("=" * 40)

    try:
        init_db()
        print("✅ Conectado ao MySQL (clinica_db)")
    except Exception as e:
        print(f"❌ Erro ao conectar no MySQL: {e}")
        print("\n📋 Para criar o usuário do banco, rode no terminal:")
        print("   sudo mysql -e \"CREATE USER 'clinica_user'@'localhost' IDENTIFIED BY 'clinica123';\"")
        print("   sudo mysql -e \"GRANT ALL PRIVILEGES ON clinica_db.* TO 'clinica_user'@'localhost'; FLUSH PRIVILEGES;\"")
        exit(1)

    print(f"🚀 Servidor rodando em http://localhost:5000")
    print("=" * 40)
    app.run(host='0.0.0.0', port=5000, debug=True)

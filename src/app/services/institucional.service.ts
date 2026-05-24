import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface MembroEquipe {
  id: number;
  nome: string;
  cargo: string;
  descricao: string;
  bandeiras: string;
  foto_inicial: string;
  fotoInicial?: string;
}

export interface MensagemContato {
  id: number;
  nome: string;
  email: string;
  assunto: string;
  mensagem: string;
  lido: boolean;
  created_at: string;
  enviado_em?: string;
}

@Injectable({ providedIn: 'root' })
export class InstitucionalService {
  private api = 'http://localhost:8000/api';

  constructor(private http: HttpClient) {}

  // ── Equipe ────────────────────────────────────────────
  getEquipe(): Observable<MembroEquipe[]> {
    return this.http.get<MembroEquipe[]>(`${this.api}/equipe`);
  }

  addMembro(m: Omit<MembroEquipe, 'id'>): Observable<MembroEquipe> {
    return this.http.post<MembroEquipe>(`${this.api}/equipe`, m);
  }

  updateMembro(m: MembroEquipe): Observable<MembroEquipe> {
    return this.http.put<MembroEquipe>(`${this.api}/equipe/${m.id}`, m);
  }

  deleteMembro(id: number): Observable<any> {
    return this.http.delete(`${this.api}/equipe/${id}`);
  }

  // ── Contato ───────────────────────────────────────────
  getMensagens(): Observable<MensagemContato[]> {
    return this.http.get<MensagemContato[]>(`${this.api}/contatos`);
  }

  enviarMensagem(dados: Omit<MensagemContato, 'id' | 'lido' | 'created_at'>): Observable<any> {
    return this.http.post(`${this.api}/contatos`, dados);
  }

  deleteMensagem(id: number): Observable<any> {
    return this.http.delete(`${this.api}/contatos/${id}`);
  }
}
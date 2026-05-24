import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Idioma {
  id: number;
  nome: string;
  bandeira: string;
  nivel: string;
  progresso: number;
  meta: string;
  iniciado: string;
  notas: string;
}

export interface Vocabulario {
  id: number;
  idiomaId: number;
  idioma_id?: number;
  palavra: string;
  traducao: string;
  exemplo: string;
  categoria: string;
}

export interface SessaoEstudo {
  id: number;
  idiomaId: number;
  idioma_id?: number;
  data: string;
  duracao: number;
  metodo: string;
  notas: string;
}

@Injectable({ providedIn: 'root' })
export class IdiomaService {
  private api = 'http://localhost:8000/api';

  constructor(private http: HttpClient) {}

  // ── Idiomas ──────────────────────────────────────────
  getIdiomas(): Observable<Idioma[]> {
    return this.http.get<Idioma[]>(`${this.api}/idiomas`);
  }

  addIdioma(idioma: Omit<Idioma, 'id'>): Observable<Idioma> {
    return this.http.post<Idioma>(`${this.api}/idiomas`, idioma);
  }

  updateIdioma(idioma: Idioma): Observable<Idioma> {
    return this.http.put<Idioma>(`${this.api}/idiomas/${idioma.id}`, idioma);
  }

  deleteIdioma(id: number): Observable<any> {
    return this.http.delete(`${this.api}/idiomas/${id}`);
  }

  // ── Vocabulário ───────────────────────────────────────
  getVocabularios(idiomaId?: number): Observable<Vocabulario[]> {
    const url = idiomaId
      ? `${this.api}/vocabulario?idioma_id=${idiomaId}`
      : `${this.api}/vocabulario`;
    return this.http.get<Vocabulario[]>(url);
  }

  addVocabulario(v: Omit<Vocabulario, 'id'>): Observable<Vocabulario> {
    return this.http.post<Vocabulario>(`${this.api}/vocabulario`, v);
  }

  updateVocabulario(v: Vocabulario): Observable<Vocabulario> {
    return this.http.put<Vocabulario>(`${this.api}/vocabulario/${v.id}`, v);
  }

  deleteVocabulario(id: number): Observable<any> {
    return this.http.delete(`${this.api}/vocabulario/${id}`);
  }

  // ── Sessões ───────────────────────────────────────────
  getSessoes(idiomaId?: number): Observable<SessaoEstudo[]> {
    const url = idiomaId
      ? `${this.api}/sessoes?idioma_id=${idiomaId}`
      : `${this.api}/sessoes`;
    return this.http.get<SessaoEstudo[]>(url);
  }

  addSessao(s: Omit<SessaoEstudo, 'id'>): Observable<SessaoEstudo> {
    return this.http.post<SessaoEstudo>(`${this.api}/sessoes`, s);
  }

  updateSessao(s: SessaoEstudo): Observable<SessaoEstudo> {
    return this.http.put<SessaoEstudo>(`${this.api}/sessoes/${s.id}`, s);
  }

  deleteSessao(id: number): Observable<any> {
    return this.http.delete(`${this.api}/sessoes/${id}`);
  }
}
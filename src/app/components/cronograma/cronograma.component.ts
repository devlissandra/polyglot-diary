import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { IdiomaService, SessaoEstudo, Idioma } from '../../services/idioma.service';

@Component({
  selector: 'app-cronograma',
  templateUrl: './cronograma.component.html',
  styleUrls: ['./cronograma.component.scss'],
})
export class CronogramaComponent implements OnInit {
  sessoes: SessaoEstudo[] = [];
  idiomas: Idioma[] = [];
  form!: FormGroup;
  editando: SessaoEstudo | null = null;
  mostrarForm = false;

  metodos = ['Flashcards', 'Podcast', 'Série/Filme', 'App (Duolingo, etc)', 'Livro/Gramática', 'Conversação', 'Música', 'Escrita livre', 'Aula particular'];

  constructor(private fb: FormBuilder, private service: IdiomaService, private snack: MatSnackBar) {}

  ngOnInit(): void {
    this.service.getIdiomas().subscribe((lista) => { this.idiomas = lista; });
    this.carregarSessoes();
    this.initForm();
  }

  initForm(): void {
    this.form = this.fb.group({
      idiomaId: [null, Validators.required],
      data:     [new Date().toISOString().slice(0, 10), Validators.required],
      duracao:  [30, [Validators.required, Validators.min(1)]],
      metodo:   ['Flashcards', Validators.required],
      notas:    [''],
    });
  }

  carregarSessoes(): void {
    this.service.getSessoes().subscribe((lista) => { this.sessoes = lista; });
  }

  getTotalMinutos(): number {
    return this.sessoes.reduce((acc, s) => acc + s.duracao, 0);
  }

  getSessaoIdiomaId(s: SessaoEstudo): number {
    return s.idiomaId ?? s.idioma_id ?? 0;
  }

  getBandeira(idiomaId: number): string {
    return this.idiomas.find((i) => i.id === idiomaId)?.bandeira ?? '🏳️';
  }

  getNomeIdioma(idiomaId: number): string {
    return this.idiomas.find((i) => i.id === idiomaId)?.nome ?? '—';
  }

  abrirForm(s?: SessaoEstudo): void {
    this.mostrarForm = true;
    s ? (this.editando = s, this.form.patchValue(s))
      : (this.editando = null, this.form.reset({ data: new Date().toISOString().slice(0, 10), duracao: 30, metodo: 'Flashcards' }));
    setTimeout(() => document.getElementById('sessao-form')?.scrollIntoView({ behavior: 'smooth' }), 100);
  }

  fecharForm(): void { this.mostrarForm = false; this.editando = null; this.form.reset(); }

  salvar(): void {
    if (this.form.invalid) return;
    const dados = { ...this.form.value, idiomaId: Number(this.form.value.idiomaId), duracao: Number(this.form.value.duracao) };

    if (this.editando) {
      this.service.updateSessao({ ...this.editando, ...dados }).subscribe(() => {
        this.snack.open('✓ Sessão atualizada!', '', { duration: 2500, panelClass: 'snack-success' });
        this.carregarSessoes(); this.fecharForm();
      });
    } else {
      this.service.addSessao(dados).subscribe(() => {
        this.snack.open('✓ Sessão registrada!', '', { duration: 2500, panelClass: 'snack-success' });
        this.carregarSessoes(); this.fecharForm();
      });
    }
  }

  deletar(id: number): void {
    if (confirm('Remover este registro?')) {
      this.service.deleteSessao(id).subscribe(() => {
        this.carregarSessoes();
        this.snack.open('Sessão removida.', '', { duration: 2000 });
      });
    }
  }
}
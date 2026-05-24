import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { IdiomaService, Vocabulario, Idioma } from '../../services/idioma.service';

@Component({
  selector: 'app-vocabulario',
  templateUrl: './vocabulario.component.html',
  styleUrls: ['./vocabulario.component.scss'],
})
export class VocabularioComponent implements OnInit {
  vocabularios: Vocabulario[] = [];
  idiomas: Idioma[] = [];
  form!: FormGroup;
  editando: Vocabulario | null = null;
  mostrarForm = false;
  filtroIdiomaId: number | null = null;

  categorias = ['Cumprimentos', 'Números', 'Cores', 'Alimentos', 'Verbos', 'Adjetivos', 'Expressões', 'Outros'];

  constructor(private fb: FormBuilder, private service: IdiomaService, private snack: MatSnackBar) {}

  ngOnInit(): void {
    this.service.getIdiomas().subscribe((lista) => { this.idiomas = lista; });
    this.carregarVocab();
    this.initForm();
  }

  initForm(): void {
    this.form = this.fb.group({
      idiomaId:  [null, Validators.required],
      palavra:   ['', Validators.required],
      traducao:  ['', Validators.required],
      exemplo:   [''],
      categoria: ['Outros', Validators.required],
    });
  }

  carregarVocab(): void {
    this.service.getVocabularios(this.filtroIdiomaId ?? undefined).subscribe((lista) => {
      this.vocabularios = lista;
    });
  }

  filtrar(id: number | null): void { this.filtroIdiomaId = id; this.carregarVocab(); }

  getIdiomaId(v: Vocabulario): number {
    return v.idiomaId ?? v.idioma_id ?? 0;
  }

  getBandeira(idiomaId: number): string {
    return this.idiomas.find((i) => i.id === idiomaId)?.bandeira ?? '🏳️';
  }

  getNomeIdioma(idiomaId: number): string {
    return this.idiomas.find((i) => i.id === idiomaId)?.nome ?? '—';
  }

  abrirForm(v?: Vocabulario): void {
    this.mostrarForm = true;
    v ? (this.editando = v, this.form.patchValue(v))
      : (this.editando = null, this.form.reset({ categoria: 'Outros' }));
    setTimeout(() => document.getElementById('vocab-form')?.scrollIntoView({ behavior: 'smooth' }), 100);
  }

  fecharForm(): void { this.mostrarForm = false; this.editando = null; this.form.reset(); }

  salvar(): void {
    if (this.form.invalid) return;
    const dados = { ...this.form.value, idiomaId: Number(this.form.value.idiomaId) };

    if (this.editando) {
      this.service.updateVocabulario({ ...this.editando, ...dados }).subscribe(() => {
        this.snack.open('✓ Palavra atualizada!', '', { duration: 2500, panelClass: 'snack-success' });
        this.carregarVocab(); this.fecharForm();
      });
    } else {
      this.service.addVocabulario(dados).subscribe(() => {
        this.snack.open('✓ Palavra adicionada!', '', { duration: 2500, panelClass: 'snack-success' });
        this.carregarVocab(); this.fecharForm();
      });
    }
  }

  deletar(id: number): void {
    if (confirm('Remover esta palavra?')) {
      this.service.deleteVocabulario(id).subscribe(() => {
        this.carregarVocab();
        this.snack.open('Palavra removida.', '', { duration: 2000 });
      });
    }
  }
}
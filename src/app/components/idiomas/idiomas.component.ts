import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { IdiomaService, Idioma } from '../../services/idioma.service';

@Component({
  selector: 'app-idiomas',
  templateUrl: './idiomas.component.html',
  styleUrls: ['./idiomas.component.scss'],
})
export class IdiomasComponent implements OnInit {
  idiomas: Idioma[] = [];
  form!: FormGroup;
  editando: Idioma | null = null;
  mostrarForm = false;

  niveis = ['Iniciante', 'Básico', 'Intermediário', 'Avançado', 'Fluente'];
  bandeiras = ['🇧🇷','🇺🇸','🇬🇧','🇯🇵','🇫🇷','🇩🇪','🇪🇸','🇮🇹','🇰🇷','🇨🇳','🇷🇺','🇵🇹','🇦🇷','🇲🇽','🇳🇱','🇵🇱','🇸🇪','🇸🇦'];

  constructor(private fb: FormBuilder, private service: IdiomaService, private snack: MatSnackBar) {}

  ngOnInit(): void { this.carregarIdiomas(); this.initForm(); }

  initForm(): void {
    this.form = this.fb.group({
      nome:      ['', [Validators.required, Validators.minLength(2)]],
      bandeira:  ['🏳️', Validators.required],
      nivel:     ['Iniciante', Validators.required],
      progresso: [0, [Validators.required, Validators.min(0), Validators.max(100)]],
      meta:      ['', Validators.required],
      iniciado:  [new Date().toISOString().slice(0, 10), Validators.required],
      notas:     [''],
    });
  }

  carregarIdiomas(): void {
    this.service.getIdiomas().subscribe((lista) => { this.idiomas = lista; });
  }

  abrirForm(idioma?: Idioma): void {
    this.mostrarForm = true;
    idioma ? (this.editando = idioma, this.form.patchValue(idioma))
           : (this.editando = null, this.form.reset({ nivel: 'Iniciante', bandeira: '🏳️', progresso: 0, iniciado: new Date().toISOString().slice(0, 10) }));
    setTimeout(() => document.getElementById('idioma-form')?.scrollIntoView({ behavior: 'smooth' }), 100);
  }

  fecharForm(): void { this.mostrarForm = false; this.editando = null; this.form.reset(); }

  salvar(): void {
    if (this.form.invalid) return;
    const dados = { ...this.form.value, progresso: Number(this.form.value.progresso) };

    if (this.editando) {
      this.service.updateIdioma({ ...this.editando, ...dados }).subscribe(() => {
        this.snack.open('✓ Idioma atualizado!', '', { duration: 2500, panelClass: 'snack-success' });
        this.carregarIdiomas(); this.fecharForm();
      });
    } else {
      this.service.addIdioma(dados).subscribe(() => {
        this.snack.open('✓ Idioma adicionado!', '', { duration: 2500, panelClass: 'snack-success' });
        this.carregarIdiomas(); this.fecharForm();
      });
    }
  }

  deletar(id: number): void {
    if (confirm('Deseja remover este idioma?')) {
      this.service.deleteIdioma(id).subscribe(() => {
        this.carregarIdiomas();
        this.snack.open('Idioma removido.', '', { duration: 2000 });
      });
    }
  }

  getNivelClass(nivel: string): string {
    const map: Record<string, string> = {
      'Iniciante': 'nivel-iniciante', 'Básico': 'nivel-basico',
      'Intermediário': 'nivel-intermediario', 'Avançado': 'nivel-avancado', 'Fluente': 'nivel-fluente',
    };
    return map[nivel] || 'nivel-iniciante';
  }
}